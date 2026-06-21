import pool from '../config/db.js';
import type { Beacon, CreateBeaconRequest } from '../types.js';

export class BeaconRepository {
  async findById(id: string): Promise<Beacon | null> {
    const result = await pool.query(
      'SELECT * FROM beacons WHERE id = $1',
      [id]
    );
    return result.rows[0] || null;
  }

  async findByUserId(userId: string, limit = 100, offset = 0): Promise<Beacon[]> {
    const result = await pool.query(
      'SELECT * FROM beacons WHERE user_id = $1 ORDER BY created_at DESC LIMIT $2 OFFSET $3',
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
  ): Promise<Beacon[]> {
    const result = await pool.query(
      `SELECT * FROM beacons 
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
  ): Promise<Beacon[]> {
    const result = await pool.query(
      'SELECT * FROM beacons WHERE galaxy_x = $1 AND galaxy_y = $2 AND galaxy_z = $3 AND star_index = $4 ORDER BY created_at DESC',
      [galaxyX, galaxyY, galaxyZ, starIndex]
    );
    return result.rows;
  }

  async create(userId: string, req: CreateBeaconRequest): Promise<Beacon> {
    const result = await pool.query(
      `INSERT INTO beacons 
        (user_id, message, galaxy_x, galaxy_y, galaxy_z, star_index, planet_index, 
         position_x, position_y, position_z) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) 
       RETURNING *`,
      [
        userId,
        req.message,
        req.galaxy_x,
        req.galaxy_y,
        req.galaxy_z,
        req.star_index,
        req.planet_index ?? null,
        req.position.x,
        req.position.y,
        req.position.z
      ]
    );
    return result.rows[0];
  }

  async updateMessage(id: string, message: string): Promise<Beacon | null> {
    const result = await pool.query(
      'UPDATE beacons SET message = $1 WHERE id = $2 RETURNING *',
      [message, id]
    );
    return result.rows[0] || null;
  }

  async delete(id: string): Promise<boolean> {
    const result = await pool.query(
      'DELETE FROM beacons WHERE id = $1',
      [id]
    );
    return (result.rowCount ?? 0) > 0;
  }
}

export default new BeaconRepository();
