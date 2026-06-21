export type { Biome, BiomeType, Planet, TerrainData } from '@space-sandbox/universe-generator';
export interface ClimatePreference {
    optimalTemperature: number;
    temperatureTolerance: number;
    optimalOxygen: number;
    oxygenTolerance: number;
    optimalPrecipitation: number;
    precipitationTolerance: number;
}
export type TrophicLevel = 'producer' | 'primary_consumer' | 'secondary_consumer' | 'top_predator' | 'decomposer';
export interface Species {
    id: string;
    name: string;
    trophicLevel: TrophicLevel;
    baseGrowthRate: number;
    baseMortalityRate: number;
    carryingCapacity: number;
    climatePreference: ClimatePreference;
    isInvasive?: boolean;
    introducedBy?: string;
    extinct?: boolean;
    extinctionTime?: number;
}
export interface Population {
    speciesId: string;
    count: number;
    history: PopulationRecord[];
    growthRateModifier: number;
}
export interface PopulationRecord {
    time: number;
    count: number;
}
export interface EnvironmentState {
    temperature: number;
    precipitation: number;
    oxygenLevel: number;
    time: number;
}
export interface Ecosystem {
    id: string;
    planetId: string;
    environment: EnvironmentState;
    species: Species[];
    populations: Record<string, Population>;
    interactionMatrix: number[][];
    carryingCapacities: Record<string, number>;
    history: SimulationStep[];
    events: EcologyEvent[];
}
export interface LVParams {
    r: number;
    a: number;
    b: number;
    m: number;
}
export interface MultiSpeciesLVParams {
    growthRates: number[];
    interactionMatrix: number[][];
}
export interface LVResult {
    prey: number;
    predator: number;
}
export interface SimulationStep {
    time: number;
    dt: number;
    populations: Record<string, number>;
    environment: EnvironmentState;
    biodiversityIndex: number;
    stabilityIndex: number;
    events: EcologyEvent[];
}
export interface InterventionResult {
    success: boolean;
    speciesId: string;
    playerId?: string;
    action: 'add' | 'remove' | 'introduce';
    message: string;
    populationChange: number;
    triggeredEvent?: EcologyEvent;
}
export type EcologyEventType = 'population_boom' | 'population_crash' | 'extinction' | 'species_introduction' | 'invasive_outbreak' | 'competitive_exclusion' | 'biodiversity_shift' | 'ecosystem_instability';
export interface EcologyEvent {
    id: string;
    type: EcologyEventType;
    time: number;
    speciesIds: string[];
    description: string;
    severity: 'low' | 'medium' | 'high' | 'critical';
    data?: Record<string, unknown>;
}
export type PopulationTrend = 'increasing' | 'decreasing' | 'stable';
