import pool from '../config/db.js';
export class BiosampleRepository {
    async createBiosample(userId, req) {
        const result = await pool.query(`INSERT INTO biosamples
        (user_id, galaxy_x, galaxy_y, galaxy_z, star_index, planet_index,
         species_id, position_x, position_y)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING *`, [
            userId,
            req.galaxy_x,
            req.galaxy_y,
            req.galaxy_z,
            req.star_index,
            req.planet_index,
            req.species_id,
            req.position_x,
            req.position_y
        ]);
        return result.rows[0];
    }
    async getBiosample(id) {
        const result = await pool.query('SELECT * FROM biosamples WHERE id = $1', [id]);
        return result.rows[0] || null;
    }
    async getUserBiosamples(userId, limit = 100, offset = 0) {
        const result = await pool.query('SELECT * FROM biosamples WHERE user_id = $1 ORDER BY collected_at DESC LIMIT $2 OFFSET $3', [userId, limit, offset]);
        return result.rows;
    }
    async updateBiosampleAnalysis(id, status, progress, analysis) {
        const setClauses = [];
        const params = [];
        let paramIndex = 1;
        if (status !== undefined) {
            setClauses.push(`analysis_status = $${paramIndex}`);
            params.push(status);
            paramIndex++;
        }
        if (progress !== undefined) {
            setClauses.push(`analysis_progress = $${paramIndex}`);
            params.push(progress);
            paramIndex++;
        }
        if (analysis !== undefined) {
            setClauses.push(`analysis = $${paramIndex}`);
            params.push(JSON.stringify(analysis));
            paramIndex++;
        }
        if (status === 'complete' || status === 'failed') {
            setClauses.push(`analyzed_at = NOW()`);
        }
        if (setClauses.length === 0) {
            return this.getBiosample(id);
        }
        params.push(id);
        const result = await pool.query(`UPDATE biosamples SET ${setClauses.join(', ')} WHERE id = $${paramIndex} RETURNING *`, params);
        return result.rows[0] || null;
    }
}
export default new BiosampleRepository();
//# sourceMappingURL=biosample-repository.js.map