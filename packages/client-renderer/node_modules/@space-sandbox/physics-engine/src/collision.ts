import { Vec3 } from './vector3';
import type { ShipState, Vector3 } from './types';
import type { Planet, Atmosphere } from '@space-sandbox/universe-generator';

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

const STANDARD_ATMOSPHERE_HEIGHT = 8500;
const GAS_GIANT_SURFACE_PRESSURE = 1;
const CRUSH_PRESSURE = 1000;
const BURNUP_VELOCITY = 8000;
const SAFE_ENTRY_VELOCITY = 3000;

function barometricPressure(altitude: number, atmosphere: Atmosphere, planetRadius: number): number {
  const H = STANDARD_ATMOSPHERE_HEIGHT;
  const p0 = atmosphere.pressure;
  const scaleHeight = H * Math.sqrt(planetRadius / 6371000);
  return p0 * Math.exp(-altitude / scaleHeight);
}

function atmosphereDensity(pressure: number, temperature: number, atmosphere: Atmosphere): number {
  const molarMass = 0.02897;
  const gasConstant = 8.314;
  const pressurePa = pressure * 100000;
  return (pressurePa * molarMass) / (gasConstant * temperature);
}

function dragCoefficient(planetType: string, mach: number): number {
  if (planetType === 'gas_giant' || planetType === 'ice_giant') {
    return mach > 1 ? 0.4 : 1.2;
  }
  return mach > 1 ? 0.2 : 0.8;
}

function calculateDrag(
  velocity: Vec3,
  density: number,
  crossSectionalArea: number,
  cd: number
): Vec3 {
  const speed = velocity.length();
  if (speed === 0) return new Vec3(0, 0, 0);

  const dragMagnitude = 0.5 * density * speed * speed * crossSectionalArea * cd;
  const dragDir = velocity.normalize().negate();

  return dragDir.multiplyScalar(dragMagnitude);
}

function calculateHeatFlux(
  velocity: Vec3,
  density: number,
  hasHeatShield: boolean
): number {
  const speed = velocity.length();
  const bluntnessFactor = hasHeatShield ? 0.1 : 1.0;
  return bluntnessFactor * 1.83e-8 * Math.pow(density, 0.5) * Math.pow(speed, 3.15);
}

function isGasGiant(planetType: string): boolean {
  return planetType === 'gas_giant' || planetType === 'ice_giant';
}

export function checkPlanetaryLanding(
  ship: ShipState,
  planet: Planet,
  planetPosition: Vector3,
  deltaTime: number,
  options: {
    hasHeatShield?: boolean; crossSectionalArea?: number; shipHealth?: number } = {}
): PlanetaryLandingCheckResult {
  const {
    hasHeatShield = true,
    crossSectionalArea = 10,
    shipHealth = 100
  } = options;

  const shipPos = new Vec3(ship.position.x, ship.position.y, ship.position.z);
  const planetPos = new Vec3(planetPosition.x, planetPosition.y, planetPosition.z);
  const toCenter = planetPos.subtract(shipPos);
  const distanceToCenter = toCenter.length();
  const planetRadiusMeters = planet.radius * 1000;

  const shipVel = new Vec3(ship.velocity.x, ship.velocity.y, ship.velocity.z);
  const speed = shipVel.length();

  const altitudeAbove1bar = distanceToCenter - planetRadiusMeters;

  let pressure = 0;
  let density = 0;
  let dragAccel = new Vec3(0, 0, 0);
  let heatRate = 0;
  let isSafe = true;
  let recommendedAction: PlanetaryLandingCheckResult['recommendedAction'] = 'continue';

  if (planet.atmosphere && planet.atmosphere.pressure > 0) {
    pressure = barometricPressure(altitudeAbove1bar, planet.atmosphere, planetRadiusMeters);

    const temp = planet.surfaceTemperature + 288;
    density = atmosphereDensity(pressure, temp, planet.atmosphere);

    const mach = speed / 343;
    const cd = dragCoefficient(planet.type, mach);
    const dragForce = calculateDrag(shipVel, density, crossSectionalArea, cd);
    dragAccel = dragForce.multiplyScalar(1 / ship.mass);

    heatRate = calculateHeatFlux(shipVel, density, hasHeatShield);

    if (isGasGiant(planet.type)) {
      if (altitudeAbove1bar < -1000 && pressure > 10 && speed > SAFE_ENTRY_VELOCITY) {
        isSafe = false;
        recommendedAction = 'slow_down';
      }

      if (pressure > CRUSH_PRESSURE) {
        isSafe = false;
        recommendedAction = 'turn_back';
      }

      if (speed > BURNUP_VELOCITY && !hasHeatShield) {
        isSafe = false;
        recommendedAction = 'eject';
      }
    } else {
      if (distanceToCenter < planetRadiusMeters * 0.99) {
        isSafe = false;
        recommendedAction = speed > 100 ? 'eject' : 'continue';
      }
    }
  } else {
    if (distanceToCenter < planetRadiusMeters) {
      isSafe = false;
      recommendedAction = 'eject';
    }
  }

  return {
    distanceToCenter,
    altitudeAbove1bar,
    isInAtmosphere: pressure > 0.01,
    pressure,
    density,
    dragAcceleration: dragAccel.toObject(),
    heatRate,
    isSafe,
    recommendedAction
  };
}

