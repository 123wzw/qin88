import pool from '../config/db.js';
import type { Station, CreateStationRequest } from '../types.js';

export class StationRepository {
  async findById(id: string): Promise<Station | null> {
    const result = await pool.query(
      'SELECT * FROM stations WHERE id = $1',
      [id]
    );
    return result.rows[0] || null;
  }

  async findByUserId(userId: string, limit = 100, offset = 0): Promise<Station[]> {
    const result = await pool.query(
      'SELECT * FROM stations WHERE user_id = $1 ORDER BY created_at DESC LIMIT $2 OFFSET $3',
      [userId, limit, offset]
    );
    return result.rows;
  }

  async findByRange(
    minGalaxyX: number,
    maxGalaxyX: number,
    minGalaxyY: number,
    maxGalaxyY: number,
    minGalaxyZ: number,
    maxGalaxyZ: number
  ): Promise<Station[]> {
    const result = await pool.query(
      `SELECT * FROM stations 
       WHERE galaxy_x BETWEEN $1 AND $2 
         AND galaxy_y BETWEEN $3 AND $4 
         AND galaxy_z BETWEEN $5 AND $6`,
      [minGalaxyX, maxGalaxyX, minGalaxyY, maxGalaxyY, minGalaxyZ, maxGalaxyZ]
    );
    return result.rows;
  }

  async findByStarSystem(
    galaxyX: number,
    galaxyY: number,
    galaxyZ: number,
    starIndex: number
  ): Promise<Station[]> {
    const result = await pool.query(
      'SELECT * FROM stations WHERE galaxy_x = $1 AND galaxy_y = $2 AND galaxy_z = $3 AND star_index = $4 ORDER BY created_at DESC',
      [galaxyX, galaxyY, galaxyZ, starIndex]
    );
    return result.rows;
  }

  async create(userId: string, req: CreateStationRequest): Promise<Station> {
    const result = await pool.query(
      `INSERT INTO stations 
        (user_id, name, galaxy_x, galaxy_y, galaxy_z, star_index, 
         orbit_params, modules, structural_integrity) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) 
       RETURNING *`,
      [
        userId,
        req.name,
        req.galaxy_x,
        req.galaxy_y,
        req.galaxy_z,
        req.star_index,
        JSON.stringify(req.orbit_params),
        JSON.stringify(req.modules ?? {}),
        req.structural_integrity ?? 100.0
      ]
    );
    return result.rows[0];
  }

  async updateName(id: string, name: string): Promise<Station | null> {
    const result = await pool.query(
      'UPDATE stations SET name = $1 WHERE id = $2 RETURNING *',
      [name, id]
    );
    return result.rows[0] || null;
  }

  async updateOrbitParams(id: string, orbitParams: Record<string, unknown>): Promise<Station | null> {
    const result = await pool.query(
      'UPDATE stations SET orbit_params = $1 WHERE id = $2 RETURNING *',
      [JSON.stringify(orbitParams), id]
    );
    return result.rows[0] || null;
  }

  async updateModules(id: string, modules: Record<string, unknown>): Promise<Station | null> {
    const result = await pool.query(
      'UPDATE stations SET modules = $1 WHERE id = $2 RETURNING *',
      [JSON.stringify(modules), id]
    );
    return result.rows[0] || null;
  }

  async updateStructuralIntegrity(id: string, integrity: number): Promise<Station | null> {
    const result = await pool.query(
      'UPDATE stations SET structural_integrity = $1 WHERE id = $2 RETURNING *',
      [integrity, id]
    );
    return result.rows[0] || null;
  }

  async delete(id: string): Promise<boolean> {
    const result = await pool.query(
      'DELETE FROM stations WHERE id = $1',
      [id]
    );
    return (result.rowCount ?? 0) > 0;
  }
}

export default new StationRepository();
