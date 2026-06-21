import { Vec3 } from './vector3';
import type { CelestialBody, Force } from './types';
export declare function computeGravitationalForce(body1: CelestialBody, body2: CelestialBody): Force;
export declare function computeGravitationalAcceleration(body: CelestialBody, targetPosition: Vec3): Vec3;
export declare function computeTotalGravitationalAcceleration(bodies: CelestialBody[], targetPosition: Vec3): Vec3;
export declare function computeGravitationalPotential(body: CelestialBody, targetPosition: Vec3): number;
export declare function computeTotalGravitationalPotential(bodies: CelestialBody[], targetPosition: Vec3): number;
export declare function computeSphereOfInfluence(centralMass: number, otherMass: number, distance: number): number;
export declare function computeHillSphere(centralMass: number, satelliteMass: number, semiMajorAxis: number, eccentricity?: number): number;
export declare function computeGravitationalParameter(mass: number): number;
export declare function findDominantBody(bodies: CelestialBody[], targetPosition: Vec3): CelestialBody | null;
export declare function computeTidalAcceleration(primaryBody: CelestialBody, targetPosition: Vec3, primaryPosition: Vec3): Vec3;
export declare function computeEscapeConditions(position: Vec3, velocity: Vec3, centralBody: CelestialBody): {
    escapeVelocity: number;
    currentSpeed: number;
    willEscape: boolean;
};
export declare function computeOrbitalEnergy(position: Vec3, velocity: Vec3, gravitationalParameter: number): number;
export declare function computeSpecificAngularMomentum(position: Vec3, velocity: Vec3): Vec3;