export function applyAtmosphericDrag(
  ship: ShipState,
  planet: Planet,
  planetPosition: Vector3,
  deltaTime: number,
  options: { hasHeatShield?: boolean; crossSectionalArea?: number } = {}
): { updatedShip: ShipState; entryState: AtmosphericEntryState } {
  const { hasHeatShield = true, crossSectionalArea = 10 } = options;

  const shipPos = new Vec3(ship.position.x, ship.position.y, ship.position.z);
  const planetPos = new Vec3(planetPosition.x, planetPosition.y, planetPosition.z);
  const toCenter = planetPos.subtract(shipPos);
  const distanceToCenter = toCenter.length();
  const planetRadiusMeters = planet.radius * 1000;
  const altitudeAbove1bar = distanceToCenter - planetRadiusMeters;

  let structuralHealth = 100;
  let isBurningUp = false;
  let isInAtmosphere = false;
  let currentPressure = 0;
  let currentAltitude = altitudeAbove1bar;
  let dragForce = { x: 0, y: 0, z: 0 };
  let heatFlux = 0;
  let machNumber = 0;

  const shipVel = new Vec3(ship.velocity.x, ship.velocity.y, ship.velocity.z);
  const speed = shipVel.length();

  if (planet.atmosphere && planet.atmosphere.pressure > 0) {
    currentPressure = barometricPressure(altitudeAbove1bar, planet.atmosphere, planetRadiusMeters);
    isInAtmosphere = currentPressure > 0.01;

    if (isInAtmosphere) {
      const temp = planet.surfaceTemperature + 288;
      const density = atmosphereDensity(currentPressure, temp, planet.atmosphere);

      machNumber = speed / 343;
      const cd = dragCoefficient(planet.type, machNumber);
      const dragVec = calculateDrag(shipVel, density, crossSectionalArea, cd);
      dragForce = dragVec.toObject();

      heatFlux = calculateHeatFlux(shipVel, density, hasHeatShield);

      const deltaV = dragVec.multiplyScalar(deltaTime / ship.mass);
      const newVel = shipVel.add(deltaV);

      if (heatFlux > 1e6 && !hasHeatShield) {
        isBurningUp = true;
        structuralHealth = Math.max(0, 100 - (heatFlux / 1e6) * deltaTime);
      }

      if (isGasGiant(planet.type) && currentPressure > CRUSH_PRESSURE) {
        structuralHealth = Math.max(0, structuralHealth - (currentPressure / CRUSH_PRESSURE) * 10);
        isBurningUp = true;
      }

      ship = {
        ...ship,
        velocity: newVel.toObject(),
        time: ship.time + deltaTime
      };
    }
  }

  return {
    updatedShip: ship,
    entryState: {
      isInAtmosphere,
      currentAltitude,
      currentPressure,
      dragForce,
      heatFlux,
      isBurningUp,
      hasHeatShield,
      structuralHealth,
      machNumber
    }
  };
}

export function get1barRadius(planet: Planet): number {
  return planet.radius * 1000;
}

export function getAtmosphereBoundaryRadius(planet: Planet): number {
  if (!planet.atmosphere || planet.atmosphere.pressure <= 0) {
    return planet.radius * 1000;
  }

  const scaleHeight = STANDARD_ATMOSPHERE_HEIGHT * Math.sqrt(planet.radius / 6371);
  return (planet.radius * 1000) + scaleHeight * 10;
}

export function checkCollisionWithPlanet(
  shipPosition: Vector3,
  planet: Planet,
  planetPosition: Vector3
): CollisionResult {
  const shipPos = new Vec3(shipPosition.x, shipPosition.y, shipPosition.z);
  const planetPos = new Vec3(planetPosition.x, planetPosition.y, planetPosition.z);

  const toCenter = planetPos.subtract(shipPos);
  const distance = toCenter.length();

  if (distance === 0) {
    return {
      hasCollided: false,
      collisionType: 'none',
      penetrationDepth: 0,
      normal: { x: 0, y: 0, z: 0 }
    };
  }

  const normal = toCenter.normalize();
  const planetRadiusMeters = planet.radius * 1000;

  if (isGasGiant(planet.type)) {
    const atmosphereBoundary = getAtmosphereBoundaryRadius(planet);
    const radius1bar = get1barRadius(planet);

    if (distance < radius1bar * 0.5) {
      return {
        hasCollided: true,
        collisionType: 'deep_atmosphere',
        penetrationDepth: radius1bar * 0.5 - distance,
        normal: normal.negate().toObject()
      };
    }

    if (distance < radius1bar) {
      return {
        hasCollided: true,
        collisionType: 'atmosphere_boundary',
        penetrationDepth: radius1bar - distance,
        normal: normal.negate().toObject()
      };
    }

    return {
      hasCollided: false,
      collisionType: 'none',
      penetrationDepth: 0,
      normal: { x: 0, y: 0, z: 0 }
    };
  } else {
    if (distance < planetRadiusMeters) {
      return {
        hasCollided: true,
        collisionType: 'surface',
        penetrationDepth: planetRadiusMeters - distance,
        normal: normal.negate().toObject()
      };
    }

    return {
      hasCollided: false,
      collisionType: 'none',
      penetrationDepth: 0,
      normal: { x: 0, y: 0, z: 0 }
    };
  }
}
