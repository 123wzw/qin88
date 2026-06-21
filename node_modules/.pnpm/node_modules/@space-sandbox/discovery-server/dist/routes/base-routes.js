import { Router } from 'express';
import baseRepository from '../repositories/base-repository.js';
import { authenticateToken } from './auth-routes.js';
const router = Router();
router.post('/', authenticateToken, async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({ error: 'Unauthorized' });
            return;
        }
        const { name, galaxy_x, galaxy_y, galaxy_z, star_index, planet_index, position, modules } = req.body;
        if (!name ||
            galaxy_x === undefined ||
            galaxy_y === undefined ||
            galaxy_z === undefined ||
            star_index === undefined ||
            planet_index === undefined ||
            !position ||
            position.x === undefined ||
            position.y === undefined ||
            position.z === undefined) {
            res.status(400).json({
                error: 'name, galaxy_x/y/z, star_index, planet_index, and position (x/y/z) are required'
            });
            return;
        }
        const base = await baseRepository.create(req.user.userId, {
            name,
            galaxy_x: Number(galaxy_x),
            galaxy_y: Number(galaxy_y),
            galaxy_z: Number(galaxy_z),
            star_index: Number(star_index),
            planet_index: Number(planet_index),
            position: {
                x: Number(position.x),
                y: Number(position.y),
                z: Number(position.z)
            },
            modules: modules ?? {}
        });
        res.status(201).json(base);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to create base';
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
        const bases = await baseRepository.findByUserId(req.user.userId, limit, offset);
        res.status(200).json(bases);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to get bases';
        res.status(500).json({ error: message });
    }
});
router.get('/:id', authenticateToken, async (req, res) => {
    try {
        const base = await baseRepository.findById(req.params.id);
        if (!base) {
            res.status(404).json({ error: 'Base not found' });
            return;
        }
        res.status(200).json(base);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to get base';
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
        const base = await baseRepository.findById(req.params.id);
        if (!base) {
            res.status(404).json({ error: 'Base not found' });
            return;
        }
        if (base.user_id !== req.user.userId) {
            res.status(403).json({ error: 'Unauthorized: this base belongs to another user' });
            return;
        }
        const updated = await baseRepository.updateName(req.params.id, name);
        res.status(200).json(updated);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to update base';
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
        const base = await baseRepository.findById(req.params.id);
        if (!base) {
            res.status(404).json({ error: 'Base not found' });
            return;
        }
        if (base.user_id !== req.user.userId) {
            res.status(403).json({ error: 'Unauthorized: this base belongs to another user' });
            return;
        }
        const updated = await baseRepository.updateModules(req.params.id, modules);
        res.status(200).json(updated);
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to update modules';
        res.status(400).json({ error: message });
    }
});
router.delete('/:id', authenticateToken, async (req, res) => {
    try {
        if (!req.user) {
            res.status(401).json({ error: 'Unauthorized' });
            return;
        }
        const base = await baseRepository.findById(req.params.id);
        if (!base) {
            res.status(404).json({ error: 'Base not found' });
            return;
        }
        if (base.user_id !== req.user.userId) {
            res.status(403).json({ error: 'Unauthorized: this base belongs to another user' });
            return;
        }
        await baseRepository.delete(req.params.id);
        res.status(204).send();
    }
    catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to delete base';
        res.status(400).json({ error: message });
    }
});
export default router;
//# sourceMappingURL=base-routes.js.map