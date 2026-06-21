import type { Beacon, CreateBeaconRequest } from '../types.js';
export declare class BeaconRepository {
    findById(id: string): Promise<Beacon | null>;
    findByUserId(userId: string, limit?: number, offset?: number): Promise<Beacon[]>;
    findByRange(minGalaxyX: number, maxGalaxyX: number, minGalaxyY: number, maxGalaxyY: number, minGalaxyZ: number, maxGalaxyZ: number): Promise<Beacon[]>;
    findByStarSystem(galaxyX: number, galaxyY: number, galaxyZ: number, starIndex: number): Promise<Beacon[]>;
    create(userId: string, req: CreateBeaconRequest): Promise<Beacon>;
    updateMessage(id: string, message: string): Promise<Beacon | null>;
    delete(id: string): Promise<boolean>;
}
declare const _default: BeaconRepository;
export default _default;
