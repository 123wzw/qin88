import { Vec3 } from './vector3';
import type { OrbitState, KeplerianElements } from './types';
export declare function solveKepler(meanAnomaly: number, eccentricity: number): number;
export declare function eccentricToTrueAnomaly(eccentricAnomaly: number, eccentricity: number): number;
export declare function trueToEccentricAnomaly(trueAnomaly: number, eccentricity: number): number;
export declare function eccentricToMeanAnomaly(eccentricAnomaly: number, eccentricity: number): number;
export declare function trueToMeanAnomaly(trueAnomaly: number, eccentricity: number): number;
export declare function meanToTrueAnomaly(meanAnomaly: number, eccentricity: number): number;
export declare function getOrbitalPeriod(semiMajorAxis: number, gravitationalParameter: number): number;
export declare function getMeanMotion(semiMajorAxis: number, gravitationalParameter: number): number;
export declare function getTrueAnomalyAtTime(orbit: OrbitState | KeplerianElements, time: number, gravitationalParameter?: number): number;
export declare function getOrbitalPosition(orbit: OrbitState | KeplerianElements, time: number, gravitationalParameter?: number): Vec3;
export declare function getOrbitalVelocity(orbit: OrbitState | KeplerianElements, time: number, gravitationalParameter?: number): Vec3;
export declare function getStateVectors(orbit: OrbitState | KeplerianElements, time: number, gravitationalParameter?: number): {
    position: Vec3;
    velocity: Vec3;
};
export declare function cartesianToKeplerian(position: Vec3, velocity: Vec3, gravitationalParameter: number): KeplerianElements;
