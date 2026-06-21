/**
 * 地形生成器模块
 * 基于行星种子确定性生成行星表面地形：
 * - 使用 FBM Simplex Noise 生成高度图
 * - 生物群落分类（海洋/沙漠/森林/冰原/草原/山脉/冻原/丛林/火山）
 * - 温度和湿度模拟
 * - 矿产资源分布（基于地层和生物群落）
 */

import type {
  TerrainData,
  Biome,
  BiomeType,
  Resource,
  ResourceType,
  Coordinate2D,
  Planet,
} from './types';
import { SimplexNoise, createSimplexNoise } from './simplex-noise';
import { Mulberry32, mixSeeds, hashCoordinate3DWithSalt } from './hash';

const SALT_TERRAIN_HEIGHT = 0x48454947;
const SALT_TERRAIN_TEMP = 0x54454d50;
const SALT_TERRAIN_HUMID = 0x48554d49;
const SALT_TERRAIN_RES = 0x52455353;
const SALT_TERRAIN_BIOME = 0x42494f4d;

const ALL_BIOME_TYPES: BiomeType[] = [
  'ocean', 'desert', 'forest', 'ice', 'grassland',
  'mountain', 'tundra', 'jungle', 'volcanic'
];

const ALL_RESOURCE_TYPES: ResourceType[] = [
  'iron', 'copper', 'gold', 'diamond', 'uranium',
  'water', 'oil', 'crystal', 'titanium', 'silicon',
  'platinum', 'helium3'
];

interface BiomeAffinity {
  biome: BiomeType;
  resources: Partial<Record<ResourceType, number>>;
}

const BIOME_RESOURCE_AFFINITY: BiomeAffinity[] = [
  { biome: 'ocean', resources: { water: 1, oil: 0.9, helium3: 0.7, crystal: 0.4, gold: 0.2 } },
  { biome: 'desert', resources: { silicon: 0.9, iron: 0.6, uranium: 0.7, crystal: 0.5, oil: 0.3 } },
  { biome: 'forest', resources: { water: 0.7, iron: 0.6, copper: 0.7, oil: 0.4, crystal: 0.2 } },
  { biome: 'ice', resources: { water: 1, helium3: 0.8, crystal: 0.7, titanium: 0.3, platinum: 0.4 } },
  { biome: 'grassland', resources: { water: 0.5, iron: 0.4, copper: 0.3, silicon: 0.3, oil: 0.4 } },
  { biome: 'mountain', resources: { iron: 1, copper: 0.9, gold: 0.7, titanium: 0.8, platinum: 0.6, diamond: 0.8, uranium: 0.6, crystal: 0.7 } },
  { biome: 'tundra', resources: { water: 0.6, oil: 0.5, uranium: 0.4, crystal: 0.5, platinum: 0.3 } },
  { biome: 'jungle', resources: { water: 0.9, oil: 0.8, crystal: 0.3, gold: 0.5, iron: 0.3 } },
  { biome: 'volcanic', resources: { iron: 0.9, titanium: 1, uranium: 0.9, crystal: 0.9, platinum: 0.8, diamond: 0.9, gold: 0.6, silicon: 0.5 } }
];

function mod1(x: number): number {
  return x - Math.floor(x);
}

function sphericalIndexToUV(i: number, res: number): { u: number; v: number } {
  const y = Math.floor(i / res);
  const x = i - y * res;
  return {
    u: (x + 0.5) / res,
    v: (y + 0.5) / res
  };
}

function uvToSphereDirection(u: number, v: number): { x: number; y: number; z: number } {
  const theta = u * Math.PI * 2;
  const phi = (v - 0.5) * Math.PI;
  const cosPhi = Math.cos(phi);
  return {
    x: Math.cos(theta) * cosPhi,
    y: Math.sin(phi),
    z: Math.sin(theta) * cosPhi
  };
}

function mapBiomeIndexToType(idx: number): BiomeType {
  return ALL_BIOME_TYPES[Math.min(idx, ALL_BIOME_TYPES.length - 1)];
}

function mapTypeToBiomeIndex(type: BiomeType): number {
  const idx = ALL_BIOME_TYPES.indexOf(type);
  return idx < 0 ? 0 : idx;
}

