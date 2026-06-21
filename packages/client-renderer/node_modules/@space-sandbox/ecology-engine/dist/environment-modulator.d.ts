import type { Ecosystem, Species } from './types';
export declare function temperatureModifier(species: Species, temp: number): number;
export declare function oxygenModifier(species: Species, oxygenLevel: number): number;
export declare function precipitationModifier(species: Species, precipitation: number): number;
export declare function applyEnvironmentEffects(ecosystem: Ecosystem, _dt: number): void;
export declare function calculateBiodiversityIndex(ecosystem: Ecosystem): number;
export declare function calculateEcosystemStability(ecosystem: Ecosystem): number;
