import type { Station, Module, ModuleType as ModuleTypeEnum, Coordinate3D } from './types';
export declare function createStation(name: string): Station;
export declare function validateConnection(station: Station, newModule: Module): {
    valid: boolean;
    reason?: string;
};
export declare function addModule(station: Station, moduleType: ModuleTypeEnum, position: Coordinate3D, rotation: Coordinate3D): {
    station: Station;
    module: Module;
    valid: boolean;
    reason?: string;
    detachedModules?: Module[];
};
export declare function removeModule(station: Station, moduleId: string): {
    station: Station;
    removedModule?: Module;
    detachedModules: Module[];
};
