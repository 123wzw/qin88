import { Router } from 'express';
import beaconRepository from '../repositories/beacon-repository.js';
import { authenticateToken } from './auth-routes.js';
const router = Router();
router.post('/', authenticateToken, async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({ error: 'Unauthorized' });
            return;
        }
        const { message, galaxy_x, galaxy_y, galaxy_z, star_index, planet_index, position } = req.body;
        if (!message ||
            galaxy_x === undefined ||
            galaxy_y === undefined ||
            galaxy_z === undefined ||
            star_index === undefined ||
            !position ||
            position.x === undefined ||
            position.y === undefined ||
            position.z === undefined) {
            res.status(400).json({
                error: 'message, galaxy_x/y/z, star_index, and position (x/y/z) are required'
            });
            return;
        }
        const beacon = await beaconRepository.create(req.user.userId, {
            message,
            galaxy_x: Number(galaxy_x),
            galaxy_y: Number(galaxy_y),
            galaxy_z: Number(galaxy_z),
            star_index: Number(star_index),
            planet_index: planet_index !== undefined && planet_index !== null ? Number(planet_index) : null,
            position: {
                x: Number(position.x),
                y: Number(position.y),
                z: Number(position.z)
            }
        });
        res.status(201).json(beacon);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to create beacon';
        res.status(400).json({ error: message });
    }
});
router.get('/mine', authenticateToken, async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({ error: 'Unauthorized' });
            return;
        }
        const limit = req.query.limit ? parseInt(String(req.query.limit), 10) : 100;
        const offset = req.query.offset ? parseInt(String(req.query.offset), 10) : 0;
        const beacons = await beaconRepository.findByUserId(req.user.userId, limit, offset);
        res.status(200).json(beacons);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to get beacons';
        res.status(500).json({ error: message });
    }
});
router.get('/:id', authenticateToken, async (req, res) => {
    try {
        const beacon = await beaconRepository.findById(req.params.id);
        if (!beacon) {
            res.status(404).json({ error: 'Beacon not found' });
            return;
        }
        res.status(200).json(beacon);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to get beacon';
        res.status(500).json({ error: message });
    }
});
router.patch('/:id/message', authenticateToken, async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({ error: 'Unauthorized' });
            return;
        }
        const { message } = req.body;
        if (!message) {
            res.status(400).json({ error: 'Message is required' });
            return;
        }
        const beacon = await beaconRepository.findById(req.params.id);
        if (!beacon) {
            res.status(404).json({ error: 'Beacon not found' });
            return;
        }
        if (beacon.user_id !== req.user.userId) {
            res.status(403).json({ error: 'Unauthorized: this beacon belongs to another user' });
            return;
        }
        const updated = await beaconRepository.updateMessage(req.params.id, message);
        res.status(200).json(updated);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to update message';
        res.status(400).json({ error: message });
    }
});
router.delete('/:id', authenticateToken, async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({ error: 'Unauthorized' });
            return;
        }
        const beacon = await beaconRepository.findById(req.params.id);
        if (!beacon) {
            res.status(404).json({ error: 'Beacon not found' });
            return;
        }
        if (beacon.user_id !== req.user.userId) {
            res.status(403).json({ error: 'Unauthorized: this beacon belongs to another user' });
            return;
        }
        await beaconRepository.delete(req.params.id);
        res.status(204).send();
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to delete beacon';
        res.status(400).json({ error: message });
    }
});
export default router;
//# sourceMappingURL=beacon-routes.js.map