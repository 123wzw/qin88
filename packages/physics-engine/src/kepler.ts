import { Vec3 } from './vector3';
import type { OrbitState, KeplerianElements } from './types';
import { PHYSICS_CONSTANTS } from './types';

const KEPLER_TOLERANCE = 1e-12;
const KEPLER_MAX_ITERATIONS = 100;

export function solveKepler(meanAnomaly: number, eccentricity: number): number {
  if (eccentricity < 0 || eccentricity >= 1) {
    throw new Error('Eccentricity must be in range [0, 1) for elliptical orbits');
  }

  if (eccentricity === 0) {
    return meanAnomaly;
  }

  const M = normalizeAngle(meanAnomaly);

  let E: number;
  if (eccentricity < 0.8) {
    E = M;
  } else {
    E = Math.PI;
  }

  for (let i = 0; i < KEPLER_MAX_ITERATIONS; i++) {
    const f = E - eccentricity * Math.sin(E) - M;
    const fPrime = 1 - eccentricity * Math.cos(E);

    if (Math.abs(f) < KEPLER_TOLERANCE) {
      break;
    }

    const delta = f / fPrime;
    E = E - delta;
  }

  return E;
}

export function eccentricToTrueAnomaly(eccentricAnomaly: number, eccentricity: number): number {
  if (eccentricity === 0) {
    return eccentricAnomaly;
  }

  const cosE = Math.cos(eccentricAnomaly);
  const sinE = Math.sin(eccentricAnomaly);
  const nu = Math.atan2(
    Math.sqrt(1 - eccentricity * eccentricity) * sinE,
    cosE - eccentricity
  );

  return normalizeAngle(nu);
}

export function trueToEccentricAnomaly(trueAnomaly: number, eccentricity: number): number {
  if (eccentricity === 0) {
    return trueAnomaly;
  }

  const nu = normalizeAngle(trueAnomaly);
  const cosNu = Math.cos(nu);
  const sinNu = Math.sin(nu);

  const E = Math.atan2(
    Math.sqrt(1 - eccentricity * eccentricity) * sinNu,
    eccentricity + cosNu
  );

  return normalizeAngle(E);
}

export function eccentricToMeanAnomaly(eccentricAnomaly: number, eccentricity: number): number {
  return normalizeAngle(eccentricAnomaly - eccentricity * Math.sin(eccentricAnomaly));
}

export function trueToMeanAnomaly(trueAnomaly: number, eccentricity: number): number {
  const E = trueToEccentricAnomaly(trueAnomaly, eccentricity);
  return eccentricToMeanAnomaly(E, eccentricity);
}

export function meanToTrueAnomaly(meanAnomaly: number, eccentricity: number): number {
  const E = solveKepler(meanAnomaly, eccentricity);
  return eccentricToTrueAnomaly(E, eccentricity);
}

export function getOrbitalPeriod(semiMajorAxis: number, gravitationalParameter: number): number {
  if (semiMajorAxis <= 0) {
    throw new Error('Semi-major axis must be positive');
  }
  if (gravitationalParameter <= 0) {
    throw new Error('Gravitational parameter must be positive');
  }
  return 2 * Math.PI * Math.sqrt((semiMajorAxis ** 3) / gravitationalParameter);
}

export function getMeanMotion(semiMajorAxis: number, gravitationalParameter: number): number {
  if (semiMajorAxis <= 0) {
    throw new Error('Semi-major axis must be positive');
  }
  if (gravitationalParameter <= 0) {
    throw new Error('Gravitational parameter must be positive');
  }
  return Math.sqrt(gravitationalParameter / (semiMajorAxis ** 3));
}

