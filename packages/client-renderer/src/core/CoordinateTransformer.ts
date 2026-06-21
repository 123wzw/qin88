import type { Vector3 } from '@space-sandbox/physics-engine';
import type { Coordinate3D, Star, Planet } from '@space-sandbox/universe-generator';
import { getOrbitalPosition, Vec3, PHYSICS_CONSTANTS } from '@space-sandbox/physics-engine';

export const GALAXY_SCALE = 3.085677581491367e16;
export const STAR_RENDER_SCALE = 1e-13;
export const PLANET_RENDER_SCALE = 1e-9;

export class CoordinateTransformer {
  private playerGalaxyCoordinate: Coordinate3D;
  private playerLocalOffset: Vector3;

  constructor(
    initialGalaxyCoord: Coordinate3D = { x: 0, y: 0, z: 0 },
    initialLocalOffset: Vector3 = { x: 0, y: 0, z: 0 }
  ) {
    this.playerGalaxyCoordinate = { ...initialGalaxyCoord };
    this.playerLocalOffset = { ...initialLocalOffset };
  }

  updatePlayerPosition(galaxyCoord: Coordinate3D, localOffset: Vector3): void {
    this.playerGalaxyCoordinate = { ...galaxyCoord };
    this.playerLocalOffset = { ...localOffset };
  }

  galaxyToLocal(galaxyCoord: Coordinate3D, worldOffset: Vector3 = { x: 0, y: 0, z: 0 }): Vector3 {
    const deltaGalaxy: Coordinate3D = {
      x: galaxyCoord.x - this.playerGalaxyCoordinate.x,
      y: galaxyCoord.y - this.playerGalaxyCoordinate.y,
      z: galaxyCoord.z - this.playerGalaxyCoordinate.z
    };

    return {
      x: deltaGalaxy.x * GALAXY_SCALE * STAR_RENDER_SCALE + worldOffset.x * STAR_RENDER_SCALE - this.playerLocalOffset.x,
      y: deltaGalaxy.y * GALAXY_SCALE * STAR_RENDER_SCALE + worldOffset.y * STAR_RENDER_SCALE - this.playerLocalOffset.y,
      z: deltaGalaxy.z * GALAXY_SCALE * STAR_RENDER_SCALE + worldOffset.z * STAR_RENDER_SCALE - this.playerLocalOffset.z
    };
  }

  localToGalaxy(localPos: Vector3): { galaxyCoord: Coordinate3D; worldOffset: Vector3 } {
    const worldX = (localPos.x + this.playerLocalOffset.x) / STAR_RENDER_SCALE;
    const worldY = (localPos.y + this.playerLocalOffset.y) / STAR_RENDER_SCALE;
    const worldZ = (localPos.z + this.playerLocalOffset.z) / STAR_RENDER_SCALE;

    const galaxyX = Math.floor(worldX / GALAXY_SCALE);
    const galaxyY = Math.floor(worldY / GALAXY_SCALE);
    const galaxyZ = Math.floor(worldZ / GALAXY_SCALE);

    return {
      galaxyCoord: {
        x: galaxyX + this.playerGalaxyCoordinate.x,
        y: galaxyY + this.playerGalaxyCoordinate.y,
        z: galaxyZ + this.playerGalaxyCoordinate.z
      },
      worldOffset: {
        x: worldX - galaxyX * GALAXY_SCALE,
        y: worldY - galaxyY * GALAXY_SCALE,
        z: worldZ - galaxyZ * GALAXY_SCALE
      }
    };
  }

  starIndexToLocalPosition(star: Star): Vector3 {
    return this.galaxyToLocal(this.playerGalaxyCoordinate, star.position);
  }

  planetOrbitPosition(planet: Planet, starPosition: Coordinate3D, time: number): Vector3 {
    const centralMass = PHYSICS_CONSTANTS.SOLAR_MASS;
    const mu = PHYSICS_CONSTANTS.G * centralMass;

    const orbitElements = {
      semiMajorAxis: planet.orbit.semiMajorAxis * PHYSICS_CONSTANTS.AU,
      eccentricity: planet.orbit.eccentricity,
      inclination: planet.orbit.inclination,
      rightAscension: planet.orbit.longitudeOfAscendingNode,
      argumentOfPeriapsis: planet.orbit.argumentOfPeriapsis,
      trueAnomaly: planet.orbit.trueAnomaly,
      centralMass,
      epoch: 0
    };

    const orbitPos = getOrbitalPosition(orbitElements, time, mu);

    const worldPos = new Vec3(
      starPosition.x + orbitPos.x,
      starPosition.y + orbitPos.y,
      starPosition.z + orbitPos.z
    );

    return this.galaxyToLocal(this.playerGalaxyCoordinate, worldPos.toObject());
  }

  distanceToPoint(localPos: Vector3): number {
    const dx = localPos.x;
    const dy = localPos.y;
    const dz = localPos.z;
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
  }

  getPlayerGalaxyCoordinate(): Coordinate3D {
    return { ...this.playerGalaxyCoordinate };
  }

  getPlayerLocalOffset(): Vector3 {
    return { ...this.playerLocalOffset };
  }
}
