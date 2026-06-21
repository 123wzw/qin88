import pool from '../config/db.js';
import type { Base, CreateBaseRequest } from '../types.js';

export class BaseRepository {
  async findById(id: string): Promise<Base | null> {
    const result = await pool.query(
      'SELECT * FROM bases WHERE id = $1',
      [id]
    );
    return result.rows[0] || null;
  }

  async findByUserId(userId: string, limit = 100, offset = 0): Promise<Base[]> {
    const result = await pool.query(
      'SELECT * FROM bases WHERE user_id = $1 ORDER BY created_at DESC LIMIT $2 OFFSET $3',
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
  ): Promise<Base[]> {
    const result = await pool.query(
      `SELECT * FROM bases 
       WHERE galaxy_x BETWEEN $1 AND $2 
         AND galaxy_y BETWEEN $3 AND $4 
         AND galaxy_z BETWEEN $5 AND $6`,
      [minGalaxyX, maxGalaxyX, minGalaxyY, maxGalaxyY, minGalaxyZ, maxGalaxyZ]
    );
    return result.rows;
  }

  async findByPlanet(
    galaxyX: number,
    galaxyY: number,
    galaxyZ: number,
    starIndex: number,
    planetIndex: number
  ): Promise<Base[]> {
    const result = await pool.query(
      'SELECT * FROM bases WHERE galaxy_x = $1 AND galaxy_y = $2 AND galaxy_z = $3 AND star_index = $4 AND planet_index = $5 ORDER BY created_at DESC',
      [galaxyX, galaxyY, galaxyZ, starIndex, planetIndex]
    );
    return result.rows;
  }

  async create(userId: string, req: CreateBaseRequest): Promise<Base> {
    const result = await pool.query(
      `INSERT INTO bases 
        (user_id, name, galaxy_x, galaxy_y, galaxy_z, star_index, planet_index, 
         position_x, position_y, position_z, modules) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11) 
       RETURNING *`,
      [
        userId,
        req.name,
        req.galaxy_x,
        req.galaxy_y,
        req.galaxy_z,
        req.star_index,
        req.planet_index,
        req.position.x,
        req.position.y,
        req.position.z,
        JSON.stringify(req.modules ?? {})
      ]
    );
    return result.rows[0];
  }

  async updateName(id: string, name: string): Promise<Base | null> {
    const result = await pool.query(
      'UPDATE bases SET name = $1 WHERE id = $2 RETURNING *',
      [name, id]
    );
    return result.rows[0] || null;
  }

  async updateModules(id: string, modules: Record<string, unknown>): Promise<Base | null> {
    const result = await pool.query(
      'UPDATE bases SET modules = $1 WHERE id = $2 RETURNING *',
      [JSON.stringify(modules), id]
    );
    return result.rows[0] || null;
  }

  async delete(id: string): Promise<boolean> {
    const result = await pool.query(
      'DELETE FROM bases WHERE id = $1',
      [id]
    );
    return (result.rowCount ?? 0) > 0;
  }
}

export default new BaseRepository();
