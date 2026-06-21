import type { EcologyEvent, EcologyEventType, Ecosystem, InterventionResult, PopulationTrend, SimulationStep, Species } from './types';
export declare class EcosystemSimulator {
    private ecosystem;
    constructor(ecosystem: Ecosystem);
    step(dt: number): SimulationStep;
    simulateTo(targetTime: number): SimulationStep[];
    addSpecies(species: Species, initialPopulation: number): InterventionResult;
    removeSpecies(speciesId: string, amount: number, playerId?: string): InterventionResult;
    introduceSpecies(species: Species, playerId: string): InterventionResult;
    checkExtinctions(): EcologyEvent[];
    detectEvents(): EcologyEvent[];
    getPopulationTrend(speciesId: string, window?: number): PopulationTrend;
    getCurrentState(): Ecosystem;
    private calculateTrend;
    private expandInteractionMatrix;
}
export type { EcologyEventType };
