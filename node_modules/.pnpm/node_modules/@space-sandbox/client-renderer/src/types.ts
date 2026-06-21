import type { Vector3 } from '@space-sandbox/physics-engine';
import type { Coordinate3D, SpectralType, Planet, Biosample } from '@space-sandbox/universe-generator';
import type { Ecosystem, Species } from '@space-sandbox/ecology-engine';

export enum GameMode {
  FREIGHT = 'FREIGHT',
  ORBIT = 'ORBIT',
  PLANET_SURFACE = 'PLANET_SURFACE',
  BIOSAMPLE_ANALYSIS = 'BIOSAMPLE_ANALYSIS'
}

export interface BiosampleUIState {
  collectedSamples: string[];
  activeAnalysis?: string;
  labModuleAvailable: boolean;
}

export interface EcosystemUIState {
  currentPlanetEcosystem?: Ecosystem;
  nearbySpecies: { species: Species; distance: number }[];
}

export interface PlayerState {
  position: Vector3;
  velocity: Vector3;
  orientation: Vector3;
  galaxyCoordinate: Coordinate3D;
  currentStarIndex: number;
  mode: GameMode;
  currentPlanetId: string | null;
  onPlanetSurface: boolean;
  fuelMass: number;
  deltaVRemaining: number;
}

export interface RenderSettings {
  renderDistance: number;
  lodLevel: number;
  postProcessing: boolean;
  starLODDistance: number;
  planetLODDistance: number;
}

export interface StarRenderData {
  id: string;
  name: string;
  position: Coordinate3D;
  spectralType: SpectralType;
  temperature: number;
  radius: number;
  luminosity: number;
  distance: number;
}

export interface PlanetRenderData {
  id: string;
  name: string;
  worldPosition: Coordinate3D;
  localPosition: Vector3;
  radius: number;
  type: string;
  hasAtmosphere: boolean;
  hasTerrain: boolean;
  distance: number;
  planetData: Planet;
}

export interface CollisionSphere {
  position: Vector3;
  radius: number;
  id: string;
}

export interface TargetInfo {
  id: string;
  name: string;
  type: 'star' | 'planet' | 'station' | 'beacon';
  distance: number;
  eta: number;
  deltaVRequired: number;
  position: Vector3;
}

export interface EngineCallbacks {
  onPlayerStateChange?: (state: PlayerState) => void;
  onTargetChange?: (target: TargetInfo | null) => void;
  onModeChange?: (mode: GameMode) => void;
  onDiscovery?: (discovery: unknown) => void;
}
