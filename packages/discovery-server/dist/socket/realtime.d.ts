import type { Server } from 'socket.io';
import type { EntityType, Discovery, Base, Beacon, Station } from '../types.js';
export declare function setupRealtimeHandlers(io: Server): void;
export declare function broadcastEntityUpdate(io: Server, type: EntityType, action: 'create' | 'update' | 'delete', entity: Discovery | Base | Beacon | Station): void;
declare const _default: {
    setupRealtimeHandlers: typeof setupRealtimeHandlers;
    broadcastEntityUpdate: typeof broadcastEntityUpdate;
};
export default _default;
