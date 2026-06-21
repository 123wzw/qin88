import * as THREE from 'three';
import type { Galaxy, Star } from '@space-sandbox/universe-generator';
import { CoordinateTransformer } from './CoordinateTransformer';
import { StarfieldRenderer } from '../renderers/StarfieldRenderer';
import { PlanetRenderer } from '../renderers/PlanetRenderer';
import { ShipRenderer } from '../renderers/ShipRenderer';
import { ShipController } from '../controls/ShipController';
import { GameMode } from '../types';
import type { PlayerState, RenderSettings, TargetInfo, EngineCallbacks } from '../types';

export class GameEngine {
  private canvas: HTMLCanvasElement;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private renderer: THREE.WebGLRenderer;
  private clock: THREE.Clock;
  private isRunning: boolean;
  private animationFrameId: number | null;

  private coordinateTransformer: CoordinateTransformer;
  private starfieldRenderer: StarfieldRenderer;
  private planetRenderer: PlanetRenderer;
  private shipRenderer: ShipRenderer;
  private shipController: ShipController;

  private galaxy: Galaxy;
  private playerState: PlayerState;
  private renderSettings: RenderSettings;
  private currentStar: Star | null;
  private currentTarget: TargetInfo | null;

  private callbacks: EngineCallbacks;
  private deltaTime: number;

  constructor(canvas: HTMLCanvasElement, galaxy: Galaxy, callbacks: EngineCallbacks = {}) {
    this.canvas = canvas;
    this.galaxy = galaxy;
    this.callbacks = callbacks;
    this.isRunning = false;
    this.animationFrameId = null;
    this.deltaTime = 0;
    this.currentStar = null;
    this.currentTarget = null;

    this.renderSettings = {
      renderDistance: 500,
      lodLevel: 2,
      postProcessing: false,
      starLODDistance: 100,
      planetLODDistance: 300
    };

    this.playerState = {
      position: { x: 0, y: 0, z: 0 },
      velocity: { x: 0, y: 0, z: 0 },
      orientation: { x: 0, y: 0, z: 0 },
      galaxyCoordinate: { x: 0, y: 0, z: 0 },
      currentStarIndex: 0,
      mode: GameMode.FREIGHT,
      currentPlanetId: null,
      onPlanetSurface: false,
      fuelMass: 4000,
      deltaVRemaining: 0
    };

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x000005);

