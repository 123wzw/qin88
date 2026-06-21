import type { WorldQueryRange, WorldQueryResult } from '../types.js';
export declare class WorldQueryService {
    queryByRange(range: WorldQueryRange): Promise<WorldQueryResult>;
    queryByStarSystem(galaxyX: number, galaxyY: number, galaxyZ: number, starIndex: number): Promise<WorldQueryResult>;
    queryByPlanet(galaxyX: number, galaxyY: number, galaxyZ: number, starIndex: number, planetIndex: number): Promise<WorldQueryResult>;
}
declare const _default: WorldQueryService;
export default _default;
