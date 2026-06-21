import ecosystemRepository from '../repositories/ecosystem-repository.js';
import biosampleRepository from '../repositories/biosample-repository.js';
import type {
  PlanetEcosystem,
  PlanetCoords,
  UpsertEcosystemRequest,
  BiosampleRecord,
  CreateBiosampleRequest,
  AnalysisStatus,
  EcosystemEventLog,
  EventSeverity
} from '../types.js';

export class EcosystemService {
  async getOrInitializeEcosystem(
    planetCoords: PlanetCoords,
    defaultEcosystem: UpsertEcosystemRequest
  ): Promise<PlanetEcosystem> {
    const existing = await ecosystemRepository.getEcosystem(
      planetCoords.galaxy_x,
      planetCoords.galaxy_y,
      planetCoords.galaxy_z,
      planetCoords.star_index,
      planetCoords.planet_index
    );
    if (existing) {
      return existing;
    }
    return ecosystemRepository.upsertEcosystem(
      planetCoords.galaxy_x,
      planetCoords.galaxy_y,
      planetCoords.galaxy_z,
      planetCoords.star_index,
      planetCoords.planet_index,
      defaultEcosystem
    );
  }

  async applyPlayerHunting(
    planetCoords: PlanetCoords,
    speciesId: string,
    amount: number,
    userId: string
  ): Promise<PlanetEcosystem> {
    const ecosystem = await ecosystemRepository.getEcosystem(
      planetCoords.galaxy_x,
      planetCoords.galaxy_y,
      planetCoords.galaxy_z,
      planetCoords.star_index,
      planetCoords.planet_index
    );
    if (!ecosystem) {
      throw new Error('Ecosystem not found for this planet');
    }

    const populations = { ...(ecosystem.populations as Record<string, number>) };
    const currentPopulation = populations[speciesId] ?? 0;
    populations[speciesId] = Math.max(0, currentPopulation - amount);

    const severity: EventSeverity = amount > currentPopulation * 0.5 ? 'high'
      : amount > currentPopulation * 0.2 ? 'medium'
      : 'low';

    await ecosystemRepository.logEvent(
      userId,
      planetCoords.galaxy_x,
      planetCoords.galaxy_y,
      planetCoords.galaxy_z,
      planetCoords.star_index,
      planetCoords.planet_index,
      'hunt',
      speciesId,
      `Player hunted ${amount} individuals of species ${speciesId}`,
      severity
    );

    const updated = await ecosystemRepository.updateEcosystemPopulations(
      planetCoords.galaxy_x,
      planetCoords.galaxy_y,
      planetCoords.galaxy_z,
      planetCoords.star_index,
      planetCoords.planet_index,
      populations
    );
    if (!updated) {
      throw new Error('Failed to update ecosystem populations');
    }
    return updated;
  }

  async applySpeciesIntroduction(
    planetCoords: PlanetCoords,
    species: Record<string, unknown>,
    userId: string
  ): Promise<PlanetEcosystem> {
    const ecosystem = await ecosystemRepository.getEcosystem(
      planetCoords.galaxy_x,
      planetCoords.galaxy_y,
      planetCoords.galaxy_z,
      planetCoords.star_index,
      planetCoords.planet_index
    );
    if (!ecosystem) {
      throw new Error('Ecosystem not found for this planet');
    }

    const speciesId = (species.id as string) ?? (species.name as string);
    const updatedSpecies = { ...(ecosystem.species as Record<string, unknown>) };
    updatedSpecies[speciesId] = species;

    const populations = { ...(ecosystem.populations as Record<string, number>) };
    if (populations[speciesId] === undefined) {
      populations[speciesId] = (species.initialPopulation as number) ?? 10;
    }

    const upsertData: UpsertEcosystemRequest = {
      species: updatedSpecies,
      populations,
      carrying_capacity: ecosystem.carrying_capacity as Record<string, unknown>,
      environment_params: ecosystem.environment_params as Record<string, unknown>,
      introduced_species: [...(ecosystem.introduced_species ?? [])],
      is_balanced: ecosystem.is_balanced,
      history: ecosystem.history as Record<string, unknown>,
      events: ecosystem.events as Record<string, unknown>
    };

    await ecosystemRepository.addIntroducedSpecies(
      planetCoords.galaxy_x,
      planetCoords.galaxy_y,
      planetCoords.galaxy_z,
      planetCoords.star_index,
      planetCoords.planet_index,
      speciesId
    );

    await ecosystemRepository.logEvent(
      userId,
      planetCoords.galaxy_x,
      planetCoords.galaxy_y,
      planetCoords.galaxy_z,
      planetCoords.star_index,
      planetCoords.planet_index,
      'introduce',
      speciesId,
      `Player introduced species ${speciesId} to the ecosystem`,
      'medium'
    );

    return ecosystemRepository.upsertEcosystem(
      planetCoords.galaxy_x,
      planetCoords.galaxy_y,
      planetCoords.galaxy_z,
      planetCoords.star_index,
      planetCoords.planet_index,
      upsertData
    );
  }

