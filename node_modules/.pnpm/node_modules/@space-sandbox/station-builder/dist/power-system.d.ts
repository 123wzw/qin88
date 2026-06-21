import type { Station, Module } from './types';
export interface PowerBalanceResult {
    totalGeneration: number;
    totalConsumption: number;
    balance: number;
    poweredModules: number;
    unpoweredModules: number;
}
export interface HeatBalanceResult {
    totalGeneration: number;
    totalDissipation: number;
    balance: number;
    overheatingModules: Module[];
}
export interface OverloadedModule {
    module: Module;
    overloadRatio: number;
    type: 'power' | 'heat' | 'both';
}
export declare function calculatePowerBalance(station: Station): PowerBalanceResult;
export declare function calculateHeatBalance(station: Station): HeatBalanceResult;
export declare function findOverloadedModules(station: Station): OverloadedModule[];
