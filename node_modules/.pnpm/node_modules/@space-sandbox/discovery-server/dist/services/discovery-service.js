import discoveryRepository from '../repositories/discovery-repository.js';
export class DiscoveryService {
    async recordDiscovery(userId, req) {
        return discoveryRepository.create(userId, req);
    }
    async getUserDiscoveries(userId, page = 1, pageSize = 50) {
        const offset = (page - 1) * pageSize;
        return discoveryRepository.findByUserId(userId, pageSize, offset);
    }
    async getDiscoveryById(id) {
        return discoveryRepository.findById(id);
    }
    async getDiscoveriesInRange(range) {
        return discoveryRepository.findByRange(range.minGalaxyX, range.maxGalaxyX, range.minGalaxyY, range.maxGalaxyY, range.minGalaxyZ, range.maxGalaxyZ);
    }
    async getDiscoveriesInStarSystem(galaxyX, galaxyY, galaxyZ, starIndex) {
        return discoveryRepository.findByStarSystem(galaxyX, galaxyY, galaxyZ, starIndex);
    }
    async getDiscoveryByCoordinate(galaxyX, galaxyY, galaxyZ, starIndex, planetIndex) {
        return discoveryRepository.findByCoordinate(galaxyX, galaxyY, galaxyZ, starIndex, planetIndex);
    }
    async updateDiscoveryName(id, userId, name) {
        const discovery = await discoveryRepository.findById(id);
        if (!discovery) {
            throw new Error('Discovery not found');
        }
        if (discovery.user_id !== userId) {
            throw new Error('Unauthorized: this discovery belongs to another user');
        }
        return discoveryRepository.updateName(id, name);
    }
    async deleteDiscovery(id, userId) {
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
//# sourceMappingURL=discovery-service.js.map