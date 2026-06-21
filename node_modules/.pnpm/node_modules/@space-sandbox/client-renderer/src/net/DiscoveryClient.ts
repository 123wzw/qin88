import axios, { AxiosInstance } from 'axios';
import { io, Socket } from 'socket.io-client';
import type {
  Ecosystem,
  Species,
  EcologyEvent,
  InterventionResult
} from '@space-sandbox/ecology-engine';
import type { Biosample } from '@space-sandbox/universe-generator';

export interface User {
  id: string;
  username: string;
  email: string;
  createdAt: Date;
}

export interface AuthResponse {
  success: boolean;
  token: string;
  user: User;
  message?: string;
}

export interface BeaconData {
  id: string;
  name: string;
  galaxyCoordinate: { x: number; y: number; z: number };
  worldPosition: { x: number; y: number; z: number };
  description: string;
  creatorId: string;
  creatorUsername: string;
  createdAt: Date;
  type: 'navigation' | 'discovery' | 'danger' | 'trading';
}

export interface DiscoveryData {
  id: string;
  title: string;
  description: string;
  discoveryType: 'star' | 'planet' | 'anomaly' | 'station' | 'resource';
  galaxyCoordinate: { x: number; y: number; z: number };
  targetId: string | null;
  screenshots: string[];
  discovererId: string;
  discovererUsername: string;
  createdAt: Date;
  likes: number;
}

export interface StationData {
  id: string;
  name: string;
  galaxyCoordinate: { x: number; y: number; z: number };
  worldPosition: { x: number; y: number; z: number };
  creatorId: string;
  creatorUsername: string;
  createdAt: Date;
  moduleCount: number;
  totalMass: number;
  powerOutput: number;
  isPublic: boolean;
}

export interface RegionQueryParams {
  galaxyCoordinate: { x: number; y: number; z: number };
  radius: number;
  includeBeacons?: boolean;
  includeStations?: boolean;
  includeBases?: boolean;
}

export interface RegionQueryResult {
  beacons: BeaconData[];
  stations: StationData[];
  bases: unknown[];
  playerCount: number;
}

export type SocketEvent =
  | 'beacon:created'
  | 'beacon:deleted'
  | 'discovery:created'
  | 'station:created'
  | 'player:enter'
  | 'player:leave'
  | 'chat:message'
  | 'error';

export class DiscoveryClient {
  private http: AxiosInstance;
  private socket: Socket | null;
  private token: string | null;
  private currentUser: User | null;
  private eventHandlers: Map<SocketEvent, Set<(data: unknown) => void>>;
  private baseUrl: string;

  constructor(baseUrl: string = 'http://localhost:3000') {
    this.baseUrl = baseUrl;
    this.token = null;
    this.currentUser = null;
    this.socket = null;
    this.eventHandlers = new Map();

    this.http = axios.create({
      baseURL: `${baseUrl}/api`,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json'
      }
    });

    this.http.interceptors.request.use((config) => {
      if (this.token) {
        config.headers.Authorization = `Bearer ${this.token}`;
      }
      return config;
    });

