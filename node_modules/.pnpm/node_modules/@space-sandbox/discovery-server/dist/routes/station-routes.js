import { Router } from 'express';
import stationRepository from '../repositories/station-repository.js';
import { authenticateToken } from './auth-routes.js';
const router = Router();
router.post('/', authenticateToken, async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({ error: 'Unauthorized' });
            return;
        }
        const { name, galaxy_x, galaxy_y, galaxy_z, star_index, orbit_params, modules, structural_integrity } = req.body;
        if (!name ||
            galaxy_x === undefined ||
            galaxy_y === undefined ||
            galaxy_z === undefined ||
            star_index === undefined ||
            !orbit_params) {
            res.status(400).json({
                error: 'name, galaxy_x/y/z, star_index, and orbit_params are required'
            });
            return;
        }
        const station = await stationRepository.create(req.user.userId, {
            name,
            galaxy_x: Number(galaxy_x),
            galaxy_y: Number(galaxy_y),
            galaxy_z: Number(galaxy_z),
            star_index: Number(star_index),
            orbit_params,
            modules: modules ?? {},
            structural_integrity: structural_integrity !== undefined ? Number(structural_integrity) : 100.0
        });
        res.status(201).json(station);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to create station';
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
        const stations = await stationRepository.findByUserId(req.user.userId, limit, offset);
        res.status(200).json(stations);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to get stations';
        res.status(500).json({ error: message });
    }
});
router.get('/:id', authenticateToken, async (req, res) => {
    try {
        const station = await stationRepository.findById(req.params.id);
        if (!station) {
            res.status(404).json({ error: 'Station not found' });
            return;
        }
        res.status(200).json(station);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to get station';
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
        const station = await stationRepository.findById(req.params.id);
        if (!station) {
            res.status(404).json({ error: 'Station not found' });
            return;
        }
        if (station.user_id !== req.user.userId) {
            res.status(403).json({ error: 'Unauthorized: this station belongs to another user' });
            return;
        }
        const updated = await stationRepository.updateName(req.params.id, name);
        res.status(200).json(updated);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to update station';
        res.status(400).json({ error: message });
    }
});
router.patch('/:id/orbit', authenticateToken, async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({ error: 'Unauthorized' });
            return;
        }
        const { orbit_params } = req.body;
        if (!orbit_params) {
            res.status(400).json({ error: 'Orbit params are required' });
            return;
        }
        const station = await stationRepository.findById(req.params.id);
        if (!station) {
            res.status(404).json({ error: 'Station not found' });
            return;
        }
        if (station.user_id !== req.user.userId) {
            res.status(403).json({ error: 'Unauthorized: this station belongs to another user' });
            return;
        }
        const updated = await stationRepository.updateOrbitParams(req.params.id, orbit_params);
        res.status(200).json(updated);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to update orbit params';
        res.status(400).json({ error: message });
    }
});
router.patch('/:id/modules', authenticateToken, async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({ error: 'Unauthorized' });
            return;
        }
        const { modules } = req.body;
        if (!modules) {
            res.status(400).json({ error: 'Modules are required' });
            return;
        }
        const station = await stationRepository.findById(req.params.id);
        if (!station) {
            res.status(404).json({ error: 'Station not found' });
            return;
        }
        if (station.user_id !== req.user.userId) {
            res.status(403).json({ error: 'Unauthorized: this station belongs to another user' });
            return;
        }
        const updated = await stationRepository.updateModules(req.params.id, modules);
        res.status(200).json(updated);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to update modules';
        res.status(400).json({ error: message });
    }
});
router.patch('/:id/integrity', authenticateToken, async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({ error: 'Unauthorized' });
            return;
        }
        const { structural_integrity } = req.body;
        if (structural_integrity === undefined) {
            res.status(400).json({ error: 'Structural integrity is required' });
            return;
        }
        const station = await stationRepository.findById(req.params.id);
        if (!station) {
            res.status(404).json({ error: 'Station not found' });
            return;
        }
        if (station.user_id !== req.user.userId) {
            res.status(403).json({ error: 'Unauthorized: this station belongs to another user' });
            return;
        }
        const updated = await stationRepository.updateStructuralIntegrity(req.params.id, Number(structural_integrity));
        res.status(200).json(updated);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to update integrity';
        res.status(400).json({ error: message });
    }
});
router.delete('/:id', authenticateToken, async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({ error: 'Unauthorized' });
            return;
        }
        const station = await stationRepository.findById(req.params.id);
        if (!station) {
            res.status(404).json({ error: 'Station not found' });
            return;
        }
        if (station.user_id !== req.user.userId) {
            res.status(403).json({ error: 'Unauthorized: this station belongs to another user' });
            return;
        }
        await stationRepository.delete(req.params.id);
        res.status(204).send();
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to delete station';
        res.status(400).json({ error: message });
    }
});
export default router;
//# sourceMappingURL=station-routes.js.map