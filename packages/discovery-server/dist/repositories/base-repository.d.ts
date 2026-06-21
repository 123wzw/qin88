import type { Base, CreateBaseRequest } from '../types.js';
export declare class BaseRepository {
    findById(id: string): Promise<Base | null>;
    findByUserId(userId: string, limit?: number, offset?: number): Promise<Base[]>;
    findByRange(minGalaxyX: number, maxGalaxyX: number, minGalaxyY: number, maxGalaxyY: number, minGalaxyZ: number, maxGalaxyZ: number): Promise<Base[]>;
    findByPlanet(galaxyX: number, galaxyY: number, galaxyZ: number, starIndex: number, planetIndex: number): Promise<Base[]>;
    create(userId: string, req: CreateBaseRequest): Promise<Base>;
    updateName(id: string, name: string): Promise<Base | null>;
    updateModules(id: string, modules: Record<string, unknown>): Promise<Base | null>;
    delete(id: string): Promise<boolean>;
}
declare const _default: BaseRepository;
export default _default;
