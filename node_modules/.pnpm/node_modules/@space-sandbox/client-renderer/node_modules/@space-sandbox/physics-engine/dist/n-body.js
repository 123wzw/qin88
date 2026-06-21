import { Vec3 } from './vector3';
import { PHYSICS_CONSTANTS } from './types';
const { G } = PHYSICS_CONSTANTS;
export function computeGravitationalForce(body1, body2) {
    const pos1 = new Vec3(body1.position.x, body1.position.y, body1.position.z);
    const pos2 = new Vec3(body2.position.x, body2.position.y, body2.position.z);
    const rVec = pos2.subtract(pos1);
    const rSquared = rVec.lengthSquared();
    if (rSquared === 0) {
        return { x: 0, y: 0, z: 0 };
    }
    const r = Math.sqrt(rSquared);
    const rNorm = rVec.divideScalar(r);
    const forceMagnitude = G * body1.mass * body2.mass / rSquared;
    return rNorm.multiplyScalar(forceMagnitude).toObject();
}
export function computeGravitationalAcceleration(body, targetPosition) {
    const bodyPos = new Vec3(body.position.x, body.position.y, body.position.z);
    const rVec = bodyPos.subtract(targetPosition);
    const rSquared = rVec.lengthSquared();
    if (rSquared === 0) {
        return new Vec3(0, 0, 0);
    }
    const r = Math.sqrt(rSquared);
    const rNorm = rVec.divideScalar(r);
    const accelMagnitude = G * body.mass / rSquared;
    return rNorm.multiplyScalar(accelMagnitude);
}
export function computeTotalGravitationalAcceleration(bodies, targetPosition) {
    let total = new Vec3(0, 0, 0);
    for (const body of bodies) {
        total = total.add(computeGravitationalAcceleration(body, targetPosition));
    }
    return total;
}
export function computeGravitationalPotential(body, targetPosition) {
    const bodyPos = new Vec3(body.position.x, body.position.y, body.position.z);
    const r = bodyPos.distanceTo(targetPosition);
    if (r === 0) {
        return -Infinity;
    }
    return -G * body.mass / r;
}
export function computeTotalGravitationalPotential(bodies, targetPosition) {
    let total = 0;
    for (const body of bodies) {
        total += computeGravitationalPotential(body, targetPosition);
    }
    return total;
}
export function computeSphereOfInfluence(centralMass, otherMass, distance) {
    if (centralMass <= 0 || otherMass <= 0) {
        throw new Error('Masses must be positive');
    }
    if (distance <= 0) {
        throw new Error('Distance must be positive');
    }
    const massRatio = otherMass / centralMass;
    const exponent = 2 / 5;
    return distance * Math.pow(massRatio, exponent);
}
export function computeHillSphere(centralMass, satelliteMass, semiMajorAxis, eccentricity = 0) {
    if (centralMass <= 0 || satelliteMass <= 0) {
        throw new Error('Masses must be positive');
    }
    if (semiMajorAxis <= 0) {
        throw new Error('Semi-major axis must be positive');
    }
    if (eccentricity < 0 || eccentricity >= 1) {
        throw new Error('Eccentricity must be in range [0, 1)');
    }
    const massRatio = satelliteMass / (3 * centralMass);
    const exponent = 1 / 3;
    const a = semiMajorAxis;
    const e = eccentricity;
    return a * (1 - e) * Math.pow(massRatio, exponent);
}
export function computeGravitationalParameter(mass) {
    if (mass <= 0) {
        throw new Error('Mass must be positive');
    }
    return G * mass;
}
export function findDominantBody(bodies, targetPosition) {
    if (bodies.length === 0) {
        return null;
    }
    let dominant = null;
    let maxAccel = 0;
    for (const body of bodies) {
        const accel = computeGravitationalAcceleration(body, targetPosition).length();
        if (accel > maxAccel) {
            maxAccel = accel;
            dominant = body;
        }
    }
    return dominant;
}
export function computeTidalAcceleration(primaryBody, targetPosition, primaryPosition) {
    const primaryPos = new Vec3(primaryBody.position.x, primaryBody.position.y, primaryBody.position.z);
    const rVec = primaryPos.subtract(primaryPosition);
    const r = rVec.length();
    if (r === 0) {
        return new Vec3(0, 0, 0);
    }
    const rNorm = rVec.divideScalar(r);
    const dVec = targetPosition.subtract(primaryPosition);
    const d = dVec.length();
    if (d === 0) {
        return new Vec3(0, 0, 0);
    }
    const dDotR = dVec.dot(rNorm);
    const factor = 3 * G * primaryBody.mass / (r ** 4);
    const term1 = rNorm.multiplyScalar(dDotR * factor);
    const term2 = dVec.multiplyScalar(factor / 3);
    return term1.subtract(term2);
}
export function computeEscapeConditions(position, velocity, centralBody) {
    const bodyPos = new Vec3(centralBody.position.x, centralBody.position.y, centralBody.position.z);
    const r = position.distanceTo(bodyPos);
    const mu = computeGravitationalParameter(centralBody.mass);
    const escapeVelocity = r > 0 ? Math.sqrt(2 * mu / r) : Infinity;
    const currentSpeed = velocity.length();
    const specificOrbitalEnergy = currentSpeed * currentSpeed / 2 - mu / r;
    const willEscape = specificOrbitalEnergy >= 0;
    return { escapeVelocity, currentSpeed, willEscape };
}
export function computeOrbitalEnergy(position, velocity, gravitationalParameter) {
    const r = position.length();
    const v = velocity.length();
    if (r === 0) {
        return -Infinity;
    }
    return v * v / 2 - gravitationalParameter / r;
}
export function computeSpecificAngularMomentum(position, velocity) {
    return position.cross(velocity);
}
//# sourceMappingURL=n-body.js.map