import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import userRepository from '../repositories/user-repository.js';
import type { AuthTokens, AuthPayload, PublicUser, RegisterRequest, LoginRequest } from '../types.js';

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || 'default-secret-change-me';
const JWT_EXPIRES_IN = '7d';
const BCRYPT_SALT_ROUNDS = 10;

export class AuthService {
  async register(req: RegisterRequest): Promise<AuthTokens> {
    const existingUser = await userRepository.findByUsername(req.username);
    if (existingUser) {
      throw new Error('Username already exists');
    }

    if (req.password.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }

    if (req.username.length < 3 || req.username.length > 50) {
      throw new Error('Username must be between 3 and 50 characters');
    }

    const passwordHash = await bcrypt.hash(req.password, BCRYPT_SALT_ROUNDS);
    const user = await userRepository.create(req.username, passwordHash);

    const accessToken = this.generateToken(user.id, user.username);

    return {
      accessToken,
      userId: user.id,
      username: user.username
    };
  }

  async login(req: LoginRequest): Promise<AuthTokens> {
    const user = await userRepository.findByUsername(req.username);
    if (!user) {
      throw new Error('Invalid username or password');
    }

    const isValid = await bcrypt.compare(req.password, user.password_hash);
    if (!isValid) {
      throw new Error('Invalid username or password');
    }

    const accessToken = this.generateToken(user.id, user.username);

    return {
      accessToken,
      userId: user.id,
      username: user.username
    };
  }

  generateToken(userId: string, username: string): string {
    const payload: AuthPayload = { userId, username };
    return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
  }

  verifyToken(token: string): AuthPayload {
    try {
      return jwt.verify(token, JWT_SECRET) as AuthPayload;
    } catch {
      throw new Error('Invalid or expired token');
    }
  }

  async getCurrentUser(userId: string): Promise<PublicUser | null> {
    return userRepository.findById(userId);
  }
}

export default new AuthService();