export function getTrueAnomalyAtTime(
  orbit: OrbitState | KeplerianElements,
  time: number,
  gravitationalParameter?: number
): number {
  const a = 'semiMajorAxis' in orbit ? orbit.semiMajorAxis : orbit.a;
  const e = 'eccentricity' in orbit ? orbit.eccentricity : orbit.e;
  const nu0 = 'trueAnomaly' in orbit ? orbit.trueAnomaly : orbit.nu;

  const mu = gravitationalParameter ?? (
    'centralMass' in orbit
      ? PHYSICS_CONSTANTS.G * (orbit as OrbitState).centralMass
      : PHYSICS_CONSTANTS.G * PHYSICS_CONSTANTS.SOLAR_MASS
  );

  const epoch = 'epoch' in orbit ? (orbit as OrbitState).epoch : 0;
  const dt = time - epoch;

  const n = getMeanMotion(a, mu);
  const M0 = trueToMeanAnomaly(nu0, e);
  const M = normalizeAngle(M0 + n * dt);

  return meanToTrueAnomaly(M, e);
}

export function getOrbitalPosition(
  orbit: OrbitState | KeplerianElements,
  time: number,
  gravitationalParameter?: number
): Vec3 {
  const elements = extractElements(orbit);
  const mu = gravitationalParameter ?? getGravitationalParameter(orbit);
  const nu = getTrueAnomalyAtTime(orbit, time, mu);

  return getPositionFromElements(elements, nu);
}

export function getOrbitalVelocity(
  orbit: OrbitState | KeplerianElements,
  time: number,
  gravitationalParameter?: number
): Vec3 {
  const elements = extractElements(orbit);
  const mu = gravitationalParameter ?? getGravitationalParameter(orbit);
  const nu = getTrueAnomalyAtTime(orbit, time, mu);

  return getVelocityFromElements(elements, nu, mu);
}

export function getStateVectors(
  orbit: OrbitState | KeplerianElements,
  time: number,
  gravitationalParameter?: number
): { position: Vec3; velocity: Vec3 } {
  const elements = extractElements(orbit);
  const mu = gravitationalParameter ?? getGravitationalParameter(orbit);
  const nu = getTrueAnomalyAtTime(orbit, time, mu);

  return {
    position: getPositionFromElements(elements, nu),
    velocity: getVelocityFromElements(elements, nu, mu)
  };
}

export function cartesianToKeplerian(
  position: Vec3,
  velocity: Vec3,
  gravitationalParameter: number
): KeplerianElements {
  const r = position.length();
  const v = velocity.length();
  const rVec = position.clone();
  const vVec = velocity.clone();

  const h = rVec.cross(vVec);
  const hMag = h.length();

  if (hMag === 0) {
    throw new Error('Angular momentum is zero - degenerate orbit');
  }

  const hNorm = h.normalize();
  const i = Math.acos(Math.max(-1, Math.min(1, hNorm.z)));

  const n = new Vec3(0, 0, 1).cross(h);
  const nMag = n.length();

  let raan = 0;
  if (nMag > 0) {
    const nNorm = n.normalize();
    raan = Math.atan2(nNorm.y, nNorm.x);
  }

  const mu = gravitationalParameter;
  const eVec = (vVec.cross(h).divideScalar(mu)).subtract(rVec.normalize());
  const e = eVec.length();

  let argp = 0;
  if (nMag > 0 && e > 1e-15) {
    const eNorm = eVec.normalize();
    const nNorm = n.normalize();
    const dotNE = nNorm.dot(eNorm);
    argp = Math.atan2(
      (nNorm.cross(eNorm)).dot(hNorm),
      dotNE
    );
  } else if (e > 1e-15) {
    const eNorm = eVec.normalize();
    argp = Math.atan2(eNorm.y, eNorm.x);
  }

  const rDotV = rVec.dot(vVec);
  let nu: number;
  if (e > 1e-15) {
    const eNorm = eVec.normalize();
    const rNorm = rVec.normalize();
    const dotER = eNorm.dot(rNorm);
    nu = Math.atan2(
      (eNorm.cross(rNorm)).dot(hNorm),
      dotER
    );
  } else {
    if (i < 1e-15 || Math.abs(i - Math.PI) < 1e-15) {
      nu = Math.atan2(position.y, position.x);
    } else {
      const nNorm = n.normalize();
      const rNorm = rVec.normalize();
      const dotNR = nNorm.dot(rNorm);
      nu = Math.atan2(
        (nNorm.cross(rNorm)).dot(hNorm),
        dotNR
      );
    }
  }

  const energy = v * v / 2 - mu / r;
  let a: number;
  if (Math.abs(e - 1.0) > 1e-15) {
    a = -mu / (2 * energy);
  } else {
    const p = hMag * hMag / mu;
    a = p / (1 - e * e);
  }

  return {
    a,
    e,
    i: normalizeAngle(i),
    raan: normalizeAngle(raan),
    argp: normalizeAngle(argp),
    nu: normalizeAngle(nu)
  };
}

