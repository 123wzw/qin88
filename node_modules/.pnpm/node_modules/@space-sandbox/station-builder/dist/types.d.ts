import type { Coordinate3D } from '@space-sandbox/universe-generator';
export type { Coordinate3D };
export declare enum ModuleType {
    HABITAT = "HABITAT",
    LABORATORY = "LABORATORY",
    FACTORY = "FACTORY",
    SHIPYARD = "SHIPYARD",
    POWER = "POWER",
    RADIATOR = "RADIATOR",
    STORAGE = "STORAGE",
    FUEL_TANK = "FUEL_TANK",
    THRUSTER = "THRUSTER",
    HUB = "HUB",
    BEAM = "BEAM"
}
export type Face = 'top' | 'bottom' | 'front' | 'back' | 'left' | 'right';
export interface ConnectionPoint {
    face: Face;
    offset: Coordinate3D;
}
export interface ModuleDefinition {
    type: ModuleType;
    name: string;
    baseMass: number;
    basePowerConsumption: number;
    basePowerGeneration: number;
    baseHeatGeneration: number;
    baseHeatDissipation: number;
    baseCapacity: number;
    baseCost: number;
    connectionPoints: ConnectionPoint[];
    size: Coordinate3D;
    structuralStrength: number;
}
export interface Module {
    id: string;
    type: ModuleType;
    position: Coordinate3D;
    rotation: Coordinate3D;
    mass: number;
    powerConsumption: number;
    powerGeneration: number;
    heatGeneration: number;
    heatDissipation: number;
    capacity: number;
    cost: number;
}
export interface Station {
    id: string;
    name: string;
    modules: Module[];
    centerOfMass: Coordinate3D;
    totalMass: number;
    totalPower: number;
    totalHeat: number;
    structuralIntegrity: number;
}
export interface IntegrityResult {
    score: number;
    issues: string[];
    criticalModules: string[];
    disconnectedComponents: string[][];
    unsupportedModules: string[];
}
export interface WeakPoint {
    moduleId: string;
    dependencyCount: number;
    riskLevel: 'low' | 'medium' | 'high' | 'critical';
}
export interface AdjacencyGraph {
    nodes: Map<string, Module>;
    edges: Map<string, Set<string>>;
}
