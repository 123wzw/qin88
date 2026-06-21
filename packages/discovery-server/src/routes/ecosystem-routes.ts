import { Router } from 'express';
import ecosystemService from '../services/ecosystem-service.js';
import { authenticateToken, type AuthenticatedRequest } from './auth-routes.js';
import type { Response } from 'express';
import type { PlanetCoords, UpsertEcosystemRequest, CreateBiosampleRequest } from '../types.js';

const router = Router();

function parsePlanetCoords(req: AuthenticatedRequest): PlanetCoords {
  return {
    galaxy_x: Number(req.params.gx),
    galaxy_y: Number(req.params.gy),
    galaxy_z: Number(req.params.gz),
    star_index: Number(req.params.starIdx),
    planet_index: Number(req.params.planetIdx)
  };
}

router.get(
  '/:gx/:gy/:gz/:starIdx/:planetIdx',
  authenticateToken,
  async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    try {
      const coords = parsePlanetCoords(req);
      const ecosystem = await ecosystemService.getEcosystem(coords);
      if (!ecosystem) {
        res.status(404).json({ error: 'Ecosystem not found' });
        return;
      }
      res.status(200).json(ecosystem);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to get ecosystem';
      res.status(500).json({ error: message });
    }
  }
);

router.put(
  '/:gx/:gy/:gz/:starIdx/:planetIdx',
  authenticateToken,
  async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    try {
      const coords = parsePlanetCoords(req);
      const body = req.body as UpsertEcosystemRequest;

      if (
        body.species === undefined ||
        body.populations === undefined ||
        body.carrying_capacity === undefined ||
        body.environment_params === undefined ||
        body.is_balanced === undefined
      ) {
        res.status(400).json({
          error: 'species, populations, carrying_capacity, environment_params, and is_balanced are required'
        });
        return;
      }

      const ecosystem = await ecosystemService.syncEcosystemToDatabase(coords, body);
      res.status(200).json(ecosystem);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to sync ecosystem';
      res.status(400).json({ error: message });
    }
  }
);

router.post(
  '/:gx/:gy/:gz/:starIdx/:planetIdx/hunt',
  authenticateToken,
  async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    try {
      if (!req.user) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
      }

      const coords = parsePlanetCoords(req);
      const { speciesId, amount } = req.body;

      if (!speciesId || amount === undefined || amount === null) {
        res.status(400).json({ error: 'speciesId and amount are required' });
        return;
      }

      const ecosystem = await ecosystemService.applyPlayerHunting(
        coords,
        String(speciesId),
        Number(amount),
        req.user.userId
      );
      res.status(200).json(ecosystem);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to apply hunting';
      if (message.startsWith('Ecosystem not found')) {
        res.status(404).json({ error: message });
      } else {
        res.status(400).json({ error: message });
      }
    }
  }
);

router.post(
  '/:gx/:gy/:gz/:starIdx/:planetIdx/introduce',
  authenticateToken,
  async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    try {
      if (!req.user) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
      }

      const coords = parsePlanetCoords(req);
      const { species } = req.body;

      if (!species || typeof species !== 'object') {
        res.status(400).json({ error: 'species object is required' });
        return;
      }

      const ecosystem = await ecosystemService.applySpeciesIntroduction(
        coords,
        species as Record<string, unknown>,
        req.user.userId
      );
      res.status(200).json(ecosystem);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to introduce species';
      if (message.startsWith('Ecosystem not found')) {
        res.status(404).json({ error: message });
      } else {
        res.status(400).json({ error: message });
      }
    }
  }
);

router.get(
  '/:gx/:gy/:gz/:starIdx/:planetIdx/events',
  authenticateToken,
  async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    try {
      const coords = parsePlanetCoords(req);
      const page = req.query.page ? parseInt(String(req.query.page), 10) : 1;
      const pageSize = req.query.pageSize ? parseInt(String(req.query.pageSize), 10) : 50;

      const events = await ecosystemService.getPlanetEvents(coords, page, pageSize);
      res.status(200).json(events);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to get ecosystem events';
      res.status(500).json({ error: message });
    }
  }
);

router.post(
  '/biosamples',
  authenticateToken,
  async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    try {
      if (!req.user) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
      }

      const body = req.body as CreateBiosampleRequest;

      if (
        body.galaxy_x === undefined ||
        body.galaxy_y === undefined ||
        body.galaxy_z === undefined ||
        body.star_index === undefined ||
        body.planet_index === undefined ||
        body.species_id === undefined ||
        body.position_x === undefined ||
        body.position_y === undefined
      ) {
        res.status(400).json({
          error: 'galaxy_x, galaxy_y, galaxy_z, star_index, planet_index, species_id, position_x, position_y are required'
        });
        return;
      }

      const sample = await ecosystemService.createBiosample(req.user.userId, {
        galaxy_x: Number(body.galaxy_x),
        galaxy_y: Number(body.galaxy_y),
        galaxy_z: Number(body.galaxy_z),
        star_index: Number(body.star_index),
        planet_index: Number(body.planet_index),
        species_id: String(body.species_id),
        position_x: Number(body.position_x),
        position_y: Number(body.position_y)
      });
      res.status(201).json(sample);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to create biosample';
      res.status(400).json({ error: message });
    }
  }
);

router.get(
  '/biosamples/mine',
  authenticateToken,
  async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    try {
      if (!req.user) {
        res.status(401).json({ error: 'Unauthorized' });
        return;
      }

      const page = req.query.page ? parseInt(String(req.query.page), 10) : 1;
      const pageSize = req.query.pageSize ? parseInt(String(req.query.pageSize), 10) : 50;

      const samples = await ecosystemService.getUserBiosamples(req.user.userId, page, pageSize);
      res.status(200).json(samples);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to get biosamples';
      res.status(500).json({ error: message });
    }
  }
);

router.get(
  '/biosamples/:id',
  authenticateToken,
  async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    try {
      const sample = await ecosystemService.getBiosample(req.params.id);
      if (!sample) {
        res.status(404).json({ error: 'Biosample not found' });
        return;
      }
      res.status(200).json(sample);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to get biosample';
      res.status(500).json({ error: message });
    }
  }
);

router.post(
  '/biosamples/:id/analyze',
  authenticateToken,
  async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    try {
      const sample = await ecosystemService.analyzeBiosample(req.params.id);
      res.status(200).json(sample);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to analyze biosample';
      if (message.startsWith('Biosample not found')) {
        res.status(404).json({ error: message });
      } else {
        res.status(400).json({ error: message });
      }
    }
  }
);

export default router;
