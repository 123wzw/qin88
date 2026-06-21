import pool from '../config/db.js';
import type { PlanetEcosystem, UpsertEcosystemRequest, EcosystemEventLog, EcosystemEventType, EventSeverity } from '../types.js';

export class EcosystemRepository {
  async getEcosystem(
    galaxyX: number,
    galaxyY: number,
    galaxyZ: number,
    starIndex: number,
    planetIndex: number
  ): Promise<PlanetEcosystem | null> {
    const result = await pool.query(
      'SELECT * FROM planet_ecosystems WHERE galaxy_x = $1 AND galaxy_y = $2 AND galaxy_z = $3 AND star_index = $4 AND planet_index = $5',
      [galaxyX, galaxyY, galaxyZ, starIndex, planetIndex]
    );
    return result.rows[0] || null;
  }

  async upsertEcosystem(
    galaxyX: number,
    galaxyY: number,
    galaxyZ: number,
    starIndex: number,
    planetIndex: number,
    ecosystem: UpsertEcosystemRequest
  ): Promise<PlanetEcosystem> {
    const result = await pool.query(
      `INSERT INTO planet_ecosystems
        (galaxy_x, galaxy_y, galaxy_z, star_index, planet_index,
         species, populations, history, carrying_capacity,
         environment_params, introduced_species, is_balanced, events,
         last_update_time, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, NOW(), NOW())
       ON CONFLICT (galaxy_x, galaxy_y, galaxy_z, star_index, planet_index)
       DO UPDATE SET
         species = EXCLUDED.species,
         populations = EXCLUDED.populations,
         history = EXCLUDED.history,
         carrying_capacity = EXCLUDED.carrying_capacity,
         environment_params = EXCLUDED.environment_params,
         introduced_species = EXCLUDED.introduced_species,
         is_balanced = EXCLUDED.is_balanced,
         events = EXCLUDED.events,
         last_update_time = NOW(),
         updated_at = NOW()
       RETURNING *`,
      [
        galaxyX,
        galaxyY,
        galaxyZ,
        starIndex,
        planetIndex,
        JSON.stringify(ecosystem.species),
        JSON.stringify(ecosystem.populations),
        JSON.stringify(ecosystem.history ?? {}),
        JSON.stringify(ecosystem.carrying_capacity),
        JSON.stringify(ecosystem.environment_params),
        ecosystem.introduced_species ?? [],
        ecosystem.is_balanced,
        JSON.stringify(ecosystem.events ?? {})
      ]
    );
    return result.rows[0];
  }

  async updateEcosystemPopulations(
    galaxyX: number,
    galaxyY: number,
    galaxyZ: number,
    starIndex: number,
    planetIndex: number,
    populations: Record<string, unknown>,
    events?: Record<string, unknown>
  ): Promise<PlanetEcosystem | null> {
    const result = await pool.query(
      `UPDATE planet_ecosystems
       SET populations = $1,
           events = COALESCE($2, events),
           last_update_time = NOW(),
           updated_at = NOW()
       WHERE galaxy_x = $3 AND galaxy_y = $4 AND galaxy_z = $5 AND star_index = $6 AND planet_index = $7
       RETURNING *`,
      [
        JSON.stringify(populations),
        events ? JSON.stringify(events) : null,
        galaxyX,
        galaxyY,
        galaxyZ,
        starIndex,
        planetIndex
      ]
    );
    return result.rows[0] || null;
  }

  async addIntroducedSpecies(
    galaxyX: number,
    galaxyY: number,
    galaxyZ: number,
    starIndex: number,
    planetIndex: number,
    speciesId: string
  ): Promise<PlanetEcosystem | null> {
    const result = await pool.query(
      `UPDATE planet_ecosystems
       SET introduced_species = CASE
           WHEN $1 = ANY(introduced_species) THEN introduced_species
           ELSE array_append(introduced_species, $1)
         END,
           last_update_time = NOW(),
           updated_at = NOW()
       WHERE galaxy_x = $2 AND galaxy_y = $3 AND galaxy_z = $4 AND star_index = $5 AND planet_index = $6
       RETURNING *`,
      [speciesId, galaxyX, galaxyY, galaxyZ, starIndex, planetIndex]
    );
    return result.rows[0] || null;
  }

  async logEvent(
    userId: string,
    galaxyX: number,
    galaxyY: number,
    galaxyZ: number,
    starIndex: number,
    planetIndex: number,
    eventType: EcosystemEventType,
    speciesId: string | null,
    description: string,
    severity: EventSeverity
  ): Promise<EcosystemEventLog> {
    const result = await pool.query(
      `INSERT INTO ecosystem_events
        (user_id, galaxy_x, galaxy_y, galaxy_z, star_index, planet_index,
         event_type, species_id, description, severity)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       RETURNING *`,
      [
        userId,
        galaxyX,
        galaxyY,
        galaxyZ,
        starIndex,
        planetIndex,
        eventType,
        speciesId,
        description,
        severity
      ]
    );
    return result.rows[0];
  }

  async getPlanetEvents(
    galaxyX: number,
    galaxyY: number,
    galaxyZ: number,
    starIndex: number,
    planetIndex: number,
    limit = 100,
    offset = 0
  ): Promise<EcosystemEventLog[]> {
    const result = await pool.query(
      `SELECT * FROM ecosystem_events
       WHERE galaxy_x = $1 AND galaxy_y = $2 AND galaxy_z = $3 AND star_index = $4 AND planet_index = $5
       ORDER BY created_at DESC
       LIMIT $6 OFFSET $7`,
      [galaxyX, galaxyY, galaxyZ, starIndex, planetIndex, limit, offset]
    );
    return result.rows;
  }
}

export default new EcosystemRepository();
