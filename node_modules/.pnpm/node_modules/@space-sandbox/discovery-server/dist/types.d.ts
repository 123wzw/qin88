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
export type EntityType = 'discovery' | 'base' | 'beacon' | 'station';
export interface RealtimeUpdate {
    type: EntityType;
    action: 'create' | 'update' | 'delete';
    data: Discovery | Base | Beacon | Station;
}
