import type { Station, CreateStationRequest } from '../types.js';
export declare class StationRepository {
    findById(id: string): Promise<Station | null>;
    findByUserId(userId: string, limit?: number, offset?: number): Promise<Station[]>;
    findByRange(minGalaxyX: number, maxGalaxyX: number, minGalaxyY: number, maxGalaxyY: number, minGalaxyZ: number, maxGalaxyZ: number): Promise<Station[]>;
    findByStarSystem(galaxyX: number, galaxyY: number, galaxyZ: number, starIndex: number): Promise<Station[]>;
    create(userId: string, req: CreateStationRequest): Promise<Station>;
    updateName(id: string, name: string): Promise<Station | null>;
    updateOrbitParams(id: string, orbitParams: Record<string, unknown>): Promise<Station | null>;
    updateModules(id: string, modules: Record<string, unknown>): Promise<Station | null>;
    updateStructuralIntegrity(id: string, integrity: number): Promise<Station | null>;
    delete(id: string): Promise<boolean>;
}
declare const _default: StationRepository;
export default _default;
