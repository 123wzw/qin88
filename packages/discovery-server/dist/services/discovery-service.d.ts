import type { Discovery, CreateDiscoveryRequest, WorldQueryRange } from '../types.js';
export declare class DiscoveryService {
    recordDiscovery(userId: string, req: CreateDiscoveryRequest): Promise<Discovery>;
    getUserDiscoveries(userId: string, page?: number, pageSize?: number): Promise<Discovery[]>;
    getDiscoveryById(id: string): Promise<Discovery | null>;
    getDiscoveriesInRange(range: WorldQueryRange): Promise<Discovery[]>;
    getDiscoveriesInStarSystem(galaxyX: number, galaxyY: number, galaxyZ: number, starIndex: number): Promise<Discovery[]>;
    getDiscoveryByCoordinate(galaxyX: number, galaxyY: number, galaxyZ: number, starIndex: number, planetIndex?: number | null): Promise<Discovery | null>;
    updateDiscoveryName(id: string, userId: string, name: string): Promise<Discovery | null>;
    deleteDiscovery(id: string, userId: string): Promise<boolean>;
}
declare const _default: DiscoveryService;
export default _default;
