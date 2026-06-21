/**
 * 恒星生成器模块
 * 基于坐标种子确定性生成恒星，包括：
 * - OBAFGKM 光谱分类系统
 * - 质量、半径、光度、温度等物理参数（基于主序星模型）
 * - 宜居带计算
 * - 恒星演化阶段
 */

import type {
  Star,
  SpectralType,
  StellarEvolution,
  Coordinate3D,
  Planet,
} from './types';
import { hashCoordinate3DWithSalt, createRng, Mulberry32, mixSeeds } from './hash';
import { generatePlanetarySystem } from './planet-generator';

/** 盐值常量 - 区分不同类型的随机数生成 */
const SALT_STAR_CORE = 0x53544152;
const SALT_STAR_POSITION = 0x504f5349;
const SALT_STAR_NAME = 0x4e414d45;

/** 光谱类型在主序星中的概率分布（真实银河系近似） */
const SPECTRAL_TYPE_WEIGHTS: Record<SpectralType, number> = {
  O: 0.00003,
  B: 0.13,
  A: 0.6,
  F: 3.0,
  G: 7.0,
  K: 12.0,
  M: 77.0,
};

/** 光谱类型物理参数范围（主序星，基于观测数据） */
interface SpectralTypeParams {
  minMass: number;
  maxMass: number;
  minRadius: number;
  maxRadius: number;
  minTemp: number;
  maxTemp: number;
  minLuminosity: number;
  maxLuminosity: number;
  minBV: number;
  maxBV: number;
  color: string;
}

const SPECTRAL_PARAMS: Record<SpectralType, SpectralTypeParams> = {
  O: {
    minMass: 16, maxMass: 150,
    minRadius: 6.6, maxRadius: 100,
    minTemp: 30000, maxTemp: 52000,
    minLuminosity: 30000, maxLuminosity: 1000000,
    minBV: -0.33, maxBV: -0.3,
    color: '#9bb0ff',
  },
  B: {
    minMass: 2.1, maxMass: 16,
    minRadius: 1.8, maxRadius: 6.6,
    minTemp: 10000, maxTemp: 30000,
    minLuminosity: 25, maxLuminosity: 30000,
    minBV: -0.3, maxBV: -0.02,
    color: '#aabfff',
  },
  A: {
    minMass: 1.4, maxMass: 2.1,
    minRadius: 1.4, maxRadius: 1.8,
    minTemp: 7500, maxTemp: 10000,
    minLuminosity: 5, maxLuminosity: 25,
    minBV: -0.02, maxBV: 0.3,
    color: '#cad7ff',
  },
  F: {
    minMass: 1.04, maxMass: 1.4,
    minRadius: 1.15, maxRadius: 1.4,
    minTemp: 6000, maxTemp: 7500,
    minLuminosity: 1.5, maxLuminosity: 5,
    minBV: 0.3, maxBV: 0.58,
    color: '#f8f7ff',
  },
  G: {
    minMass: 0.8, maxMass: 1.04,
    minRadius: 0.96, maxRadius: 1.15,
    minTemp: 5200, maxTemp: 6000,
    minLuminosity: 0.6, maxLuminosity: 1.5,
    minBV: 0.58, maxBV: 0.81,
    color: '#fff4ea',
  },
  K: {
    minMass: 0.45, maxMass: 0.8,
    minRadius: 0.7, maxRadius: 0.96,
    minTemp: 3700, maxTemp: 5200,
    minLuminosity: 0.08, maxLuminosity: 0.6,
    minBV: 0.81, maxBV: 1.4,
    color: '#ffcc6f',
  },
  M: {
    minMass: 0.08, maxMass: 0.45,
    minRadius: 0.1, maxRadius: 0.7,
    minTemp: 2400, maxTemp: 3700,
    minLuminosity: 0.0001, maxLuminosity: 0.08,
    minBV: 1.4, maxBV: 2.0,
    color: '#ff2440',
  },
};

/** 光谱类型数组（按温度从高到低） */
const SPECTRAL_TYPES: SpectralType[] = ['O', 'B', 'A', 'F', 'G', 'K', 'M'];