function extractElements(orbit: OrbitState | KeplerianElements): KeplerianElements {
  if ('a' in orbit) {
    return orbit;
  }
  return {
    a: orbit.semiMajorAxis,
    e: orbit.eccentricity,
    i: orbit.inclination,
    raan: orbit.rightAscension,
    argp: orbit.argumentOfPeriapsis,
    nu: orbit.trueAnomaly
  };
}

function getGravitationalParameter(orbit: OrbitState | KeplerianElements): number {
  if ('centralMass' in orbit && orbit.centralMass > 0) {
    return PHYSICS_CONSTANTS.G * orbit.centralMass;
  }
  return PHYSICS_CONSTANTS.G * PHYSICS_CONSTANTS.SOLAR_MASS;
}

function getPositionFromElements(elements: KeplerianElements, trueAnomaly: number): Vec3 {
  const { a, e, i, raan, argp } = elements;
  const nu = trueAnomaly;

  const p = a * (1 - e * e);
  const r = p / (1 + e * Math.cos(nu));

  const rPerifocal = new Vec3(r * Math.cos(nu), r * Math.sin(nu), 0);

  return perifocalToInertial(rPerifocal, raan, argp, i);
}

function getVelocityFromElements(elements: KeplerianElements, trueAnomaly: number, mu: number): Vec3 {
  const { a, e, i, raan, argp } = elements;
  const nu = trueAnomaly;

  const p = a * (1 - e * e);
  const sqrtMuP = Math.sqrt(mu / p);

  const vPerifocal = new Vec3(
    -sqrtMuP * Math.sin(nu),
    sqrtMuP * (e + Math.cos(nu)),
    0
  );

  return perifocalToInertial(vPerifocal, raan, argp, i);
}

function perifocalToInertial(vec: Vec3, raan: number, argp: number, inclination: number): Vec3 {
  const cosRaan = Math.cos(raan);
  const sinRaan = Math.sin(raan);
  const cosArgp = Math.cos(argp);
  const sinArgp = Math.sin(argp);
  const cosI = Math.cos(inclination);
  const sinI = Math.sin(inclination);

  const m11 = cosRaan * cosArgp - sinRaan * sinArgp * cosI;
  const m12 = -cosRaan * sinArgp - sinRaan * cosArgp * cosI;
  const m13 = sinRaan * sinI;
  const m21 = sinRaan * cosArgp + cosRaan * sinArgp * cosI;
  const m22 = -sinRaan * sinArgp + cosRaan * cosArgp * cosI;
  const m23 = -cosRaan * sinI;
  const m31 = sinArgp * sinI;
  const m32 = cosArgp * sinI;
  const m33 = cosI;

  return new Vec3(
    m11 * vec.x + m12 * vec.y + m13 * vec.z,
    m21 * vec.x + m22 * vec.y + m23 * vec.z,
    m31 * vec.x + m32 * vec.y + m33 * vec.z
  );
}

function normalizeAngle(angle: number): number {
  let result = angle % (2 * Math.PI);
  if (result < 0) {
    result += 2 * Math.PI;
  }
  return result;
}
