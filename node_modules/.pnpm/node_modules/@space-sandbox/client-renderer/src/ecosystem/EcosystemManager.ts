import { EcosystemSimulator } from '@space-sandbox/ecology-engine';
import type { Ecosystem, Species, EcologyEvent, InterventionResult } from '@space-sandbox/ecology-engine';
import type { Biosample } from '@space-sandbox/universe-generator';
import type { DiscoveryClient } from '../net/DiscoveryClient';

const TIME_SCALE = 0.001;
const MAX_DT = 0.1;
const SYNC_INTERVAL = 10000;

export interface EcosystemManagerCallbacks {
  onEcosystemUpdate?: (ecosystem: Ecosystem) => void;
  onEcologyEvent?: (event: EcologyEvent) => void;
  onBiosampleCollected?: (biosample: Biosample) => void;
  onHuntResult?: (result: InterventionResult) => void;
}

interface PlanetLocation {
  gx: number;
  gy: number;
  gz: number;
  starIdx: number;
  planetIdx: number;
}

export class EcosystemManager {
  private simulator: EcosystemSimulator | null = null;
  private currentEcosystem: Ecosystem | null = null;
  private currentLocation: PlanetLocation | null = null;
  private client: DiscoveryClient | null = null;
  private callbacks: EcosystemManagerCallbacks;
  private lastSyncTime: number = 0;
  private isRunning: boolean = false;
  private lastFrameTime: number = 0;

  constructor(callbacks: EcosystemManagerCallbacks = {}) {
    this.callbacks = callbacks;
  }

  setClient(client: DiscoveryClient): void {
    this.client = client;
  }

  async loadEcosystem(
    gx: number,
    gy: number,
    gz: number,
    starIdx: number,
    planetIdx: number
  ): Promise<Ecosystem | null> {
    if (!this.client) {
      console.warn('[EcosystemManager] DiscoveryClient 未设置');
      return null;
    }

    try {
      const ecosystem = await this.client.getEcosystem(gx, gy, gz, starIdx, planetIdx);
      this.currentEcosystem = ecosystem;
      this.currentLocation = { gx, gy, gz, starIdx, planetIdx };
      this.simulator = new EcosystemSimulator(ecosystem);
      this.lastSyncTime = Date.now();
      this.lastFrameTime = performance.now();
      this.isRunning = true;
      this.callbacks.onEcosystemUpdate?.(ecosystem);
      return ecosystem;
    } catch (error) {
      console.error('[EcosystemManager] 加载生态系统失败:', error);
      return null;
    }
  }

  unloadEcosystem(): void {
    this.simulator = null;
    this.currentEcosystem = null;
    this.currentLocation = null;
    this.isRunning = false;
  }

  step(currentTime: number): void {
    if (!this.simulator || !this.isRunning || !this.currentEcosystem) return;

    const rawDt = (currentTime - this.lastFrameTime) / 1000;
    this.lastFrameTime = currentTime;

    if (rawDt <= 0) return;

    const dt = Math.min(rawDt * TIME_SCALE, MAX_DT);

    try {
      const stepResult = this.simulator.step(dt);
      this.currentEcosystem = this.simulator.getCurrentState();
      this.callbacks.onEcosystemUpdate?.(this.currentEcosystem);

      for (const event of stepResult.events) {
        this.callbacks.onEcologyEvent?.(event);
      }

      this.maybeSync();
    } catch (error) {
      console.error('[EcosystemManager] 模拟步进失败:', error);
    }
  }

  private maybeSync(): void {
    const now = Date.now();
    if (now - this.lastSyncTime < SYNC_INTERVAL) return;
    if (!this.client || !this.currentLocation || !this.currentEcosystem) return;

    const { gx, gy, gz, starIdx, planetIdx } = this.currentLocation;
    this.client
      .syncEcosystem(gx, gy, gz, starIdx, planetIdx, this.currentEcosystem)
      .then(() => {
        this.lastSyncTime = Date.now();
      })
      .catch((error) => {
        console.warn('[EcosystemManager] 同步生态系统失败:', error);
      });
  }

  async handleHunt(speciesId: string, amount: number): Promise<InterventionResult | null> {
    if (!this.simulator || !this.currentLocation || !this.client) {
      return {
        success: false,
        speciesId,
        action: 'remove',
        message: '生态系统未加载',
        populationChange: 0
      };
    }

    try {
      const { gx, gy, gz, starIdx, planetIdx } = this.currentLocation;
      const serverResult = await this.client.huntSpecies(
        gx, gy, gz, starIdx, planetIdx, speciesId, amount
      );

      const localResult = this.simulator.removeSpecies(speciesId, amount);
      this.currentEcosystem = this.simulator.getCurrentState();
      this.callbacks.onEcosystemUpdate?.(this.currentEcosystem);
      this.callbacks.onHuntResult?.(localResult);

      if (localResult.triggeredEvent) {
        this.callbacks.onEcologyEvent?.(localResult.triggeredEvent);
      }

      return serverResult || localResult;
    } catch (error) {
      console.error('[EcosystemManager] 捕猎操作失败:', error);
      return this.simulator.removeSpecies(speciesId, amount);
    }
  }

  async handleIntroduceSpecies(species: Species): Promise<InterventionResult | null> {
    if (!this.simulator || !this.currentLocation || !this.client) {
      return {
        success: false,
        speciesId: species.id,
        action: 'introduce',
        message: '生态系统未加载',
        populationChange: 0
      };
    }

    try {
      const { gx, gy, gz, starIdx, planetIdx } = this.currentLocation;
      const serverResult = await this.client.introduceSpecies(
        gx, gy, gz, starIdx, planetIdx, species
      );

      const localResult = this.simulator.introduceSpecies(species, 'player');
      this.currentEcosystem = this.simulator.getCurrentState();
      this.callbacks.onEcosystemUpdate?.(this.currentEcosystem);

      if (localResult.triggeredEvent) {
        this.callbacks.onEcologyEvent?.(localResult.triggeredEvent);
      }

      return serverResult || localResult;
    } catch (error) {
      console.error('[EcosystemManager] 引入物种失败:', error);
      return this.simulator.introduceSpecies(species, 'player');
    }
  }

  async collectBiosample(
    species: Species,
    position: { x: number; y: number }
  ): Promise<Biosample | null> {
    if (!this.client || !this.currentLocation) {
      console.warn('[EcosystemManager] 无法采集样本：客户端或位置未设置');
      return null;
    }

    try {
      const biosample: Omit<Biosample, 'id' | 'collectedAt' | 'analysisStatus' | 'analysisProgress'> = {
        speciesId: species.id,
        planetId: this.currentLocation.planetIdx.toString(),
        collectedBy: 'player',
        location: position
      };

      const result = await this.client.submitBiosample(biosample as Biosample);
      this.callbacks.onBiosampleCollected?.(result);
      return result;
    } catch (error) {
      console.error('[EcosystemManager] 采集生物样本失败:', error);
      return null;
    }
  }

  getCurrentEcosystem(): Ecosystem | null {
    return this.currentEcosystem;
  }

  getPopulationTrend(speciesId: string): 'increasing' | 'decreasing' | 'stable' {
    if (!this.simulator) return 'stable';
    return this.simulator.getPopulationTrend(speciesId);
  }

  isLoaded(): boolean {
    return this.simulator !== null && this.currentEcosystem !== null;
  }

  forceSync(): void {
    this.lastSyncTime = 0;
    this.maybeSync();
  }
}
