import type { LVParams, LVResult } from './types';
export declare function solveLotkaVolterra(preyCount: number, predatorCount: number, params: LVParams, dt: number): LVResult;
export declare function solveMultiSpeciesLV(populations: number[], interactionMatrix: number[][], growthRates: number[], dt: number): number[];
