import pool from '../config/db.js';
import type { Discovery, CreateDiscoveryRequest } from '../types.js';

export class DiscoveryRepository {
  async findById(id: string): Promise<Discovery | null> {
    const result = await pool.query(
      'SELECT * FROM discoveries WHERE id = $1',
      [id]
    );
    return result.rows[0] || null;
  }

  async findByUserId(userId: string, limit = 100, offset = 0): Promise<Discovery[]> {
    const result = await pool.query(
      'SELECT * FROM discoveries WHERE user_id = $1 ORDER BY discovered_at DESC LIMIT $2 OFFSET $3',
      [userId, limit, offset]
    );
    return result.rows;
  }

  async findByCoordinate(
    galaxyX: number,
    galaxyY: number,
    galaxyZ: number,
    starIndex: number,
    planetIndex?: number | null
  ): Promise<Discovery | null> {
    const result = await pool.query(
      'SELECT * FROM discoveries WHERE galaxy_x = $1 AND galaxy_y = $2 AND galaxy_z = $3 AND star_index = $4 AND COALESCE(planet_index, -1) = COALESCE($5, -1)',
      [galaxyX, galaxyY, galaxyZ, starIndex, planetIndex ?? null]
    );
    return result.rows[0] || null;
  }

  async findByRange(
    minGalaxyX: number,
    maxGalaxyX: number,
    minGalaxyY: number,
    maxGalaxyY: number,
    minGalaxyZ: number,
    maxGalaxyZ: number
  ): Promise<Discovery[]> {
    const result = await pool.query(
      `SELECT * FROM discoveries 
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
  ): Promise<Discovery[]> {
    const result = await pool.query(
      'SELECT * FROM discoveries WHERE galaxy_x = $1 AND galaxy_y = $2 AND galaxy_z = $3 AND star_index = $4 ORDER BY discovered_at DESC',
      [galaxyX, galaxyY, galaxyZ, starIndex]
    );
    return result.rows;
  }

  async create(userId: string, req: CreateDiscoveryRequest): Promise<Discovery> {
    const result = await pool.query(
      `INSERT INTO discoveries 
        (user_id, galaxy_x, galaxy_y, galaxy_z, star_index, planet_index, name) 
       VALUES ($1, $2, $3, $4, $5, $6, $7) 
       ON CONFLICT (user_id, galaxy_x, galaxy_y, galaxy_z, star_index, COALESCE(planet_index, -1)) 
       DO UPDATE SET name = COALESCE(EXCLUDED.name, discoveries.name)
       RETURNING *`,
      [
        userId,
        req.galaxy_x,
        req.galaxy_y,
        req.galaxy_z,
        req.star_index,
        req.planet_index ?? null,
        req.name ?? null
      ]
    );
    return result.rows[0];
  }

  async updateName(id: string, name: string): Promise<Discovery | null> {
    const result = await pool.query(
      'UPDATE discoveries SET name = $1 WHERE id = $2 RETURNING *',
      [name, id]
    );
    return result.rows[0] || null;
  }

  async delete(id: string): Promise<boolean> {
    const result = await pool.query(
      'DELETE FROM discoveries WHERE id = $1',
      [id]
    );
    return (result.rowCount ?? 0) > 0;
  }
}

export default new DiscoveryRepository();