    this.http.interceptors.response.use(
      (response) => response,
      (error) => {
        console.error('[DiscoveryClient] 请求错误:', error.message);
        return Promise.reject(error);
      }
    );
  }

  setToken(token: string | null): void {
    this.token = token;
    if (token && !this.socket) {
      this.connectSocket();
    } else if (!token && this.socket) {
      this.disconnectSocket();
    }
  }

  getCurrentUser(): User | null {
    return this.currentUser;
  }

  isAuthenticated(): boolean {
    return !!this.token && !!this.currentUser;
  }

  async register(username: string, email: string, password: string): Promise<AuthResponse> {
    const response = await this.http.post('/auth/register', {
      username,
      email,
      password
    });

    const data = response.data as AuthResponse;

    if (data.success && data.token) {
      this.token = data.token;
      this.currentUser = data.user;
      this.connectSocket();
    }

    return data;
  }

  async login(email: string, password: string): Promise<AuthResponse> {
    const response = await this.http.post('/auth/login', {
      email,
      password
    });

    const data = response.data as AuthResponse;

    if (data.success && data.token) {
      this.token = data.token;
      this.currentUser = data.user;
      this.connectSocket();
    }

    return data;
  }

  logout(): void {
    this.token = null;
    this.currentUser = null;
    this.disconnectSocket();
  }

  private connectSocket(): void {
    if (this.socket) {
      this.disconnectSocket();
    }

    this.socket = io(this.baseUrl, {
      auth: {
        token: this.token
      },
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000
    });

    this.socket.on('connect', () => {
      console.log('[DiscoveryClient] Socket.IO 已连接');
    });

    this.socket.on('disconnect', () => {
      console.log('[DiscoveryClient] Socket.IO 已断开');
    });

    this.socket.on('connect_error', (err) => {
      console.error('[DiscoveryClient] Socket.IO 连接错误:', err.message);
    });

    for (const [event, handlers] of this.eventHandlers) {
      for (const handler of handlers) {
        this.socket.on(event, handler);
      }
    }
  }

  private disconnectSocket(): void {
    if (this.socket) {
      this.socket.removeAllListeners();
      this.socket.disconnect();
      this.socket = null;
    }
  }

  on<T = unknown>(event: SocketEvent, handler: (data: T) => void): () => void {
    if (!this.eventHandlers.has(event)) {
      this.eventHandlers.set(event, new Set());
    }

    this.eventHandlers.get(event)!.add(handler as (data: unknown) => void);

    if (this.socket) {
      this.socket.on(event, handler as (data: unknown) => void);
    }

    return () => {
      this.eventHandlers.get(event)?.delete(handler as (data: unknown) => void);
      if (this.socket) {
        this.socket.off(event, handler as (data: unknown) => void);
      }
    };
  }

  emit(event: string, data: unknown): void {
    if (this.socket) {
      this.socket.emit(event, data);
    }
  }

  async queryRegion(params: RegionQueryParams): Promise<RegionQueryResult> {
    const response = await this.http.post('/world/query', params);
    return response.data as RegionQueryResult;
  }

  async createBeacon(beacon: Omit<BeaconData, 'id' | 'creatorId' | 'creatorUsername' | 'createdAt'>): Promise<BeaconData> {
    const response = await this.http.post('/beacons', beacon);
    return response.data as BeaconData;
  }

  async getBeacons(params?: {
    galaxyCoordinate?: { x: number; y: number; z: number };
    radius?: number;
    type?: BeaconData['type'];
  }): Promise<BeaconData[]> {
    const response = await this.http.get('/beacons', { params });
    return response.data as BeaconData[];
  }

  async deleteBeacon(beaconId: string): Promise<{ success: boolean }> {
    const response = await this.http.delete(`/beacons/${beaconId}`);
    return response.data as { success: boolean };
  }

  async submitDiscovery(discovery: Omit<DiscoveryData, 'id' | 'discovererId' | 'discovererUsername' | 'createdAt' | 'likes'>): Promise<DiscoveryData> {
    const response = await this.http.post('/discoveries', discovery);
    return response.data as DiscoveryData;
  }

  async getDiscoveries(params?: {
    discovererId?: string;
    discoveryType?: DiscoveryData['discoveryType'];
    limit?: number;
    offset?: number;
  }): Promise<DiscoveryData[]> {
    const response = await this.http.get('/discoveries', { params });
    return response.data as DiscoveryData[];
  }

  async getDiscovery(id: string): Promise<DiscoveryData> {
    const response = await this.http.get(`/discoveries/${id}`);
    return response.data as DiscoveryData;
  }

  async likeDiscovery(id: string): Promise<{ success: boolean; likes: number }> {
    const response = await this.http.post(`/discoveries/${id}/like`);
    return response.data as { success: boolean; likes: number };
  }

  async createStation(station: Omit<StationData, 'id' | 'creatorId' | 'creatorUsername' | 'createdAt'>): Promise<StationData> {
    const response = await this.http.post('/stations', station);
    return response.data as StationData;
  }

  async getStations(params?: {
    galaxyCoordinate?: { x: number; y: number; z: number };
    radius?: number;
    creatorId?: string;
  }): Promise<StationData[]> {
    const response = await this.http.get('/stations', { params });
    return response.data as StationData[];
  }

  async getStation(id: string): Promise<StationData> {
    const response = await this.http.get(`/stations/${id}`);
    return response.data as StationData;
  }

  async deleteStation(stationId: string): Promise<{ success: boolean }> {
    const response = await this.http.delete(`/stations/${stationId}`);
    return response.data as { success: boolean };
  }

  async createBase(base: {
    name: string;
    galaxyCoordinate: { x: number; y: number; z: number };
    worldPosition: { x: number; y: number; z: number };
    planetId: string | null;
    modules: unknown[];
  }): Promise<unknown> {
    const response = await this.http.post('/bases', base);
    return response.data;
  }

  async getBases(params?: {
    galaxyCoordinate?: { x: number; y: number; z: number };
    radius?: number;
    planetId?: string;
  }): Promise<unknown[]> {
    const response = await this.http.get('/bases', { params });
    return response.data as unknown[];
  }

  async getNearbyPlayers(galaxyCoordinate: { x: number; y: number; z: number }, radius: number): Promise<Array<{
    id: string;
    username: string;
    galaxyCoordinate: { x: number; y: number; z: number };
    lastSeen: Date;
  }>> {
    const response = await this.http.get('/world/nearby-players', {
      params: { ...galaxyCoordinate, radius }
    });
    return response.data;
  }

  async sendChatMessage(channel: string, content: string): Promise<{ success: boolean }> {
    if (this.socket) {
      this.socket.emit('chat:message', { channel, content });
      return { success: true };
    }

    const response = await this.http.post('/chat/send', { channel, content });
    return response.data as { success: boolean };
  }

  async getEcosystem(
    gx: number,
    gy: number,
    gz: number,
    starIdx: number,
    planetIdx: number
  ): Promise<Ecosystem> {
    const response = await this.http.get('/ecosystem', {
      params: { gx, gy, gz, starIdx, planetIdx }
    });
    return response.data as Ecosystem;
  }

  async syncEcosystem(
    gx: number,
    gy: number,
    gz: number,
    starIdx: number,
    planetIdx: number,
    ecosystem: Ecosystem
  ): Promise<{ success: boolean }> {
    const response = await this.http.put('/ecosystem', {
      gx, gy, gz, starIdx, planetIdx, ecosystem
    });
    return response.data as { success: boolean };
  }

  async huntSpecies(
    gx: number,
    gy: number,
    gz: number,
    starIdx: number,
    planetIdx: number,
    speciesId: string,
    amount: number
  ): Promise<InterventionResult> {
    const response = await this.http.post('/ecosystem/hunt', {
      gx, gy, gz, starIdx, planetIdx, speciesId, amount
    });
    return response.data as InterventionResult;
  }

  async introduceSpecies(
    gx: number,
    gy: number,
    gz: number,
    starIdx: number,
    planetIdx: number,
    species: Species
  ): Promise<InterventionResult> {
    const response = await this.http.post('/ecosystem/introduce', {
      gx, gy, gz, starIdx, planetIdx, species
    });
    return response.data as InterventionResult;
  }

  async submitBiosample(biosample: Biosample): Promise<Biosample> {
    const response = await this.http.post('/biosamples', biosample);
    return response.data as Biosample;
  }

  async getMyBiosamples(): Promise<Biosample[]> {
    const response = await this.http.get('/biosamples/mine');
    return response.data as Biosample[];
  }

  async getBiosample(id: string): Promise<Biosample> {
    const response = await this.http.get(`/biosamples/${id}`);
    return response.data as Biosample;
  }

  async analyzeBiosample(id: string): Promise<Biosample> {
    const response = await this.http.post(`/biosamples/${id}/analyze`);
    return response.data as Biosample;
  }

  async getEcosystemEvents(
    gx: number,
    gy: number,
    gz: number,
    starIdx: number,
    planetIdx: number
  ): Promise<EcologyEvent[]> {
    const response = await this.http.get('/ecosystem/events', {
      params: { gx, gy, gz, starIdx, planetIdx }
    });
    return response.data as EcologyEvent[];
  }

  dispose(): void {
    this.disconnectSocket();
    this.eventHandlers.clear();
  }
}
