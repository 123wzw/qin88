import http from 'http';
import { Server as SocketIOServer } from 'socket.io';
import dotenv from 'dotenv';
import createApp from './app.js';
import pool from './config/db.js';
import { setupRealtimeHandlers } from './socket/realtime.js';
dotenv.config();
const PORT = parseInt(process.env.PORT || '3000', 10);
async function start() {
    try {
        await pool.query('SELECT 1');
        console.log('[Discovery Server] Database connection established');
    }
    catch (err) {
        console.error('[Discovery Server] Failed to connect to database:', err);
        process.exit(1);
    }
    const app = createApp();
    const server = http.createServer(app);
    const io = new SocketIOServer(server, {
        cors: {
            origin: '*',
            methods: ['GET', 'POST']
        }
    });
    setupRealtimeHandlers(io);
    server.listen(PORT, () => {
        console.log(`[Discovery Server] Running on http://localhost:${PORT}`);
        console.log(`[Discovery Server] Health check: http://localhost:${PORT}/health`);
        console.log(`[Discovery Server] Socket.io ready for connections`);
    });
    const shutdown = async (signal) => {
        console.log(`\n[Discovery Server] Received ${signal}, shutting down...`);
        server.close(() => {
            console.log('[Discovery Server] HTTP server closed');
        });
        await pool.end();
        console.log('[Discovery Server] Database pool closed');
        process.exit(0);
    };
    process.on('SIGINT', () => void shutdown('SIGINT'));
    process.on('SIGTERM', () => void shutdown('SIGTERM'));
}
start().catch((err) => {
    console.error('[Discovery Server] Failed to start:', err);
    process.exit(1);
});
//# sourceMappingURL=server.js.map