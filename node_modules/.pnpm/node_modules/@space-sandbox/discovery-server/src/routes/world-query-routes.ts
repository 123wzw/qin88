import { Router } from 'express';
import worldQueryService from '../services/world-query-service.js';
import { authenticateToken, type AuthenticatedRequest } from './auth-routes.js';
import type { Response } from 'express';

const router = Router();

router.get('/range', authenticateToken, async (_req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    const req = _req;
    const {
      minGalaxyX,
      maxGalaxyX,
      minGalaxyY,
      maxGalaxyY,
      minGalaxyZ,
      maxGalaxyZ
    } = req.query;

    if (
      minGalaxyX === undefined ||
      maxGalaxyX === undefined ||
      minGalaxyY === undefined ||
      maxGalaxyY === undefined ||
      minGalaxyZ === undefined ||
      maxGalaxyZ === undefined
    ) {
      res.status(400).json({
        error: 'minGalaxyX, maxGalaxyX, minGalaxyY, maxGalaxyY, minGalaxyZ, and maxGalaxyZ are required'
      });
      return;
    }

    const result = await worldQueryService.queryByRange({
      minGalaxyX: Number(minGalaxyX),
      maxGalaxyX: Number(maxGalaxyX),
      minGalaxyY: Number(minGalaxyY),
      maxGalaxyY: Number(maxGalaxyY),
      minGalaxyZ: Number(minGalaxyZ),
      maxGalaxyZ: Number(maxGalaxyZ)
    });

    res.status(200).json(result);
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Failed to query world';
    res.status(500).json({ error: message });
  }
});

router.get(
  '/galaxy/:galaxyX/:galaxyY/:galaxyZ/star/:starIndex',
  authenticateToken,
  async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    try {
      const { galaxyX, galaxyY, galaxyZ, starIndex } = req.params;

      const result = await worldQueryService.queryByStarSystem(
        Number(galaxyX),
        Number(galaxyY),
        Number(galaxyZ),
        Number(starIndex)
      );

      res.status(200).json(result);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to query star system';
      res.status(500).json({ error: message });
    }
  }
);

router.get(
  '/galaxy/:galaxyX/:galaxyY/:galaxyZ/star/:starIndex/planet/:planetIndex',
  authenticateToken,
  async (req: AuthenticatedRequest, res: Response): Promise<void> => {
    try {
      const { galaxyX, galaxyY, galaxyZ, starIndex, planetIndex } = req.params;

      const result = await worldQueryService.queryByPlanet(
        Number(galaxyX),
        Number(galaxyY),
        Number(galaxyZ),
        Number(starIndex),
        Number(planetIndex)
      );

      res.status(200).json(result);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to query planet';
      res.status(500).json({ error: message });
    }
  }
);

router.get(
  '/nearby',
  authenticateToken,
  async (_req: AuthenticatedRequest, res: Response): Promise<void> => {
    try {
      const req = _req;
      const { galaxy_x, galaxy_y, galaxy_z, radius = '1' } = req.query;

      if (galaxy_x === undefined || galaxy_y === undefined || galaxy_z === undefined) {
        res.status(400).json({
          error: 'galaxy_x, galaxy_y, and galaxy_z are required'
        });
        return;
      }

      const gx = Number(galaxy_x);
      const gy = Number(galaxy_y);
      const gz = Number(galaxy_z);
      const r = Number(radius);

      const result = await worldQueryService.queryByRange({
        minGalaxyX: gx - r,
        maxGalaxyX: gx + r,
        minGalaxyY: gy - r,
        maxGalaxyY: gy + r,
        minGalaxyZ: gz - r,
        maxGalaxyZ: gz + r
      });

      res.status(200).json(result);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to query nearby';
      res.status(500).json({ error: message });
    }
  }
);

export default router;
