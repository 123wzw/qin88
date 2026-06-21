import authService from '../services/auth-service.js';
const clients = new Map();
function getRoomName(gx, gy, gz) {
    return `region:${gx}:${gy}:${gz}`;
}
function isEntityInRegion(entity, region) {
    return (entity.galaxy_x >= region.galaxyX - region.radius &&
        entity.galaxy_x <= region.galaxyX + region.radius &&
        entity.galaxy_y >= region.galaxyY - region.radius &&
        entity.galaxy_y <= region.galaxyY + region.radius &&
        entity.galaxy_z >= region.galaxyZ - region.radius &&
        entity.galaxy_z <= region.galaxyZ + region.radius);
}
function joinRegionRooms(socket, region) {
    const { galaxyX, galaxyY, galaxyZ, radius } = region;
    for (let dx = -radius; dx <= radius; dx++) {
        for (let dy = -radius; dy <= radius; dy++) {
            for (let dz = -radius; dz <= radius; dz++) {
                const room = getRoomName(galaxyX + dx, galaxyY + dy, galaxyZ + dz);
                socket.join(room);
            }
        }
    }
}
function leaveRegionRooms(socket, region) {
    const { galaxyX, galaxyY, galaxyZ, radius } = region;
    for (let dx = -radius; dx <= radius; dx++) {
        for (let dy = -radius; dy <= radius; dy++) {
            for (let dz = -radius; dz <= radius; dz++) {
                const room = getRoomName(galaxyX + dx, galaxyY + dy, galaxyZ + dz);
                socket.leave(room);
            }
        }
    }
}
export function setupRealtimeHandlers(io) {
    io.use((socket, next) => {
        try {
            const token = socket.handshake.auth.token || socket.handshake.headers['authorization'];
            if (!token) {
                next(new Error('Authentication required'));
                return;
            }
            let cleanToken = token;
            if (typeof cleanToken === 'string' && cleanToken.startsWith('Bearer ')) {
                cleanToken = cleanToken.slice(7);
            }
            const payload = authService.verifyToken(cleanToken);
            clients.set(socket.id, {
                userId: payload.userId,
                username: payload.username,
                region: null
            });
            next();
        }
        catch (err) {
            next(new Error('Invalid or expired token'));
        }
    });
    io.on('connection', (socket) => {
        const client = clients.get(socket.id);
        if (!client) {
            return;
        }
        socket.emit('connected', { userId: client.userId, username: client.username });
        socket.on('enter_region', (data) => {
            const currentClient = clients.get(socket.id);
            if (!currentClient)
                return;
            const radius = data.radius ?? 1;
            if (currentClient.region) {
                leaveRegionRooms(socket, currentClient.region);
            }
            const newRegion = {
                galaxyX: data.galaxy_x,
                galaxyY: data.galaxy_y,
                galaxyZ: data.galaxy_z,
                radius
            };
            joinRegionRooms(socket, newRegion);
            currentClient.region = newRegion;
            socket.emit('region_joined', newRegion);
        });
        socket.on('leave_region', () => {
            const currentClient = clients.get(socket.id);
            if (!currentClient || !currentClient.region)
                return;
            leaveRegionRooms(socket, currentClient.region);
            currentClient.region = null;
            socket.emit('region_left');
        });
        socket.on('disconnect', () => {
            const currentClient = clients.get(socket.id);
            if (currentClient?.region) {
                leaveRegionRooms(socket, currentClient.region);
            }
            clients.delete(socket.id);
        });
    });
}
export function broadcastEntityUpdate(io, type, action, entity) {
    const update = { type, action, data: entity };
    clients.forEach((client, socketId) => {
        if (!client.region)
            return;
        if (client.userId === entity.user_id && action === 'create')
            return;
        if (isEntityInRegion(entity, client.region)) {
            io.to(socketId).emit('entity_update', update);
        }
    });
    const room = getRoomName(entity.galaxy_x, entity.galaxy_y, entity.galaxy_z);
    io.to(room).emit('entity_update', update);
}
function getEcosystemRoomName(planet) {
    return `ecosystem:${planet.galaxy_x}:${planet.galaxy_y}:${planet.galaxy_z}:${planet.star_index}:${planet.planet_index}`;
}
export function broadcastEcosystemEvent(io, planet, event) {
    const update = {
        type: 'ecosystem_event',
        planet,
        data: event
    };
    clients.forEach((client, socketId) => {
        if (!client.region)
            return;
        if (isEntityInRegion(planet, client.region)) {
            io.to(socketId).emit('ecosystem_update', update);
        }
    });
    const room = getEcosystemRoomName(planet);
    io.to(room).emit('ecosystem_update', update);
}
export function broadcastEcosystemUpdate(io, planet, ecosystem) {
    const update = {
        type: 'ecosystem_update',
        planet,
        data: ecosystem
    };
    clients.forEach((client, socketId) => {
        if (!client.region)
            return;
        if (isEntityInRegion(planet, client.region)) {
            io.to(socketId).emit('ecosystem_update', update);
        }
    });
    const room = getEcosystemRoomName(planet);
    io.to(room).emit('ecosystem_update', update);
}
export function joinEcosystemRoom(socket, planet) {
    const room = getEcosystemRoomName(planet);
    socket.join(room);
}
export function leaveEcosystemRoom(socket, planet) {
    const room = getEcosystemRoomName(planet);
    socket.leave(room);
}
export default { setupRealtimeHandlers, broadcastEntityUpdate, broadcastEcosystemEvent, broadcastEcosystemUpdate, joinEcosystemRoom, leaveEcosystemRoom };
//# sourceMappingURL=realtime.js.map