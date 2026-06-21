import discoveryRepository from '../repositories/discovery-repository.js';
import type { Discovery, CreateDiscoveryRequest, WorldQueryRange } from '../types.js';

export class DiscoveryService {
  async recordDiscovery(userId: string, req: CreateDiscoveryRequest): Promise<Discovery> {
    return discoveryRepository.create(userId, req);
  }

  async getUserDiscoveries(userId: string, page = 1, pageSize = 50): Promise<Discovery[]> {
    const offset = (page - 1) * pageSize;
    return discoveryRepository.findByUserId(userId, pageSize, offset);
  }

  async getDiscoveryById(id: string): Promise<Discovery | null> {
    return discoveryRepository.findById(id);
  }

  async getDiscoveriesInRange(range: WorldQueryRange): Promise<Discovery[]> {
    return discoveryRepository.findByRange(
      range.minGalaxyX,
      range.maxGalaxyX,
      range.minGalaxyY,
      range.maxGalaxyY,
      range.minGalaxyZ,
      range.maxGalaxyZ
    );
  }

  async getDiscoveriesInStarSystem(
    galaxyX: number,
    galaxyY: number,
    galaxyZ: number,
    starIndex: number
  ): Promise<Discovery[]> {
    return discoveryRepository.findByStarSystem(galaxyX, galaxyY, galaxyZ, starIndex);
  }

  async getDiscoveryByCoordinate(
    galaxyX: number,
    galaxyY: number,
    galaxyZ: number,
    starIndex: number,
    planetIndex?: number | null
  ): Promise<Discovery | null> {
    return discoveryRepository.findByCoordinate(galaxyX, galaxyY, galaxyZ, starIndex, planetIndex);
  }

  async updateDiscoveryName(id: string, userId: string, name: string): Promise<Discovery | null> {
    const discovery = await discoveryRepository.findById(id);
    if (!discovery) {
      throw new Error('Discovery not found');
    }
    if (discovery.user_id !== userId) {
      throw new Error('Unauthorized: this discovery belongs to another user');
    }
    return discoveryRepository.updateName(id, name);
  }

  async deleteDiscovery(id: string, userId: string): Promise<boolean> {
    const discovery = await discoveryRepository.findById(id);
    if (!discovery) {
      throw new Error('Discovery not found');
    }
    if (discovery.user_id !== userId) {
      throw new Error('Unauthorized: this discovery belongs to another user');
    }
    return discoveryRepository.delete(id);
  }
}

export default new DiscoveryService();
