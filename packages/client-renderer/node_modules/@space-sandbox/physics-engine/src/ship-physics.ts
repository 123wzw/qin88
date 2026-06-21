import { Vec3 } from './vector3';
import { getOrbitalPeriod } from './kepler';
import type { ShipState, ManeuverNode, HohmannTransfer, KeplerianElements } from './types';
import { PHYSICS_CONSTANTS } from './types';

const { G, g0 } = PHYSICS_CONSTANTS;

export function calculateDeltaV(
  specificImpulse: number,
  initialMass: number,
  finalMass: number
): number {
  if (specificImpulse <= 0) {
    throw new Error('Specific impulse must be positive');
  }
  if (initialMass <= 0 || finalMass <= 0) {
    throw new Error('Masses must be positive');
  }
  if (finalMass > initialMass) {
    throw new Error('Final mass cannot exceed initial mass');
  }
  return specificImpulse * g0 * Math.log(initialMass / finalMass);
}

export function calculateRequiredFuelMass(
  specificImpulse: number,
  initialMass: number,
  deltaV: number
): number {
  if (specificImpulse <= 0) {
    throw new Error('Specific impulse must be positive');
  }
  if (initialMass <= 0) {
    throw new Error('Initial mass must be positive');
  }
  const ve = specificImpulse * g0;
  const massRatio = Math.exp(deltaV / ve);
  const finalMass = initialMass / massRatio;
  if (finalMass <= 0) {
    throw new Error('Required delta-V exceeds rocket capability');
  }
  return initialMass - finalMass;
}

export function calculateFinalMass(
  specificImpulse: number,
  initialMass: number,
  deltaV: number
): number {
  if (specificImpulse <= 0) {
    throw new Error('Specific impulse must be positive');
  }
  if (initialMass <= 0) {
    throw new Error('Initial mass must be positive');
  }
  const ve = specificImpulse * g0;
  const massRatio = Math.exp(deltaV / ve);
  return initialMass / massRatio;
}

export function calculateFuelConsumptionRate(
  thrust: number,
  specificImpulse: number
): number {
  if (thrust <= 0) {
    throw new Error('Thrust must be positive');
  }
  if (specificImpulse <= 0) {
    throw new Error('Specific impulse must be positive');
  }
  return thrust / (specificImpulse * g0);
}

export function calculateBurnDuration(
  thrust: number,
  specificImpulse: number,
  fuelMass: number
): number {
  if (fuelMass < 0) {
    throw new Error('Fuel mass cannot be negative');
  }
  if (fuelMass === 0) {
    return 0;
  }
  const mDot = calculateFuelConsumptionRate(thrust, specificImpulse);
  return fuelMass / mDot;
}

export function computeHohmannTransfer(
  r1: number,
  r2: number,
  gravitationalParameter: number
): HohmannTransfer {
  if (r1 <= 0 || r2 <= 0) {
    throw new Error('Orbit radii must be positive');
  }
  if (gravitationalParameter <= 0) {
    throw new Error('Gravitational parameter must be positive');
  }

  const mu = gravitationalParameter;
  const aTransfer = (r1 + r2) / 2;

  const v1 = Math.sqrt(mu / r1);
  const v2 = Math.sqrt(mu / r2);
  const vPeri = Math.sqrt(mu * (2 / r1 - 1 / aTransfer));
  const vApo = Math.sqrt(mu * (2 / r2 - 1 / aTransfer));

  const deltaV1 = Math.abs(vPeri - v1);
  const deltaV2 = Math.abs(v2 - vApo);
  const totalDeltaV = deltaV1 + deltaV2;

  const transferTime = Math.PI * Math.sqrt((aTransfer ** 3) / mu);

  const transferOrbit: KeplerianElements = {
    a: aTransfer,
    e: Math.abs(r2 - r1) / (r1 + r2),
    i: 0,
    raan: 0,
    argp: 0,
    nu: 0
  };

  return {
    transferOrbit,
    deltaV1,
    deltaV2,
    totalDeltaV,
    transferTime
  };
}

