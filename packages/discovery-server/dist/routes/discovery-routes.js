import { Router } from 'express';
import discoveryService from '../services/discovery-service.js';
import { authenticateToken } from './auth-routes.js';
const router = Router();
router.post('/', authenticateToken, async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({ error: 'Unauthorized' });
            return;
        }
        const { galaxy_x, galaxy_y, galaxy_z, star_index, planet_index, name } = req.body;
        if (galaxy_x === undefined ||
            galaxy_y === undefined ||
            galaxy_z === undefined ||
            star_index === undefined) {
            res.status(400).json({ error: 'galaxy_x, galaxy_y, galaxy_z, and star_index are required' });
            return;
        }
        const discovery = await discoveryService.recordDiscovery(req.user.userId, {
            galaxy_x: Number(galaxy_x),
            galaxy_y: Number(galaxy_y),
            galaxy_z: Number(galaxy_z),
            star_index: Number(star_index),
            planet_index: planet_index !== undefined && planet_index !== null ? Number(planet_index) : null,
            name: name ?? null
        });
        res.status(201).json(discovery);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to record discovery';
        res.status(400).json({ error: message });
    }
});
router.get('/mine', authenticateToken, async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({ error: 'Unauthorized' });
            return;
        }
        const page = req.query.page ? parseInt(String(req.query.page), 10) : 1;
        const pageSize = req.query.pageSize ? parseInt(String(req.query.pageSize), 10) : 50;
        const discoveries = await discoveryService.getUserDiscoveries(req.user.userId, page, pageSize);
        res.status(200).json(discoveries);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to get discoveries';
        res.status(500).json({ error: message });
    }
});
router.get('/:id', authenticateToken, async (req, res) => {
    try {
        const discovery = await discoveryService.getDiscoveryById(req.params.id);
        if (!discovery) {
            res.status(404).json({ error: 'Discovery not found' });
            return;
        }
        res.status(200).json(discovery);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to get discovery';
        res.status(500).json({ error: message });
    }
});
router.get('/coordinate/check', authenticateToken, async (req, res) => {
    try {
        const { galaxy_x, galaxy_y, galaxy_z, star_index, planet_index } = req.query;
        const discovery = await discoveryService.getDiscoveryByCoordinate(Number(galaxy_x), Number(galaxy_y), Number(galaxy_z), Number(star_index), planet_index !== undefined ? Number(planet_index) : null);
        res.status(200).json({ exists: !!discovery, discovery });
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to check discovery';
        res.status(500).json({ error: message });
    }
});
router.patch('/:id/name', authenticateToken, async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({ error: 'Unauthorized' });
            return;
        }
        const { name } = req.body;
        if (!name) {
            res.status(400).json({ error: 'Name is required' });
            return;
        }
        const updated = await discoveryService.updateDiscoveryName(req.params.id, req.user.userId, name);
        if (!updated) {
            res.status(404).json({ error: 'Discovery not found' });
            return;
        }
        res.status(200).json(updated);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to update discovery name';
        if (message.startsWith('Unauthorized')) {
            res.status(403).json({ error: message });
        }
        else if (message.startsWith('Discovery not found')) {
            res.status(404).json({ error: message });
        }
        else {
            res.status(400).json({ error: message });
        }
    }
});
router.delete('/:id', authenticateToken, async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({ error: 'Unauthorized' });
            return;
        }
        const deleted = await discoveryService.deleteDiscovery(req.params.id, req.user.userId);
        if (!deleted) {
            res.status(404).json({ error: 'Discovery not found' });
            return;
        }
        res.status(204).send();
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to delete discovery';
        if (message.startsWith('Unauthorized')) {
            res.status(403).json({ error: message });
        }
        else if (message.startsWith('Discovery not found')) {
            res.status(404).json({ error: message });
        }
        else {
            res.status(400).json({ error: message });
        }
    }
});
export default router;
//# sourceMappingURL=discovery-routes.js.map