/** 恒星名称前缀 */
const STAR_PREFIXES = [
  'Alpha', 'Beta', 'Gamma', 'Delta', 'Epsilon', 'Zeta', 'Eta', 'Theta',
  'Iota', 'Kappa', 'Lambda', 'Mu', 'Nu', 'Xi', 'Omicron', 'Pi',
  'Rho', 'Sigma', 'Tau', 'Upsilon', 'Phi', 'Chi', 'Psi', 'Omega',
  'Nova', 'Sirius', 'Vega', 'Altair', 'Rigel', 'Deneb', 'Polaris',
  'Antares', 'Arcturus', 'Aldebaran', 'Betelgeuse', 'Capella',
  'Proxima', 'Kepler', 'Tau', 'Luyten', 'Barnard', 'Ross', 'Wolf',
  'HD', 'Gliese', 'TRAPPIST', 'TOI', 'KOI', 'WASP', 'HAT'
];

/** 恒星名称后缀 */
const STAR_SUFFIXES = [
  'Major', 'Minor', 'Prime', 'Secundus', 'Tertius', 'Quartus',
  'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X',
  'A', 'B', 'C', 'D', 'E', 'F', 'a', 'b', 'c', 'd', 'e'
];

/**
 * 计算恒星主序寿命（十亿年）
 * 基于质量-光度关系近似
 */
function calculateMainSequenceLifespan(mass: number, luminosity: number): number {
  return 10 * (mass / luminosity);
}

/**
 * 计算宜居带范围（AU）
 * 基于 Kopparapu 等人 (2013) 的保守估计近似
 */
function calculateHabitableZone(luminosity: number): { inner: number; outer: number } {
  const inner = Math.sqrt(luminosity / 1.1);
  const outer = Math.sqrt(luminosity / 0.53);
  return { inner, outer };
}

/**
 * 计算逃逸速度（公里/秒）
 * v_esc = sqrt(2 * G * M / R)
 */
function calculateEscapeVelocity(mass: number, radius: number): number {
  const G = 6.674e-11;
  const solarMassKg = 1.989e30;
  const solarRadiusM = 6.957e8;
  const m = mass * solarMassKg;
  const r = radius * solarRadiusM;
  return Math.sqrt(2 * G * m / r) / 1000;
}

/**
 * 生成恒星 ID（确定性）
 */
function generateStarId(galaxySeed: number, starIndex: number): string {
  const seed = mixSeeds(galaxySeed, starIndex * 2654435761);
  return `STAR-${seed.toString(16).toUpperCase().padStart(8, '0')}-${starIndex.toString().padStart(5, '0')}`;
}

/**
 * 生成恒星名称（确定性伪随机组合）
 */
function generateStarName(rng: Mulberry32, index: number): string {
  const useNumeric = rng.boolean(0.6);
  if (useNumeric) {
    const prefix = rng.pick(STAR_PREFIXES);
    const num = rng.int(1, 9999);
    if (rng.boolean(0.3)) {
      return `${prefix}-${num} ${rng.pick(STAR_SUFFIXES)}`;
    }
    return `${prefix}-${num}`;
  } else {
    const prefix = rng.pick(STAR_PREFIXES);
    const suffix = rng.pick(STAR_SUFFIXES);
    if (rng.boolean(0.2)) {
      return `${prefix} ${suffix} ${rng.int(1, 9)}`;
    }
    return `${prefix} ${suffix}`;
  }
}

/**
 * 选择光谱类型（基于银河系真实概率分布加权）
 */
function selectSpectralType(rng: Mulberry32): SpectralType {
  const weights = SPECTRAL_TYPES.map(t => SPECTRAL_TYPE_WEIGHTS[t]);
  return rng.weightedPick(SPECTRAL_TYPES, weights);
}

/**
 * 主序列恒星生成
 * 基于光谱类型在合理物理范围内生成参数
 */
