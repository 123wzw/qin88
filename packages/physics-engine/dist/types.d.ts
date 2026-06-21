export interface Vector3 {
    x: number;
    y: number;
    z: number;
}
export interface OrbitState {
    semiMajorAxis: number;
    eccentricity: number;
    inclination: number;
    rightAscension: number;
    argumentOfPeriapsis: number;
    trueAnomaly: number;
    centralMass: number;
    epoch: number;
}
export interface ShipState {
    position: Vector3;
    velocity: Vector3;
    mass: number;
    dryMass: number;
    fuelMass: number;
    specificImpulse: number;
    thrust: number;
    orientation: Vector3;
    time: number;
}
export interface ManeuverNode {
    time: number;
    deltaV: Vector3;
    burnDuration: number;
    fuelRequired: number;
}
export interface CelestialBody {
    id: string;
    name: string;
    mass: number;
    radius: number;
    position: Vector3;
    velocity: Vector3;
    gravitationalParameter: number;
}
export interface KeplerianElements {
    a: number;
    e: number;
    i: number;
    raan: number;
    argp: number;
    nu: number;
}
export interface HohmannTransfer {
    transferOrbit: KeplerianElements;
    deltaV1: number;
    deltaV2: number;
    totalDeltaV: number;
    transferTime: number;
}
export interface PhysicsConstants {
    G: number;
    g0: number;
    AU: number;
    EARTH_MASS: number;
    EARTH_RADIUS: number;
    SOLAR_MASS: number;
}
export declare const PHYSICS_CONSTANTS: PhysicsConstants;
export type Force = Vector3;
export type Acceleration = Vector3;
