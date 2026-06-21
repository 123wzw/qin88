import type { Coordinate3D, KeplerOrbit } from '@space-sandbox/universe-generator';

export interface User {
  id: string;
  username: string;
  password_hash: string;
  created_at: Date;
}

export interface PublicUser {
  id: string;
  username: string;
  created_at: Date;
}

export interface Discovery {
  id: string;
  user_id: string;
  galaxy_x: number;
  galaxy_y: number;
  galaxy_z: number;
  star_index: number;
  planet_index?: number | null;
  discovered_at: Date;
  name?: string | null;
}

export interface Base {
  id: string;
  user_id: string;
  name: string;
  galaxy_x: number;
  galaxy_y: number;
  galaxy_z: number;
  star_index: number;
  planet_index: number;
  position_x: number;
  position_y: number;
  position_z: number;
  created_at: Date;
  modules: Record<string, unknown>;
}

export interface Beacon {
  id: string;
  user_id: string;
  message: string;
  galaxy_x: number;
  galaxy_y: number;
  galaxy_z: number;
  star_index: number;
  planet_index?: number | null;
  position_x: number;
  position_y: number;
  position_z: number;
  created_at: Date;
}

export interface Station {
  id: string;
  user_id: string;
  name: string;
  galaxy_x: number;
  galaxy_y: number;
  galaxy_z: number;
  star_index: number;
  orbit_params: KeplerOrbit;
  modules: Record<string, unknown>;
  structural_integrity: number;
  created_at: Date;
}

export interface AuthTokens {
  accessToken: string;
  userId: string;
  username: string;
}

export interface AuthPayload {
  userId: string;
  username: string;
}

export interface RegisterRequest {
  username: string;
  password: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface CreateDiscoveryRequest {
  galaxy_x: number;
  galaxy_y: number;
  galaxy_z: number;
  star_index: number;
  planet_index?: number | null;
  name?: string | null;
}

export interface CreateBaseRequest {
  name: string;
  galaxy_x: number;
  galaxy_y: number;
  galaxy_z: number;
  star_index: number;
  planet_index: number;
  position: Coordinate3D;
  modules?: Record<string, unknown>;
}

export interface CreateBeaconRequest {
  message: string;
  galaxy_x: number;
  galaxy_y: number;
  galaxy_z: number;
  star_index: number;
  planet_index?: number | null;
  position: Coordinate3D;
}

export interface CreateStationRequest {
  name: string;
  galaxy_x: number;
  galaxy_y: number;
  galaxy_z: number;
  star_index: number;
  orbit_params: KeplerOrbit;
  modules?: Record<string, unknown>;
  structural_integrity?: number;
}

export interface WorldQueryRange {
  minGalaxyX: number;
  maxGalaxyX: number;
  minGalaxyY: number;
  maxGalaxyY: number;
  minGalaxyZ: number;
  maxGalaxyZ: number;
}

export interface WorldQueryResult {
  discoveries: Discovery[];
  bases: Base[];
  beacons: Beacon[];
  stations: Station[];
}

export interface PlanetEcosystem {
  id: string;
  galaxy_x: number;
  galaxy_y: number;
  galaxy_z: number;
  star_index: number;
  planet_index: number;
  species: Record<string, unknown>;
  populations: Record<string, unknown>;
  history: Record<string, unknown>;
  carrying_capacity: Record<string, unknown>;
  environment_params: Record<string, unknown>;
  introduced_species: string[];
  last_update_time: Date;
  is_balanced: boolean;
  events: Record<string, unknown>;
  updated_at: Date;
  created_at: Date;
}

export type AnalysisStatus = 'pending' | 'analyzing' | 'complete' | 'failed';

export interface BiosampleRecord {
  id: string;
  user_id: string;
  galaxy_x: number;
  galaxy_y: number;
  galaxy_z: number;
  star_index: number;
  planet_index: number;
  species_id: string;
  analysis_status: AnalysisStatus;
  analysis_progress: number;
  analysis: Record<string, unknown>;
  position_x: number;
  position_y: number;
  collected_at: Date;
  analyzed_at?: Date | null;
}

export type EcosystemEventType = 'hunt' | 'introduce' | 'harvest' | 'pollute' | 'restore';
export type EventSeverity = 'low' | 'medium' | 'high' | 'critical';

export interface EcosystemEventLog {
  id: string;
  user_id: string;
  galaxy_x: number;
  galaxy_y: number;
  galaxy_z: number;
  star_index: number;
  planet_index: number;
  event_type: EcosystemEventType;
  species_id?: string | null;
  description: string;
  severity: EventSeverity;
  created_at: Date;
}

export interface PlanetCoords {
  galaxy_x: number;
  galaxy_y: number;
  galaxy_z: number;
  star_index: number;
  planet_index: number;
}

export interface UpsertEcosystemRequest {
  species: Record<string, unknown>;
  populations: Record<string, unknown>;
  history?: Record<string, unknown>;
  carrying_capacity: Record<string, unknown>;
  environment_params: Record<string, unknown>;
  introduced_species?: string[];
  is_balanced: boolean;
  events?: Record<string, unknown>;
}

export interface HuntRequest {
  speciesId: string;
  amount: number;
}

export interface IntroduceSpeciesRequest {
  species: Record<string, unknown>;
}

export interface CreateBiosampleRequest {
  galaxy_x: number;
  galaxy_y: number;
  galaxy_z: number;
  star_index: number;
  planet_index: number;
  species_id: string;
  position_x: number;
  position_y: number;
}

export interface UpdateBiosampleAnalysisRequest {
  status?: AnalysisStatus;
  progress?: number;
  analysis?: Record<string, unknown>;
}

export type EntityType = 'discovery' | 'base' | 'beacon' | 'station';

export interface RealtimeUpdate {
  type: EntityType;
  action: 'create' | 'update' | 'delete';
  data: Discovery | Base | Beacon | Station;
}

export interface EcosystemRealtimeUpdate {
  type: 'ecosystem_event' | 'ecosystem_update';
  planet: PlanetCoords;
  data: EcosystemEventLog | PlanetEcosystem;
}
