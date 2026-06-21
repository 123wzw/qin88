import type { Station, Module, IntegrityResult, WeakPoint, Coordinate3D } from './types';
export declare function calculateCenterOfMass(modules: Module[]): Coordinate3D;
export declare function calculateStructuralIntegrity(station: Station): IntegrityResult;
export declare function simulateModuleRemoval(station: Station, moduleId: string): Module[];
export declare function findWeakPoints(station: Station): WeakPoint[];