    this.camera = new THREE.PerspectiveCamera(
      75,
      canvas.clientWidth / canvas.clientHeight,
      0.1,
      10000
    );

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false
    });
    this.renderer.setSize(canvas.clientWidth, canvas.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.2;

    this.clock = new THREE.Clock();

    this.coordinateTransformer = new CoordinateTransformer(
      this.playerState.galaxyCoordinate,
      this.playerState.position
    );

    this.setupLighting();

    this.starfieldRenderer = new StarfieldRenderer(
      this.scene,
      this.coordinateTransformer,
      this.galaxy.stars,
      this.renderSettings
    );

    this.planetRenderer = new PlanetRenderer(
      this.scene,
      this.coordinateTransformer,
      this.renderSettings
    );

    this.shipRenderer = new ShipRenderer(this.scene);

    this.shipController = new ShipController(this.canvas, this.camera, {
      onFuelUpdate: (fuel, deltaV) => {
        this.playerState.fuelMass = fuel;
        this.playerState.deltaVRemaining = deltaV;
      },
      onTargetSelect: (target) => {
        this.setTarget(target);
      }
    });

    this.setupEventListeners();

    if (this.galaxy.stars.length > 0) {
      this.setCurrentStar(0);
    }
  }

  private setupLighting(): void {
    const ambientLight = new THREE.AmbientLight(0x111122, 0.15);
    this.scene.add(ambientLight);

    const hemisphereLight = new THREE.HemisphereLight(0x334466, 0x111122, 0.1);
    this.scene.add(hemisphereLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.3);
    directionalLight.position.set(100, 100, 100);
    this.scene.add(directionalLight);
  }

  private setupEventListeners(): void {
    window.addEventListener('resize', this.onResize.bind(this));
    this.canvas.addEventListener('click', this.onCanvasClick.bind(this));
  }

  private onResize(): void {
    const width = this.canvas.clientWidth;
    const height = this.canvas.clientHeight;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();

    this.renderer.setSize(width, height);
  }

  private onCanvasClick(e: MouseEvent): void {
    const rect = this.canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const width = rect.width;
    const height = rect.height;

    const planet = this.planetRenderer.getPlanetAtScreenPosition(
      x, y, this.camera, width, height
    );

    if (planet) {
      this.setTarget({
        id: planet.id,
        name: planet.name,
        type: 'planet',
        distance: planet.distance,
        eta: this.calculateETA(planet.distance),
        deltaVRequired: this.calculateRequiredDeltaV(planet.distance),
        position: planet.localPosition
      });
      this.playerState.currentPlanetId = planet.id;
      return;
    }

    const star = this.starfieldRenderer.getStarAtScreenPosition(
      x, y, this.camera, width, height
    );

    if (star) {
      const localPos = this.coordinateTransformer.starIndexToLocalPosition(star);
      const distance = Math.sqrt(
        localPos.x ** 2 + localPos.y ** 2 + localPos.z ** 2
      );

      this.setTarget({
        id: star.id,
        name: star.name,
        type: 'star',
        distance,
        eta: this.calculateETA(distance),
        deltaVRequired: this.calculateRequiredDeltaV(distance),
        position: localPos
      });

      const starIndex = this.galaxy.stars.findIndex(s => s.id === star.id);
      if (starIndex >= 0) {
        this.setCurrentStar(starIndex);
      }
    }
  }

  start(): void {
    if (this.isRunning) return;

    this.isRunning = true;
    this.clock.start();
    this.animate();
  }

  stop(): void {
    this.isRunning = false;
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
      this.animationFrameId = null;
    }
  }

  private animate(): void {
    if (!this.isRunning) return;

    this.animationFrameId = requestAnimationFrame(this.animate.bind(this));

    this.deltaTime = Math.min(this.clock.getDelta(), 0.1);
    const elapsedTime = this.clock.getElapsedTime();

    this.update(this.deltaTime, elapsedTime);
    this.render();
  }

  private update(deltaTime: number, elapsedTime: number): void {
    const shipUpdate = this.shipController.update(deltaTime);

    this.playerState.position = {
      x: shipUpdate.position.x,
      y: shipUpdate.position.y,
      z: shipUpdate.position.z
    };
    this.playerState.velocity = {
      x: this.shipController.getVelocity().x,
      y: this.shipController.getVelocity().y,
      z: this.shipController.getVelocity().z
    };
    this.playerState.orientation = {
      x: shipUpdate.rotation.x,
      y: shipUpdate.rotation.y,
      z: shipUpdate.rotation.z
    };

    this.checkPlayerStarProximity();

    this.coordinateTransformer.updatePlayerPosition(
      this.playerState.galaxyCoordinate,
      this.playerState.position
    );

    this.shipRenderer.update(
      shipUpdate.position,
      shipUpdate.rotation,
      deltaTime,
      shipUpdate.thrustIntensity,
      this.playerState.mode === GameMode.ORBIT
    );

    this.starfieldRenderer.update(shipUpdate.position, this.camera);
    this.planetRenderer.update(deltaTime, shipUpdate.position, this.camera);

    if (this.currentTarget) {
      this.updateTargetInfo();
    }

    if (this.callbacks.onPlayerStateChange) {
      this.callbacks.onPlayerStateChange({ ...this.playerState });
    }
  }

  private checkPlayerStarProximity(): void {
    let closestStar: Star | null = null;
    let closestDistance = Infinity;
    let closestIndex = -1;

    for (let i = 0; i < this.galaxy.stars.length; i++) {
      const star = this.galaxy.stars[i];
      const localPos = this.coordinateTransformer.starIndexToLocalPosition(star);
      const distance = Math.sqrt(
        localPos.x ** 2 + localPos.y ** 2 + localPos.z ** 2
      );

      if (distance < closestDistance) {
        closestDistance = distance;
        closestStar = star;
        closestIndex = i;
      }
    }

    if (closestStar && closestIndex !== this.playerState.currentStarIndex && closestDistance < 50) {
      this.setCurrentStar(closestIndex);
    }

    this.updateGameMode(closestDistance);
  }

  private updateGameMode(distanceToStar: number): void {
    let newMode: GameMode;

    if (this.playerState.currentPlanetId) {
      newMode = GameMode.PLANET_SURFACE;
    } else if (distanceToStar < 100) {
      newMode = GameMode.ORBIT;
    } else {
      newMode = GameMode.FREIGHT;
    }

    if (newMode !== this.playerState.mode) {
      this.playerState.mode = newMode;
      if (this.callbacks.onModeChange) {
        this.callbacks.onModeChange(newMode);
      }
    }
  }

  private setCurrentStar(index: number): void {
    if (index < 0 || index >= this.galaxy.stars.length) return;

    this.playerState.currentStarIndex = index;
    this.currentStar = this.galaxy.stars[index];
    this.planetRenderer.setCurrentStar(this.currentStar);
  }

  private setTarget(target: TargetInfo | null): void {
    this.currentTarget = target;
    if (this.callbacks.onTargetChange) {
      this.callbacks.onTargetChange(target);
    }
  }

  private updateTargetInfo(): void {
    if (!this.currentTarget) return;

    const shipPos = new THREE.Vector3(
      this.playerState.position.x,
      this.playerState.position.y,
      this.playerState.position.z
    );
    const targetPos = new THREE.Vector3(
      this.currentTarget.position.x,
      this.currentTarget.position.y,
      this.currentTarget.position.z
    );

    const distance = shipPos.distanceTo(targetPos);
    this.currentTarget.distance = distance;
    this.currentTarget.eta = this.calculateETA(distance);
    this.currentTarget.deltaVRequired = this.calculateRequiredDeltaV(distance);

    if (this.callbacks.onTargetChange) {
      this.callbacks.onTargetChange({ ...this.currentTarget });
    }
  }

  private calculateETA(distance: number): number {
    const speed = this.shipController.getSpeed();
    if (speed < 0.1) return Infinity;
    return distance / speed;
  }

  private calculateRequiredDeltaV(distance: number): number {
    const speed = this.shipController.getSpeed();
    return Math.max(0, speed * 2 + distance * 0.01);
  }

  private render(): void {
    this.renderer.render(this.scene, this.camera);
  }

  setGameMode(mode: GameMode): void {
    this.playerState.mode = mode;
    if (this.callbacks.onModeChange) {
      this.callbacks.onModeChange(mode);
    }
  }

  getGameMode(): GameMode {
    return this.playerState.mode;
  }

  getPlayerState(): PlayerState {
    return { ...this.playerState };
  }

  getCurrentStar(): Star | null {
    return this.currentStar;
  }

  getTarget(): TargetInfo | null {
    return this.currentTarget;
  }

  getGalaxy(): Galaxy {
    return this.galaxy;
  }

  getCamera(): THREE.PerspectiveCamera {
    return this.camera;
  }

  getCanvas(): HTMLCanvasElement {
    return this.canvas;
  }

  getRenderSettings(): RenderSettings {
    return { ...this.renderSettings };
  }

  setRenderSettings(settings: Partial<RenderSettings>): void {
    this.renderSettings = { ...this.renderSettings, ...settings };
  }

  getPlanetList() {
    return this.planetRenderer.getPlanetList();
  }

  setPlayerPosition(position: { x: number; y: number; z: number }): void {
    this.shipController.setPosition(position);
  }

  dispose(): void {
    this.stop();

    window.removeEventListener('resize', this.onResize.bind(this));
    this.canvas.removeEventListener('click', this.onCanvasClick.bind(this));

    this.starfieldRenderer.dispose();
    this.planetRenderer.dispose();
    this.shipRenderer.dispose();
    this.shipController.dispose();

    this.renderer.dispose();
  }
}
