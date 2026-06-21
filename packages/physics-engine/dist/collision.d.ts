import type { ShipState, Vector3 } from './types';
import type { Planet } from '@space-sandbox/universe-generator';
export interface AtmosphericEntryState {
    isInAtmosphere: boolean;
    currentAltitude: number;
    currentPressure: number;
    dragForce: Vector3;
    heatFlux: number;
    isBurningUp: boolean;
    hasHeatShield: boolean;
    structuralHealth: number;
    machNumber: number;
}
export interface CollisionResult {
    hasCollided: boolean;
    collisionType: 'none' | 'surface' | 'atmosphere_boundary' | 'deep_atmosphere';
    penetrationDepth: number;
    normal: Vector3;
    atmosphericState?: AtmosphericEntryState;
}
export interface PlanetaryLandingCheckResult {
    distanceToCenter: number;
    altitudeAbove1bar: number;
    isInAtmosphere: boolean;
    pressure: number;
    density: number;
    dragAcceleration: Vector3;
    heatRate: number;
    isSafe: boolean;
    recommendedAction: 'continue' | 'slow_down' | 'turn_back' | 'eject';
}
export declare function checkPlanetaryLanding(ship: ShipState, planet: Planet, planetPosition: Vector3, deltaTime: number, options?: {
    hasHeatShield?: boolean;
    crossSectionalArea?: number;
    shipHealth?: number;
}): PlanetaryLandingCheckResult;
export declare function applyAtmosphericDrag(ship: ShipState, planet: Planet, planetPosition: Vector3, deltaTime: number, options?: {
    hasHeatShield?: boolean;
    crossSectionalArea?: number;
}): {
    updatedShip: ShipState;
    entryState: AtmosphericEntryState;
};
export declare function get1barRadius(planet: Planet): number;
export declare function getAtmosphereBoundaryRadius(planet: Planet): number;
export declare function checkCollisionWithPlanet(shipPosition: Vector3, planet: Planet, planetPosition: Vector3): CollisionResult;
