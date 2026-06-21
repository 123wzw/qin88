import type { Discovery, CreateDiscoveryRequest } from '../types.js';
export declare class DiscoveryRepository {
    findById(id: string): Promise<Discovery | null>;
    findByUserId(userId: string, limit?: number, offset?: number): Promise<Discovery[]>;
    findByCoordinate(galaxyX: number, galaxyY: number, galaxyZ: number, starIndex: number, planetIndex?: number | null): Promise<Discovery | null>;
    findByRange(minGalaxyX: number, maxGalaxyX: number, minGalaxyY: number, maxGalaxyY: number, minGalaxyZ: number, maxGalaxyZ: number): Promise<Discovery[]>;
    findByStarSystem(galaxyX: number, galaxyY: number, galaxyZ: number, starIndex: number): Promise<Discovery[]>;
    create(userId: string, req: CreateDiscoveryRequest): Promise<Discovery>;
    updateName(id: string, name: string): Promise<Discovery | null>;
    delete(id: string): Promise<boolean>;
}
declare const _default: DiscoveryRepository;
export default _default;