  async analyzeBiosample(sampleId: string): Promise<BiosampleRecord> {
    const sample = await biosampleRepository.getBiosample(sampleId);
    if (!sample) {
      throw new Error('Biosample not found');
    }

    let newStatus: AnalysisStatus = sample.analysis_status;
    let newProgress = sample.analysis_progress;
    let newAnalysis = { ...(sample.analysis as Record<string, unknown>) };

    if (sample.analysis_status === 'pending') {
      newStatus = 'analyzing';
      newProgress = 0;
    } else if (sample.analysis_status === 'analyzing') {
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
    } else if (sample.analysis_status === 'complete' || sample.analysis_status === 'failed') {
      return sample;
    }

    const updated = await biosampleRepository.updateBiosampleAnalysis(
      sampleId,
      newStatus,
      newProgress,
      newAnalysis
    );
    if (!updated) {
      throw new Error('Failed to update biosample analysis');
    }
    return updated;
  }

  private generateMockGeneticMarkers(): string[] {
    const markers = ['MARKER_A', 'MARKER_B', 'MARKER_C', 'MARKER_D', 'MARKER_E'];
    const count = Math.floor(Math.random() * 3) + 1;
    const shuffled = markers.sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  }

  private generateMockAdaptations(): string[] {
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

  async syncEcosystemToDatabase(
    planetCoords: PlanetCoords,
    ecosystem: UpsertEcosystemRequest
  ): Promise<PlanetEcosystem> {
    return ecosystemRepository.upsertEcosystem(
      planetCoords.galaxy_x,
      planetCoords.galaxy_y,
      planetCoords.galaxy_z,
      planetCoords.star_index,
      planetCoords.planet_index,
      ecosystem
    );
  }

  async getEcosystem(planetCoords: PlanetCoords): Promise<PlanetEcosystem | null> {
    return ecosystemRepository.getEcosystem(
      planetCoords.galaxy_x,
      planetCoords.galaxy_y,
      planetCoords.galaxy_z,
      planetCoords.star_index,
      planetCoords.planet_index
    );
  }

  async getPlanetEvents(
    planetCoords: PlanetCoords,
    page = 1,
    pageSize = 50
  ): Promise<EcosystemEventLog[]> {
    const offset = (page - 1) * pageSize;
    return ecosystemRepository.getPlanetEvents(
      planetCoords.galaxy_x,
      planetCoords.galaxy_y,
      planetCoords.galaxy_z,
      planetCoords.star_index,
      planetCoords.planet_index,
      pageSize,
      offset
    );
  }

  async createBiosample(userId: string, req: CreateBiosampleRequest): Promise<BiosampleRecord> {
    return biosampleRepository.createBiosample(userId, req);
  }

  async getBiosample(id: string): Promise<BiosampleRecord | null> {
    return biosampleRepository.getBiosample(id);
  }

  async getUserBiosamples(userId: string, page = 1, pageSize = 50): Promise<BiosampleRecord[]> {
    const offset = (page - 1) * pageSize;
    return biosampleRepository.getUserBiosamples(userId, pageSize, offset);
  }
}

export default new EcosystemService();
