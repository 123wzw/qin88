import ecosystemRepository from '../repositories/ecosystem-repository.js';
import biosampleRepository from '../repositories/biosample-repository.js';
export class EcosystemService {
    async getOrInitializeEcosystem(planetCoords, defaultEcosystem) {
        const existing = await ecosystemRepository.getEcosystem(planetCoords.galaxy_x, planetCoords.galaxy_y, planetCoords.galaxy_z, planetCoords.star_index, planetCoords.planet_index);
        if (existing) {
            return existing;
        }
        return ecosystemRepository.upsertEcosystem(planetCoords.galaxy_x, planetCoords.galaxy_y, planetCoords.galaxy_z, planetCoords.star_index, planetCoords.planet_index, defaultEcosystem);
    }
    async applyPlayerHunting(planetCoords, speciesId, amount, userId) {
        const ecosystem = await ecosystemRepository.getEcosystem(planetCoords.galaxy_x, planetCoords.galaxy_y, planetCoords.galaxy_z, planetCoords.star_index, planetCoords.planet_index);
        if (!ecosystem) {
            throw new Error('Ecosystem not found for this planet');
        }
        const populations = { ...ecosystem.populations };
        const currentPopulation = populations[speciesId] ?? 0;
        populations[speciesId] = Math.max(0, currentPopulation - amount);
        const severity = amount > currentPopulation * 0.5 ? 'high'
            : amount > currentPopulation * 0.2 ? 'medium'
                : 'low';
        await ecosystemRepository.logEvent(userId, planetCoords.galaxy_x, planetCoords.galaxy_y, planetCoords.galaxy_z, planetCoords.star_index, planetCoords.planet_index, 'hunt', speciesId, `Player hunted ${amount} individuals of species ${speciesId}`, severity);
        const updated = await ecosystemRepository.updateEcosystemPopulations(planetCoords.galaxy_x, planetCoords.galaxy_y, planetCoords.galaxy_z, planetCoords.star_index, planetCoords.planet_index, populations);
        if (!updated) {
            throw new Error('Failed to update ecosystem populations');
        }
        return updated;
    }
    async applySpeciesIntroduction(planetCoords, species, userId) {
        const ecosystem = await ecosystemRepository.getEcosystem(planetCoords.galaxy_x, planetCoords.galaxy_y, planetCoords.galaxy_z, planetCoords.star_index, planetCoords.planet_index);
        if (!ecosystem) {
            throw new Error('Ecosystem not found for this planet');
        }
        const speciesId = species.id ?? species.name;
        const updatedSpecies = { ...ecosystem.species };
        updatedSpecies[speciesId] = species;
        const populations = { ...ecosystem.populations };
        if (populations[speciesId] === undefined) {
            populations[speciesId] = species.initialPopulation ?? 10;
        }
        const upsertData = {
            species: updatedSpecies,
            populations,
            carrying_capacity: ecosystem.carrying_capacity,
            environment_params: ecosystem.environment_params,
            introduced_species: [...(ecosystem.introduced_species ?? [])],
            is_balanced: ecosystem.is_balanced,
            history: ecosystem.history,
            events: ecosystem.events
        };
        await ecosystemRepository.addIntroducedSpecies(planetCoords.galaxy_x, planetCoords.galaxy_y, planetCoords.galaxy_z, planetCoords.star_index, planetCoords.planet_index, speciesId);
        await ecosystemRepository.logEvent(userId, planetCoords.galaxy_x, planetCoords.galaxy_y, planetCoords.galaxy_z, planetCoords.star_index, planetCoords.planet_index, 'introduce', speciesId, `Player introduced species ${speciesId} to the ecosystem`, 'medium');
        return ecosystemRepository.upsertEcosystem(planetCoords.galaxy_x, planetCoords.galaxy_y, planetCoords.galaxy_z, planetCoords.star_index, planetCoords.planet_index, upsertData);
    }
    async analyzeBiosample(sampleId) {
        const sample = await biosampleRepository.getBiosample(sampleId);
        if (!sample) {
            throw new Error('Biosample not found');
        }
        let newStatus = sample.analysis_status;
        let newProgress = sample.analysis_progress;
        let newAnalysis = { ...sample.analysis };
        if (sample.analysis_status === 'pending') {
            newStatus = 'analyzing';
            newProgress = 0;
        }
        else if (sample.analysis_status === 'analyzing') {
            const increment = 20 + Math.random() * 30;
            newProgress = Math.min(100, sample.analysis_progress + increment);
            if (newProgress >= 100) {
                newStatus = 'complete';
                newAnalysis = {
                    ...newAnalysis,
                    completed_at: new Date().toISOString(),
                    genetic_markers: this.generateMockGeneticMarkers(),
                    toxicity_rating: Math.random(),
                    nutritional_value: Math.random(),
                    adaptations: this.generateMockAdaptations()
                };
            }
        }
        else if (sample.analysis_status === 'complete' || sample.analysis_status === 'failed') {
            return sample;
        }
        const updated = await biosampleRepository.updateBiosampleAnalysis(sampleId, newStatus, newProgress, newAnalysis);
        if (!updated) {
            throw new Error('Failed to update biosample analysis');
        }
        return updated;
    }
    generateMockGeneticMarkers() {
        const markers = ['MARKER_A', 'MARKER_B', 'MARKER_C', 'MARKER_D', 'MARKER_E'];
        const count = Math.floor(Math.random() * 3) + 1;
        const shuffled = markers.sort(() => 0.5 - Math.random());
        return shuffled.slice(0, count);
    }
    generateMockAdaptations() {
        const adaptations = [
            'extreme_temperature_resistance',
            'radiation_tolerance',
            'low_oxygen_efficiency',
            'camouflage',
            'bioluminescence',
            'venomous_defense',
            'regenerative_capabilities',
            'enhanced_senses'
        ];
        const count = Math.floor(Math.random() * 3) + 1;
        const shuffled = adaptations.sort(() => 0.5 - Math.random());
        return shuffled.slice(0, count);
    }
    async syncEcosystemToDatabase(planetCoords, ecosystem) {
        return ecosystemRepository.upsertEcosystem(planetCoords.galaxy_x, planetCoords.galaxy_y, planetCoords.galaxy_z, planetCoords.star_index, planetCoords.planet_index, ecosystem);
    }
    async getEcosystem(planetCoords) {
        return ecosystemRepository.getEcosystem(planetCoords.galaxy_x, planetCoords.galaxy_y, planetCoords.galaxy_z, planetCoords.star_index, planetCoords.planet_index);
    }
    async getPlanetEvents(planetCoords, page = 1, pageSize = 50) {
        const offset = (page - 1) * pageSize;
        return ecosystemRepository.getPlanetEvents(planetCoords.galaxy_x, planetCoords.galaxy_y, planetCoords.galaxy_z, planetCoords.star_index, planetCoords.planet_index, pageSize, offset);
    }
    async createBiosample(userId, req) {
        return biosampleRepository.createBiosample(userId, req);
    }
    async getBiosample(id) {
        return biosampleRepository.getBiosample(id);
    }
    async getUserBiosamples(userId, page = 1, pageSize = 50) {
        const offset = (page - 1) * pageSize;
        return biosampleRepository.getUserBiosamples(userId, pageSize, offset);
    }
}
export default new EcosystemService();
//# sourceMappingURL=ecosystem-service.js.map