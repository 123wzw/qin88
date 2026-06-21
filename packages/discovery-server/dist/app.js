import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth-routes.js';
import discoveryRoutes from './routes/discovery-routes.js';
import baseRoutes from './routes/base-routes.js';
import beaconRoutes from './routes/beacon-routes.js';
import stationRoutes from './routes/station-routes.js';
import worldQueryRoutes from './routes/world-query-routes.js';
import ecosystemRoutes from './routes/ecosystem-routes.js';
dotenv.config();
function createApp() {
    const app = express();
    app.use(cors({
        origin: '*',
        methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization'],
        credentials: true
    }));
    app.use(express.json({ limit: '10mb' }));
    app.use(express.urlencoded({ extended: true }));
    app.get('/health', (_req, res) => {
        res.status(200).json({
            status: 'ok',
            service: '@space-sandbox/discovery-server',
            timestamp: new Date().toISOString()
        });
    });
    app.use('/api/auth', authRoutes);
    app.use('/api/discoveries', discoveryRoutes);
    app.use('/api/bases', baseRoutes);
    app.use('/api/beacons', beaconRoutes);
    app.use('/api/stations', stationRoutes);
    app.use('/api/world', worldQueryRoutes);
    app.use('/api/ecosystems', ecosystemRoutes);
    app.use((_req, res) => {
        res.status(404).json({ error: 'Endpoint not found' });
    });
    app.use((err, _req, res) => {
        console.error('Unhandled error:', err);
        res.status(500).json({ error: 'Internal server error' });
    });
    return app;
}
export default createApp;
//# sourceMappingURL=app.js.map