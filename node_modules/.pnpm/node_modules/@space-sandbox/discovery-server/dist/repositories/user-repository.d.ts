import type { User, PublicUser } from '../types.js';
export declare class UserRepository {
    findById(id: string): Promise<PublicUser | null>;
    findByUsername(username: string): Promise<User | null>;
    findPublicByUsername(username: string): Promise<PublicUser | null>;
    create(username: string, passwordHash: string): Promise<PublicUser>;
    delete(id: string): Promise<boolean>;
}
declare const _default: UserRepository;
export default _default;
