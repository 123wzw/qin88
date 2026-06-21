import pool from '../config/db.js';
export class UserRepository {
    async findById(id) {
        const result = await pool.query('SELECT id, username, created_at FROM users WHERE id = $1', [id]);
        return result.rows[0] || null;
    }
    async findByUsername(username) {
        const result = await pool.query('SELECT * FROM users WHERE username = $1', [username]);
        return result.rows[0] || null;
    }
    async findPublicByUsername(username) {
        const result = await pool.query('SELECT id, username, created_at FROM users WHERE username = $1', [username]);
        return result.rows[0] || null;
    }
    async create(username, passwordHash) {
        const result = await pool.query('INSERT INTO users (username, password_hash) VALUES ($1, $2) RETURNING id, username, created_at', [username, passwordHash]);
        return result.rows[0];
    }
    async delete(id) {
        const result = await pool.query('DELETE FROM users WHERE id = $1', [id]);
        return (result.rowCount ?? 0) > 0;
    }
}
export default new UserRepository();
//# sourceMappingURL=user-repository.js.map