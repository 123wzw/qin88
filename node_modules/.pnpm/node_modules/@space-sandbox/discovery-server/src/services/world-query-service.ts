import discoveryRepository from '../repositories/discovery-repository.js';
import baseRepository from '../repositories/base-repository.js';
import beaconRepository from '../repositories/beacon-repository.js';
import stationRepository from '../repositories/station-repository.js';
import type { WorldQueryRange, WorldQueryResult } from '../types.js';

export class WorldQueryService {
  async queryByRange(range: WorldQueryRange): Promise<WorldQueryResult> {
    const [discoveries, bases, beacons, stations] = await Promise.all([
      discoveryRepository.findByRange(
        range.minGalaxyX,
        range.maxGalaxyX,
        range.minGalaxyY,
        range.maxGalaxyY,
        range.minGalaxyZ,
        range.maxGalaxyZ
      ),
      baseRepository.findByRange(
        range.minGalaxyX,
        range.maxGalaxyX,
        range.minGalaxyY,
        range.maxGalaxyY,
        range.minGalaxyZ,
        range.maxGalaxyZ
      ),
      beaconRepository.findByRange(
        range.minGalaxyX,
        range.maxGalaxyX,
        range.minGalaxyY,
        range.maxGalaxyY,
        range.minGalaxyZ,
        range.maxGalaxyZ
      ),
      stationRepository.findByRange(
        range.minGalaxyX,
        range.maxGalaxyX,
        range.minGalaxyY,
        range.maxGalaxyY,
        range.minGalaxyZ,
        range.maxGalaxyZ
      )
    ]);

    return {
      discoveries,
      bases,
      beacons,
      stations
    };
  }

  async queryByStarSystem(
    galaxyX: number,
    galaxyY: number,
    galaxyZ: number,
    starIndex: number
  ): Promise<WorldQueryResult> {
    const [discoveries, beacons, stations] = await Promise.all([
      discoveryRepository.findByStarSystem(galaxyX, galaxyY, galaxyZ, starIndex),
      beaconRepository.findByStarSystem(galaxyX, galaxyY, galaxyZ, starIndex),
      stationRepository.findByStarSystem(galaxyX, galaxyY, galaxyZ, starIndex)
    ]);

    return {
      discoveries,
      bases: [],
      beacons,
      stations
    };
  }

  async queryByPlanet(
    galaxyX: number,
    galaxyY: number,
    galaxyZ: number,
    starIndex: number,
    planetIndex: number
  ): Promise<WorldQueryResult> {
    const bases = await baseRepository.findByPlanet(
      galaxyX,
      galaxyY,
      galaxyZ,
      starIndex,
      planetIndex
    );

    const discovery = await discoveryRepository.findByCoordinate(
      galaxyX,
      galaxyY,
      galaxyZ,
      starIndex,
      planetIndex
    );

    const discoveries = discovery ? [discovery] : [];

    return {
      discoveries,
      bases,
      beacons: [],
      stations: []
    };
  }
}

export default new WorldQueryService();