function generateMainSequenceStar(
  rng: Mulberry32,
  spectralType: SpectralType,
  position: Coordinate3D,
  id: string,
  name: string,
  metallicity: number
): Star {
  const params = SPECTRAL_PARAMS[spectralType];

  const t = rng.next();
  const mass = params.minMass + (params.maxMass - params.minMass) * t;

  const massRatio = (mass - params.minMass) / Math.max(params.maxMass - params.minMass, 0.0001);
  const radiusT = Math.pow(rng.range(0.8, 1.2), 1) * massRatio;
  const radius = params.minRadius + (params.maxRadius - params.minRadius) * Math.min(1, Math.max(0, radiusT));

  const tempT = 0.3 + 0.7 * massRatio;
  const temperature = params.minTemp + (params.maxTemp - params.minTemp) * tempT * rng.range(0.95, 1.05);

  const massPower = spectralType === 'O' || spectralType === 'B'
    ? rng.range(3.0, 4.0)
    : spectralType === 'A' || spectralType === 'F'
      ? rng.range(3.5, 4.5)
      : rng.range(2.5, 4.0);
  const luminosity = Math.pow(mass, massPower) * rng.range(0.9, 1.1);
  const clampedLuminosity = Math.min(params.maxLuminosity, Math.max(params.minLuminosity, luminosity));

  const bvColorIndex = params.minBV + (params.maxBV - params.minBV) * (1 - massRatio);

  const spectralSubtype = Math.floor((1 - massRatio) * 10);

  const ageRange = calculateMainSequenceLifespan(mass, clampedLuminosity);
  const age = ageRange * rng.range(0.01, 0.9);

  const lifespan = ageRange;

  const { inner: hzInner, outer: hzOuter } = calculateHabitableZone(clampedLuminosity);
  const escapeVelocity = calculateEscapeVelocity(mass, radius);

  return {
    id,
    name,
    position,
    spectralType,
    spectralSubtype,
    luminosityClass: 'V',
    evolution: 'main_sequence',
    mass,
    radius,
    luminosity: clampedLuminosity,
    temperature,
    age,
    lifespan,
    metallicity,
    bvColorIndex,
    planets: [],
    habitableZoneInner: hzInner,
    habitableZoneOuter: hzOuter,
    escapeVelocity,
  };
}

/**
 * 基于星系中的位置决定是否生成演化后的恒星
 * 返回演化阶段
 */
function selectEvolutionStage(
  rng: Mulberry32,
  spectralType: SpectralType,
  starAge: number,
  lifespan: number
): StellarEvolution {
  const ageRatio = starAge / lifespan;

  if (ageRatio > 0.98) {
    if (spectralType === 'O' || spectralType === 'B') {
      return rng.boolean(0.7) ? 'neutron_star' : 'black_hole';
    }
    return 'white_dwarf';
  }

  if (ageRatio > 0.85) {
    if (spectralType === 'O' || spectralType === 'B') {
      return rng.boolean(0.5) ? 'supergiant' : 'red_giant';
    }
    return 'red_giant';
  }

  if (ageRatio < 0.01) {
    return 'protostar';
  }

  return 'main_sequence';
}

/**
 * 根据演化阶段调整恒星参数
 */
