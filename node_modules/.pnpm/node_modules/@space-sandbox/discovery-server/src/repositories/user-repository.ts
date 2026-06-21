import pool from '../config/db.js';
import type { User, PublicUser } from '../types.js';

export class UserRepository {
  async findById(id: string): Promise<PublicUser | null> {
    const result = await pool.query(
      'SELECT id, username, created_at FROM users WHERE id = $1',
      [id]
    );
    return result.rows[0] || null;
  }

  async findByUsername(username: string): Promise<User | null> {
    const result = await pool.query(
      'SELECT * FROM users WHERE username = $1',
      [username]
    );
    return result.rows[0] || null;
  }

  async findPublicByUsername(username: string): Promise<PublicUser | null> {
    const result = await pool.query(
      'SELECT id, username, created_at FROM users WHERE username = $1',
      [username]
    );
    return result.rows[0] || null;
  }

  async create(username: string, passwordHash: string): Promise<PublicUser> {
    const result = await pool.query(
      'INSERT INTO users (username, password_hash) VALUES ($1, $2) RETURNING id, username, created_at',
      [username, passwordHash]
    );
    return result.rows[0];
  }

  async delete(id: string): Promise<boolean> {
    const result = await pool.query(
      'DELETE FROM users WHERE id = $1',
      [id]
    );
    return (result.rowCount ?? 0) > 0;
  }
}

export default new UserRepository();
