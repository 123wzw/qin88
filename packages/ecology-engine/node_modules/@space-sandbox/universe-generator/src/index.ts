/**
 * 宇宙生成模块统一导出
 * 包含所有类型、工具类和生成器
 */

export * from './types';

export {
  Mulberry32,
  hash3D,
  hash3DWithSalt,
  hashCoordinate3D,
  hashCoordinate3DWithSalt,
  mixSeeds,
  createRng,
  createRngFrom3D
} from './hash';

export {
  SimplexNoise,
  createSimplexNoise
} from './simplex-noise';

export {
  generateStar,
  generateStarBasic,
  SPECTRAL_PARAMS,
  SPECTRAL_TYPES,
  SPECTRAL_TYPE_WEIGHTS
} from './star-generator';

export {
  generateGalaxy,
  generateGalaxyMeta,
  getGalaxyStarAt
} from './galaxy-generator';

export {
  generatePlanetarySystem
} from './planet-generator';

export {
  generateTerrain,
  BIOME_RESOURCE_AFFINITY,
  ALL_BIOME_TYPES,
  ALL_RESOURCE_TYPES
} from './terrain-generator';

export {
  generateSpeciesName,
  generateScientificName,
  generateSpecies,
  generateEcosystem,
  calculateCarryingCapacity,
  generateBiosample,
} from './ecosystem-generator';
