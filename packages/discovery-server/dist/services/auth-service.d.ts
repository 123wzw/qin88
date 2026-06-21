import type { AuthTokens, AuthPayload, PublicUser, RegisterRequest, LoginRequest } from '../types.js';
export declare class AuthService {
    register(req: RegisterRequest): Promise<AuthTokens>;
    login(req: LoginRequest): Promise<AuthTokens>;
    generateToken(userId: string, username: string): string;
    verifyToken(token: string): AuthPayload;
    getCurrentUser(userId: string): Promise<PublicUser | null>;
}
declare const _default: AuthService;
export default _default;