/**
 * 基于高度、温度、湿度三参数分类生物群落
 */
function classifyBiome(
  height: number,
  temp: number,
  humidity: number,
  seaLevel: number
): BiomeType {
  if (height < seaLevel) return 'ocean';
  if (temp < 200) return 'ice';
  if (height > 0.75) {
    if (temp > 1000) return 'volcanic';
    return 'mountain';
  }
  if (height > 0.55) {
    if (temp < 260) return 'tundra';
    if (temp > 1000) return 'volcanic';
    return 'mountain';
  }
  if (temp > 500 || (temp > 373 && humidity < 0.35)) {
    return height < 0.65 ? 'volcanic' : 'mountain';
  }
  if (temp < 260) return height < 0.3 ? 'ice' : 'tundra';
  if (humidity < 0.25) return 'desert';
  if (humidity > 0.7) return temp > 295 ? 'jungle' : 'forest';
  if (humidity > 0.5) return temp > 285 ? 'forest' : 'grassland';
  return 'grassland';
}

function generateHeightMap(
  res: number,
  noise: SimplexNoise,
  rng: Mulberry32,
  planetType: string,
  seaLevel: number
): { height: Float32Array; maxElev: number; minElev: number } {
  const size = res * res;
  const height = new Float32Array(size);
  let maxElev = -Infinity;
  let minElev = Infinity;

  const freq = 1.5 + rng.range(0, 2);
  const power =
    planetType === 'ocean' ? 0.6 :
    planetType === 'desert' ? 0.9 :
    planetType === 'lava' || planetType === 'volcanic' ? 1.3 :
    planetType === 'ice' ? 0.7 : 1.0;

  for (let i = 0; i < size; i++) {
    const { u, v } = sphericalIndexToUV(i, res);
    const dir = uvToSphereDirection(u, v);
    const nx = dir.x * freq;
    const ny = dir.y * freq;
    const nz = dir.z * freq;

    let h = noise.fbm3D(nx, ny, nz, 6, 0.5, 2.0);
    const ridge = noise.ridged3D(nx * 1.5 + 10, ny * 1.5 + 10, nz * 1.5 + 10, 4, 0.55, 2.1);
    h = h * 0.7 + ridge * 0.3 * (planetType === 'mountain' ? 1.5 : 1.0);
    h = Math.pow(Math.max(-1, Math.min(1, h)), power) * 0.8;

    if (planetType === 'ocean') {
      h = h * 0.5 - 0.1;
    } else if (planetType === 'desert') {
      h = Math.max(seaLevel - 0.05, h * 0.8 + 0.05);
    } else if (planetType === 'ice') {
      h = h * 0.6 + 0.05;
    } else if (planetType === 'lava') {
      h = Math.max(seaLevel - 0.2, h * 0.9);
    }

    h = Math.max(-1, Math.min(1, h));
    height[i] = h;
    if (h > maxElev) maxElev = h;
    if (h < minElev) minElev = h;
  }

  return { height, maxElev, minElev };
}

function generateTemperatureMap(
  res: number,
  noise: SimplexNoise,
  rng: Mulberry32,
  planetTemp: number,
  heightMap: Float32Array,
  axialTilt: number
): Float32Array {
  const size = res * res;
  const tempMap = new Float32Array(size);
  const tiltFactor = Math.cos(axialTilt);
  const variance = rng.range(8, 25);

  for (let i = 0; i < size; i++) {
    const { u, v } = sphericalIndexToUV(i, res);
    const dir = uvToSphereDirection(u, v);
    const latFactor = (dir.y * tiltFactor + 1) * 0.5;
    const heightAdj = Math.max(0, heightMap[i]) * 20;

    const noiseT = noise.noise3D(dir.x * 3, dir.y * 3 + 20, dir.z * 3) * variance;
    const base = 180 + latFactor * (planetTemp - 180) * 1.6 + noiseT - heightAdj;
    tempMap[i] = Math.max(10, base);
  }
  return tempMap;
}