function applyEvolutionModifications(star: Star, rng: Mulberry32): Star {
  switch (star.evolution) {
    case 'protostar':
      star.radius *= rng.range(2, 4);
      star.luminosity *= rng.range(2, 5);
      star.temperature *= rng.range(0.5, 0.7);
      star.luminosityClass = 'I';
      break;
    case 'red_giant':
      star.radius *= rng.range(20, 100);
      star.luminosity *= rng.range(100, 1000);
      star.temperature *= rng.range(0.4, 0.6);
      star.luminosityClass = 'III';
      break;
    case 'supergiant':
      star.radius *= rng.range(100, 500);
      star.luminosity *= rng.range(1000, 10000);
      star.temperature *= rng.range(0.5, 0.8);
      star.luminosityClass = 'Ia';
      break;
    case 'white_dwarf':
      star.radius = rng.range(0.008, 0.02);
      star.mass = Math.min(1.44, star.mass * rng.range(0.5, 0.8));
      star.luminosity = rng.range(0.0001, 0.01);
      star.temperature = rng.range(8000, 100000);
      star.luminosityClass = 'D';
      break;
    case 'neutron_star':
      star.radius = rng.range(1.4e-5, 1.8e-5);
      star.mass = rng.range(1.1, 2.01);
      star.luminosity = rng.range(0.000001, 0.001);
      star.temperature = rng.range(600000, 1000000);
      star.luminosityClass = 'Neutron';
      break;
    case 'black_hole':
      star.radius = 2.95 * star.mass * 696340 / 1000;
      star.temperature = rng.range(1e-9, 1e-7);
      star.luminosity = 0;
      star.luminosityClass = 'BH';
      break;
  }

  const { inner: hzInner, outer: hzOuter } = calculateHabitableZone(Math.max(star.luminosity, 0.000001));
  star.habitableZoneInner = hzInner;
  star.habitableZoneOuter = hzOuter;
  star.escapeVelocity = calculateEscapeVelocity(star.mass, star.radius);

  return star;
}

/**
 * 根据星系半径位置计算金属丰度梯度效应
 */
function calculateMetallicity(radiusFraction: number, baseGradient: number): number {
  return -baseGradient * radiusFraction + rngRangeNormal(radiusFraction);
}

function rngRangeNormal(fraction: number): number {
  return (Math.sin(fraction * 1000) + Math.cos(fraction * 777)) * 0.1;
}

/**
 * 主函数：根据坐标 + 索引生成一颗恒星
 *
 * @param galaxyCoord 星系坐标
 * @param galaxySeed  星系种子
 * @param starIndex   恒星在星系中的索引
 * @param position    恒星相对于星系中心的位置
 * @param radiusFraction 距离星系中心的归一化距离（0-1）
 * @param metallicityGradient 星系金属丰度梯度
 * @param generatePlanets 是否生成行星系统
 */
export function generateStar(
  galaxyCoord: Coordinate3D,
  galaxySeed: number,
  starIndex: number,
  position: Coordinate3D,
  radiusFraction: number,
  metallicityGradient: number,
  generatePlanets: boolean = true
): Star {
  const starSeed = mixSeeds(
    mixSeeds(galaxySeed, starIndex * 0x9e3779b1),
    hashCoordinate3DWithSalt(position, SALT_STAR_CORE)
  );
  const rng = createRng(starSeed);

  const positionRng = createRng(mixSeeds(starSeed, SALT_STAR_POSITION));
  void positionRng;

  const nameRng = createRng(mixSeeds(starSeed, SALT_STAR_NAME));
  const id = generateStarId(galaxySeed, starIndex);
  const name = generateStarName(nameRng, starIndex);

  const spectralType = selectSpectralType(rng);
  const metallicity = calculateMetallicity(radiusFraction, metallicityGradient);

  let star = generateMainSequenceStar(rng, spectralType, position, id, name, metallicity);

  const evolution = selectEvolutionStage(rng, spectralType, star.age, star.lifespan);
  if (evolution !== 'main_sequence') {
    star.evolution = evolution;
    star = applyEvolutionModifications(star, rng);
  }

  const hasPlanets = generatePlanets &&
    star.evolution === 'main_sequence' &&
    rng.boolean(0.75) &&
    star.mass > 0.08;

  if (hasPlanets) {
    star.planets = generatePlanetarySystem(starSeed, star, rng);
  }

  return star;
}

/**
 * 仅生成基本恒星信息（不包含行星），用于快速预览和列表视图
 */
export function generateStarBasic(
  galaxyCoord: Coordinate3D,
  galaxySeed: number,
  starIndex: number,
  position: Coordinate3D,
  radiusFraction: number,
  metallicityGradient: number
): Star {
  return generateStar(galaxyCoord, galaxySeed, starIndex, position, radiusFraction, metallicityGradient, false);
}

export { SPECTRAL_PARAMS, SPECTRAL_TYPES, SPECTRAL_TYPE_WEIGHTS };
