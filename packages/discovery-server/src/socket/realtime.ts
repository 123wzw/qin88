import type { Server, Socket } from 'socket.io';
import authService from '../services/auth-service.js';
import type { AuthPayload, EntityType, RealtimeUpdate, Discovery, Base, Beacon, Station, PlanetEcosystem, EcosystemEventLog, PlanetCoords, EcosystemRealtimeUpdate } from '../types.js';

interface ClientRegion {
  galaxyX: number;
  galaxyY: number;
  galaxyZ: number;
  radius: number;
}

interface ConnectedClient {
  userId: string;
  username: string;
  region: ClientRegion | null;
}

const clients = new Map<string, ConnectedClient>();

function getRoomName(gx: number, gy: number, gz: number): string {
  return `region:${gx}:${gy}:${gz}`;
}

function isEntityInRegion(
  entity: { galaxy_x: number; galaxy_y: number; galaxy_z: number },
  region: ClientRegion
): boolean {
  return (
    entity.galaxy_x >= region.galaxyX - region.radius &&
    entity.galaxy_x <= region.galaxyX + region.radius &&
    entity.galaxy_y >= region.galaxyY - region.radius &&
    entity.galaxy_y <= region.galaxyY + region.radius &&
    entity.galaxy_z >= region.galaxyZ - region.radius &&
    entity.galaxy_z <= region.galaxyZ + region.radius
  );
}

function joinRegionRooms(socket: Socket, region: ClientRegion): void {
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

function leaveRegionRooms(socket: Socket, region: ClientRegion): void {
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

export function setupRealtimeHandlers(io: Server): void {
  io.use((socket: Socket, next) => {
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

      const payload: AuthPayload = authService.verifyToken(cleanToken);
      clients.set(socket.id, {
        userId: payload.userId,
        username: payload.username,
        region: null
      });

      next();
    } catch (err) {
      next(new Error('Invalid or expired token'));
    }
  });

  io.on('connection', (socket: Socket) => {
    const client = clients.get(socket.id);
    if (!client) {
      return;
    }

    socket.emit('connected', { userId: client.userId, username: client.username });

    socket.on('enter_region', (data: { galaxy_x: number; galaxy_y: number; galaxy_z: number; radius?: number }) => {
      const currentClient = clients.get(socket.id);
      if (!currentClient) return;

      const radius = data.radius ?? 1;

      if (currentClient.region) {
        leaveRegionRooms(socket, currentClient.region);
      }

      const newRegion: ClientRegion = {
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
      if (!currentClient || !currentClient.region) return;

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

export function broadcastEntityUpdate(
  io: Server,
  type: EntityType,
  action: 'create' | 'update' | 'delete',
  entity: Discovery | Base | Beacon | Station
): void {
  const update: RealtimeUpdate = { type, action, data: entity };

  clients.forEach((client, socketId) => {
    if (!client.region) return;
    if (client.userId === entity.user_id && action === 'create') return;

    if (isEntityInRegion(entity, client.region)) {
      io.to(socketId).emit('entity_update', update);
    }
  });

  const room = getRoomName(entity.galaxy_x, entity.galaxy_y, entity.galaxy_z);
  io.to(room).emit('entity_update', update);
}

function getEcosystemRoomName(planet: PlanetCoords): string {
  return `ecosystem:${planet.galaxy_x}:${planet.galaxy_y}:${planet.galaxy_z}:${planet.star_index}:${planet.planet_index}`;
}

export function broadcastEcosystemEvent(
  io: Server,
  planet: PlanetCoords,
  event: EcosystemEventLog
): void {
  const update: EcosystemRealtimeUpdate = {
    type: 'ecosystem_event',
    planet,
    data: event
  };

  clients.forEach((client, socketId) => {
    if (!client.region) return;
    if (isEntityInRegion(planet, client.region)) {
      io.to(socketId).emit('ecosystem_update', update);
    }
  });

  const room = getEcosystemRoomName(planet);
  io.to(room).emit('ecosystem_update', update);
}

export function broadcastEcosystemUpdate(
  io: Server,
  planet: PlanetCoords,
  ecosystem: PlanetEcosystem
): void {
  const update: EcosystemRealtimeUpdate = {
    type: 'ecosystem_update',
    planet,
    data: ecosystem
  };

  clients.forEach((client, socketId) => {
    if (!client.region) return;
    if (isEntityInRegion(planet, client.region)) {
      io.to(socketId).emit('ecosystem_update', update);
    }
  });

  const room = getEcosystemRoomName(planet);
  io.to(room).emit('ecosystem_update', update);
}

export function joinEcosystemRoom(socket: Socket, planet: PlanetCoords): void {
  const room = getEcosystemRoomName(planet);
  socket.join(room);
}

export function leaveEcosystemRoom(socket: Socket, planet: PlanetCoords): void {
  const room = getEcosystemRoomName(planet);
  socket.leave(room);
}

export default { setupRealtimeHandlers, broadcastEntityUpdate, broadcastEcosystemEvent, broadcastEcosystemUpdate, joinEcosystemRoom, leaveEcosystemRoom };