function generateHumidityMap(
  res: number,
  noise: SimplexNoise,
  rng: Mulberry32,
  tempMap: Float32Array,
  waterCoverage: number
): Float32Array {
  const size = res * res;
  const humMap = new Float32Array(size);
  const baseHum = 0.25 + waterCoverage * 0.5;

  for (let i = 0; i < size; i++) {
    const { u, v } = sphericalIndexToUV(i, res);
    const dir = uvToSphereDirection(u, v);
    let h = noise.fbm3D(dir.x * 2, dir.y * 2 + 50, dir.z * 2, 4, 0.6, 2.0);
    h = (h + 1) * 0.5;
    h = h * 0.6 + baseHum * 0.4;
    if (tempMap[i] > 450) h *= 0.2;
    if (tempMap[i] < 220) h *= 0.5;
    humMap[i] = Math.max(0, Math.min(1, h));
  }
  return humMap;
}

function classifyAndBuildBiomes(
  res: number,
  heightMap: Float32Array,
  tempMap: Float32Array,
  humMap: Float32Array,
  seaLevel: number,
  rng: Mulberry32
): { biomeMap: Uint8Array; biomes: Biome[] } {
  const size = res * res;
  const biomeMap = new Uint8Array(size);
  const biomeStats = new Map<BiomeType, { sumElev: number; sumTemp: number; sumHum: number; count: number; centers: Coordinate2D[] }>();

  for (let i = 0; i < size; i++) {
    const bt = classifyBiome(heightMap[i], tempMap[i], humMap[i], seaLevel);
    biomeMap[i] = mapTypeToBiomeIndex(bt);

    if (!biomeStats.has(bt)) {
      biomeStats.set(bt, { sumElev: 0, sumTemp: 0, sumHum: 0, count: 0, centers: [] });
    }
    const s = biomeStats.get(bt)!;
    s.sumElev += heightMap[i];
    s.sumTemp += tempMap[i];
    s.sumHum += humMap[i];
    s.count++;

    if (s.count % Math.max(1, Math.floor(size / 80)) === 0) {
      const { u, v } = sphericalIndexToUV(i, res);
      s.centers.push({ x: u, y: v });
    }
  }

  const biomes: Biome[] = [];
  biomeStats.forEach((s, type) => {
    if (s.count < 4) return;
    const avgElev = s.sumElev / s.count;
    const avgTemp = s.sumTemp / s.count;
    const avgHum = s.sumHum / s.count;
    const centerCount = Math.min(8, Math.max(1, Math.ceil(s.count / Math.max(1, size / 10))));
    for (let b = 0; b < centerCount && b < s.centers.length; b++) {
      const c = s.centers[b] || { x: rng.next(), y: rng.next() };
      biomes.push({
        type,
        center: { x: c.x, y: c.y },
        radius: rng.range(0.08, 0.5),
        elevation: avgElev,
        temperature: avgTemp,
        humidity: avgHum
      });
    }
  });

  return { biomeMap, biomes };
}