export function computeBiellipticTransfer(
  r1: number,
  r2: number,
  rIntermediate: number,
  gravitationalParameter: number
): { deltaV1: number; deltaV2: number; deltaV3: number; totalDeltaV: number; transferTime: number } {
  if (r1 <= 0 || r2 <= 0 || rIntermediate <= 0) {
    throw new Error('All orbit radii must be positive');
  }
  if (gravitationalParameter <= 0) {
    throw new Error('Gravitational parameter must be positive');
  }

  const mu = gravitationalParameter;
  const rInt = Math.max(r1, r2) < rIntermediate
    ? rIntermediate
    : Math.min(r1, r2) > rIntermediate
      ? rIntermediate
      : Math.max(r1, r2) * 2;

  const a1 = (r1 + rInt) / 2;
  const a2 = (rInt + r2) / 2;

  const vCirc1 = Math.sqrt(mu / r1);
  const vCirc2 = Math.sqrt(mu / r2);
  const vPeri1 = Math.sqrt(mu * (2 / r1 - 1 / a1));
  const vApo1 = Math.sqrt(mu * (2 / rInt - 1 / a1));
  const vPeri2 = Math.sqrt(mu * (2 / rInt - 1 / a2));
  const vApo2 = Math.sqrt(mu * (2 / r2 - 1 / a2));

  const deltaV1 = Math.abs(vPeri1 - vCirc1);
  const deltaV2 = Math.abs(vPeri2 - vApo1);
  const deltaV3 = Math.abs(vCirc2 - vApo2);
  const totalDeltaV = deltaV1 + deltaV2 + deltaV3;

  const t1 = Math.PI * Math.sqrt((a1 ** 3) / mu);
  const t2 = Math.PI * Math.sqrt((a2 ** 3) / mu);
  const transferTime = t1 + t2;

  return { deltaV1, deltaV2, deltaV3, totalDeltaV, transferTime };
}

export function computeOrbitalPlaneChange(
  v1: number,
  v2: number,
  inclinationChange: number
): number {
  if (v1 < 0 || v2 < 0) {
    throw new Error('Velocities must be non-negative');
  }
  const dI = Math.abs(inclinationChange);
  return Math.sqrt(v1 * v1 + v2 * v2 - 2 * v1 * v2 * Math.cos(dI));
}

export function applyThrust(
  ship: ShipState,
  thrustDirection: Vec3,
  duration: number
): ShipState {
  if (duration < 0) {
    throw new Error('Duration cannot be negative');
  }
  if (duration === 0) {
    return { ...ship };
  }

  const dir = thrustDirection.normalize();
  if (dir.length() === 0) {
    return { ...ship };
  }

  const mDot = calculateFuelConsumptionRate(ship.thrust, ship.specificImpulse);
  const fuelBurned = mDot * duration;

  if (fuelBurned > ship.fuelMass) {
    const maxDuration = ship.fuelMass / mDot;
    return applyThrust(ship, thrustDirection, maxDuration);
  }

  const m0 = ship.mass;
  const mf = m0 - fuelBurned;
  const ve = ship.specificImpulse * g0;

  const deltaVMagnitude = ve * Math.log(m0 / mf);
  const deltaV = dir.multiplyScalar(deltaVMagnitude);

  const newVelocity = new Vec3(
    ship.velocity.x + deltaV.x,
    ship.velocity.y + deltaV.y,
    ship.velocity.z + deltaV.z
  );

  return {
    position: { ...ship.position },
    velocity: newVelocity.toObject(),
    mass: mf,
    dryMass: ship.dryMass,
    fuelMass: ship.fuelMass - fuelBurned,
    specificImpulse: ship.specificImpulse,
    thrust: ship.thrust,
    orientation: { ...ship.orientation },
    time: ship.time + duration
  };
}

export function createManeuverNode(
  ship: ShipState,
  deltaV: Vec3,
  executionTime: number
): ManeuverNode {
  const deltaVMagnitude = deltaV.length();
  const fuelRequired = calculateRequiredFuelMass(
    ship.specificImpulse,
    ship.mass,
    deltaVMagnitude
  );
  const burnDuration = calculateBurnDuration(
    ship.thrust,
    ship.specificImpulse,
    fuelRequired
  );

  return {
    time: executionTime,
    deltaV: deltaV.toObject(),
    burnDuration,
    fuelRequired
  };
}

export function executeManeuver(
  ship: ShipState,
  node: ManeuverNode
): ShipState {
  const direction = new Vec3(
    node.deltaV.x,
    node.deltaV.y,
    node.deltaV.z
  );
  return applyThrust(ship, direction, node.burnDuration);
}

export function calculateTsiolkovsky(
  specificImpulse: number,
  propellantMass: number,
  dryMass: number
): number {
  const initialMass = dryMass + propellantMass;
  return calculateDeltaV(specificImpulse, initialMass, dryMass);
}

export function calculateMassRatio(
  specificImpulse: number,
  deltaV: number
): number {
  if (specificImpulse <= 0) {
    throw new Error('Specific impulse must be positive');
  }
  const ve = specificImpulse * g0;
  return Math.exp(deltaV / ve);
}

export function getOrbitalVelocity(radius: number, gravitationalParameter: number): number {
  if (radius <= 0) {
    throw new Error('Orbit radius must be positive');
  }
  if (gravitationalParameter <= 0) {
    throw new Error('Gravitational parameter must be positive');
  }
  return Math.sqrt(gravitationalParameter / radius);
}

export function getEscapeVelocity(radius: number, gravitationalParameter: number): number {
  if (radius <= 0) {
    throw new Error('Orbit radius must be positive');
  }
  if (gravitationalParameter <= 0) {
    throw new Error('Gravitational parameter must be positive');
  }
  return Math.sqrt(2 * gravitationalParameter / radius);
}
