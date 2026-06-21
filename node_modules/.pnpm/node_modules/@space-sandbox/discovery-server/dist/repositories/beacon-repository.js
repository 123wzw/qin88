import pool from '../config/db.js';
export class BeaconRepository {
    async findById(id) {
        const result = await pool.query('SELECT * FROM beacons WHERE id = $1', [id]);
        return result.rows[0] || null;
    }
    async findByUserId(userId, limit = 100, offset = 0) {
        const result = await pool.query('SELECT * FROM beacons WHERE user_id = $1 ORDER BY created_at DESC LIMIT $2 OFFSET $3', [userId, limit, offset]);
        return result.rows;
    }
    async findByRange(minGalaxyX, maxGalaxyX, minGalaxyY, maxGalaxyY, minGalaxyZ, maxGalaxyZ) {
        const result = await pool.query(`SELECT * FROM beacons 
       WHERE galaxy_x BETWEEN $1 AND $2 
         AND galaxy_y BETWEEN $3 AND $4 
         AND galaxy_z BETWEEN $5 AND $6`, [minGalaxyX, maxGalaxyX, minGalaxyY, maxGalaxyY, minGalaxyZ, maxGalaxyZ]);
        return result.rows;
    }
    async findByStarSystem(galaxyX, galaxyY, galaxyZ, starIndex) {
        const result = await pool.query('SELECT * FROM beacons WHERE galaxy_x = $1 AND galaxy_y = $2 AND galaxy_z = $3 AND star_index = $4 ORDER BY created_at DESC', [galaxyX, galaxyY, galaxyZ, starIndex]);
        return result.rows;
    }
    async create(userId, req) {
        const result = await pool.query(`INSERT INTO beacons 
        (user_id, message, galaxy_x, galaxy_y, galaxy_z, star_index, planet_index, 
         position_x, position_y, position_z) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) 
       RETURNING *`, [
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
        ]);
        return result.rows[0];
    }
    async updateMessage(id, message) {
        const result = await pool.query('UPDATE beacons SET message = $1 WHERE id = $2 RETURNING *', [message, id]);
        return result.rows[0] || null;
    }
    async delete(id) {
        const result = await pool.query('DELETE FROM beacons WHERE id = $1', [id]);
        return (result.rowCount ?? 0) > 0;
    }
}
export default new BeaconRepository();
//# sourceMappingURL=beacon-repository.js.map