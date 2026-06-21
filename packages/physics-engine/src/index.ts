export {
  Vector3,
  OrbitState,
  ShipState,
  ManeuverNode,
  CelestialBody,
  KeplerianElements,
  HohmannTransfer,
  PhysicsConstants,
  Force,
  Acceleration,
  PHYSICS_CONSTANTS
} from './types';

export { Vec3 } from './vector3';

export {
  solveKepler,
  eccentricToTrueAnomaly,
  trueToEccentricAnomaly,
  eccentricToMeanAnomaly,
  trueToMeanAnomaly,
  meanToTrueAnomaly,
  getOrbitalPeriod,
  getMeanMotion,
  getTrueAnomalyAtTime,
  getOrbitalPosition,
  getOrbitalVelocity,
  getStateVectors,
  cartesianToKeplerian
} from './kepler';

export {
  calculateDeltaV,
  calculateRequiredFuelMass,
  calculateFinalMass,
  calculateFuelConsumptionRate,
  calculateBurnDuration,
  computeHohmannTransfer,
  computeBiellipticTransfer,
  computeOrbitalPlaneChange,
  applyThrust,
  createManeuverNode,
  executeManeuver,
  calculateTsiolkovsky,
  calculateMassRatio,
  getOrbitalVelocity as getCircularOrbitalVelocity,
  getEscapeVelocity
} from './ship-physics';

export {
  computeGravitationalForce,
  computeGravitationalAcceleration,
  computeTotalGravitationalAcceleration,
  computeGravitationalPotential,
  computeTotalGravitationalPotential,
  computeSphereOfInfluence,
  computeHillSphere,
  computeGravitationalParameter,
  findDominantBody,
  computeTidalAcceleration,
  computeEscapeConditions,
  computeOrbitalEnergy,
  computeSpecificAngularMomentum
} from './n-body';

export {
  checkPlanetaryLanding,
  applyAtmosphericDrag,
  get1barRadius,
  getAtmosphereBoundaryRadius,
  checkCollisionWithPlanet
} from './collision';

export type {
  AtmosphericEntryState,
  CollisionResult,
  PlanetaryLandingCheckResult
} from './collision';