function generateResources(
  res: number,
  biomeMap: Uint8Array,
  heightMap: Float32Array,
  tempMap: Float32Array,
  rng: Mulberry32,
  planetType: string
): Resource[] {
  const resources: Resource[] = [];
  const abundanceBias =
    planetType === 'gas_giant' || planetType === 'ice_giant' ? 0.1 :
    planetType === 'terrestrial' ? 1.0 :
    planetType === 'ocean' ? 0.7 :
    planetType === 'lava' || planetType === 'volcanic' ? 1.4 :
    planetType === 'ice' ? 0.6 : 0.8;

  const resourceCount = rng.int(4, 10);
  const shuffledTypes = [...ALL_RESOURCE_TYPES].sort(() => rng.next() - 0.5);
  const chosenTypes = shuffledTypes.slice(0, resourceCount);

  for (const resType of chosenTypes) {
    let totalAffinity = 0;
    const locationWeights: number[] = [];
    for (let i = 0; i < biomeMap.length; i++) {
      const bType = mapBiomeIndexToType(biomeMap[i]);
      const aff = BIOME_RESOURCE_AFFINITY.find(b => b.biome === bType);
      const w = aff?.resources[resType] ?? 0;
      const heightBonus =
        (resType === 'gold' || resType === 'diamond' || resType === 'platinum' || resType === 'uranium')
          ? Math.max(0, heightMap[i] - 0.2)
          : resType === 'water'
            ? heightMap[i] < 0 ? 1.5 : Math.max(0, 0.6 - heightMap[i])
            : 1;
      locationWeights.push(w * heightBonus);
      totalAffinity += w * heightBonus;
    }

    if (totalAffinity < 1) continue;
    const abundance = Math.min(1, rng.range(0.02, 0.3) * abundanceBias * (totalAffinity / (biomeMap.length * 0.2)));
    const difficulty =
      (resType === 'diamond' || resType === 'uranium' || resType === 'platinum')
        ? rng.int(7, 10)
        : (resType === 'gold' || resType === 'helium3' || resType === 'crystal' || resType === 'titanium')
          ? rng.int(5, 9)
          : rng.int(1, 7);

    const locationCount = rng.int(3, 12);
    const locations: Coordinate2D[] = [];
    const maxIdx = biomeMap.length;
    for (let l = 0; l < locationCount; l++) {
      let pick = rng.next() * totalAffinity;
      let idx = 0;
      for (let j = 0; j < maxIdx; j++) {
        pick -= locationWeights[j];
        if (pick <= 0) { idx = j; break; }
      }
      const y = Math.floor(idx / res);
      const x = idx - y * res;
      locations.push({
        x: (x + rng.next()) / res,
        y: (y + rng.next()) / res
      });
    }

    resources.push({
      type: resType,
      abundance,
      locations,
      difficulty
    });
  }

  return resources;
}

/**
 * 主函数：生成完整的地形数据
 *
 * @param planet 行星数据（用于提取种子信息和类型参数）
 * @param resolution 高度图分辨率（每边采样点数，建议 64-256）
 */
export function generateTerrain(
  planet: Planet,
  resolution: number = 128
): TerrainData {
  const planetIdSeed = parseInt(planet.id.replace(/[^0-9a-f]/gi, '').slice(0, 8) || '0', 16) || 1;
  const baseSeed = planetIdSeed;

  const heightNoise = createSimplexNoise(mixSeeds(baseSeed, SALT_TERRAIN_HEIGHT));
  const tempNoise = createSimplexNoise(mixSeeds(baseSeed, SALT_TERRAIN_TEMP));
  const humidNoise = createSimplexNoise(mixSeeds(baseSeed, SALT_TERRAIN_HUMID));
  const resRng = new Mulberry32(mixSeeds(baseSeed, SALT_TERRAIN_RES));
  const biomeRng = new Mulberry32(mixSeeds(baseSeed, SALT_TERRAIN_BIOME));

  const res = Math.max(16, resolution);
  const seaLevel =
    planet.type === 'ocean' ? resRng.range(0.15, 0.35) :
    planet.type === 'terrestrial' ? resRng.range(-0.05, 0.1) :
    planet.type === 'desert' ? resRng.range(-0.4, -0.15) :
    planet.type === 'ice' ? resRng.range(-0.1, 0.15) :
    planet.type === 'lava' ? resRng.range(-0.3, -0.05) :
    resRng.range(-0.2, 0.1);

  const heightResult = generateHeightMap(res, heightNoise, resRng, planet.type, seaLevel);
  const tempMap = generateTemperatureMap(res, tempNoise, resRng, planet.surfaceTemperature, heightResult.height, planet.axialTilt);
  const humMap = generateHumidityMap(res, humidNoise, resRng, tempMap, planet.waterCoverage);
  const { biomeMap, biomes } = classifyAndBuildBiomes(
    res, heightResult.height, tempMap, humMap, seaLevel, biomeRng
  );
  const resources = generateResources(res, biomeMap, heightResult.height, tempMap, resRng, planet.type);

  return {
    resolution: res,
    heightMap: heightResult.height,
    temperatureMap: tempMap,
    humidityMap: humMap,
    biomeMap,
    biomes,
    resources,
    seaLevel,
    maxElevation: heightResult.maxElev,
    minElevation: heightResult.minElev,
  };
}

export { BIOME_RESOURCE_AFFINITY, ALL_BIOME_TYPES, ALL_RESOURCE_TYPES };
