/**
 * 星系生成器模块
 * 基于 3D 坐标确定性生成星系，包含：
 * - 螺旋/椭圆/不规则星系形态
 * - 旋臂结构生成
 * - 100-1000 颗恒星的空间分布
 * - 金属丰度梯度
 * - 中心黑洞参数
 */

import type { Galaxy, GalaxyType, GalaxyArm, Coordinate3D, Star } from './types';
import { hashCoordinate3D, createRng, mixSeeds, hash3DWithSalt, Mulberry32 } from './hash';
import { generateStar, generateStarBasic } from './star-generator';

const SALT_GALAXY_NAME = 0x47414c58;
const SALT_GALAXY_STRUCT = 0x53545255;
const SALT_GALAXY_ARMS = 0x41524d53;
const SALT_GALAXY_STARS = 0x53545253;

const GALAXY_NAME_PREFIXES = [
  'Andromeda', 'Milky', 'Triangulum', 'Whirlpool', 'Sombrero',
  'Pinwheel', 'Cartwheel', 'Tadpole', 'Medusa', 'Eye of Sauron',
  'Cigar', 'Fireworks', 'Butterfly', 'Needle', 'Comet',
  'NGC', 'M', 'IC', 'UGC', 'ESO', 'VV', 'Arp', 'Haro', 'Markarian'
];

const GALAXY_NAME_SUFFIXES = [
  'A', 'B', 'C', 'D', 'I', 'II', 'III', 'IV', 'V',
  'Major', 'Minor', 'Nebula', 'Cloud', 'Cluster', 'Stream',
  'East', 'West', 'North', 'South', 'Prime'
];

const GALAXY_TYPES: GalaxyType[] = [
  'spiral', 'spiral', 'spiral', 'spiral',
  'barred_spiral', 'barred_spiral', 'barred_spiral',
  'elliptical', 'elliptical',
  'lenticular', 'irregular'
];

const GALAXY_TYPE_WEIGHTS = [30, 30, 30, 30, 18, 18, 18, 15, 15, 8, 7];

function generateGalaxyName(rng: Mulberry32): string {
  const mode = rng.int(0, 2);
  switch (mode) {
    case 0:
      return `${rng.pick(GALAXY_NAME_PREFIXES)} ${rng.int(1, 9999)}`;
    case 1:
      return `${rng.pick(GALAXY_NAME_PREFIXES)} ${rng.pick(GALAXY_NAME_SUFFIXES)}`;
    default:
      return `${rng.pick(GALAXY_NAME_PREFIXES)}-${rng.int(100, 9999)}${rng.pick(GALAXY_NAME_SUFFIXES)}`;
  }
}

function getHubbleSubtype(type: GalaxyType, rng: Mulberry32): string {
  switch (type) {
    case 'spiral':
      return `S${rng.weightedPick(['a', 'b', 'c', 'd'], [25, 30, 30, 15])}`;
    case 'barred_spiral':
      return `SB${rng.weightedPick(['a', 'b', 'c', 'd'], [20, 30, 35, 15])}`;
    case 'elliptical':
      return `E${rng.int(0, 7)}`;
    case 'lenticular':
      return rng.boolean(0.5) ? 'S0' : 'SB0';
    case 'irregular':
      return rng.weightedPick(['Irr I', 'Irr II', 'dIrr'], [45, 25, 30]);
  }
}

function generateArms(rng: Mulberry32, type: GalaxyType): GalaxyArm[] {
  if (type !== 'spiral' && type !== 'barred_spiral') return [];
  const armCount = type === 'barred_spiral' ? rng.int(2, 4) : rng.int(2, 5);
  const arms: GalaxyArm[] = [];
  const armNames = ['Norma', 'Scutum-Centaurus', 'Sagittarius', 'Orion', 'Perseus', 'Outer'];
  for (let i = 0; i < armCount; i++) {
    const seed = mixSeeds(SALT_GALAXY_ARMS, i * 0x9e3779b1);
    const armRng = new Mulberry32(seed);
    arms.push({
      id: `ARM-${seed.toString(16).toUpperCase().padStart(8, '0')}`,
      name: i < armNames.length ? armNames[i] : `Arm-${i + 1}`,
      startAngle: (i / armCount) * Math.PI * 2 + rng.range(-0.2, 0.2),
      windingPitch: rng.range(0.2, 0.45),
      thickness: rng.range(200, 800),
      densityFactor: rng.range(0.8, 1.2),
    });
  }
  return arms;
}

/**
 * 在圆盘结构中生成恒星位置（带旋臂调制）
 */
function generateDiskPosition(
  rng: Mulberry32,
  radius: number,
  thickness: number,
  arms: GalaxyArm[],
  hasBar: boolean,
  barLength: number
): { position: Coordinate3D; radiusFraction: number } {
  const t = Math.pow(rng.next(), 0.7);
  const baseR = t * radius;

  let finalR = baseR;
  let angle = rng.next() * Math.PI * 2;

  if (arms.length > 0 && finalR > radius * 0.05) {
    let minDist = Infinity;
    let bestArmAngle = angle;
    for (const arm of arms) {
      const rFactor = Math.min(1, finalR / radius);
      const armAngle = arm.startAngle + (finalR / 1000) * arm.windingPitch;
      const delta = ((angle - armAngle) % (Math.PI * 2) + Math.PI * 3) % (Math.PI * 2) - Math.PI;
      const dist = Math.abs(delta) * (1 - 0.3 * arm.densityFactor);
      if (dist < minDist) {
        minDist = dist;
        bestArmAngle = armAngle;
      }
    }
    if (rng.boolean(0.65)) {
      angle = bestArmAngle + rng.range(-0.3, 0.3) * (1 - 0.5 * t);
    }
  }

  if (hasBar && finalR < barLength) {
    const barAngle = Math.PI * 0.25;
    if (rng.boolean(0.8)) {
      const barT = rng.range(-1, 1);
      const barDist = Math.abs(barT) * barLength;
      angle = barAngle + (rng.next() - 0.5) * 0.3;
      finalR = barDist + rng.range(-80, 80);
    }
  }

  finalR = Math.max(20, finalR);

  const maxThickness = thickness * (1 - 0.6 * (finalR / radius));
  const z =
    (rng.next() - 0.5) * 2 * maxThickness *
    Math.exp(-Math.pow(finalR / (radius * 0.5), 2));

  return {
    position: {
      x: Math.cos(angle) * finalR,
      y: z,
      z: Math.sin(angle) * finalR,
    },
    radiusFraction: finalR / radius,
  };
}

/**
 * 椭圆星系位置生成（各向同性球体分布）
 */
function generateEllipticalPosition(
  rng: Mulberry32,
  radius: number,
  aspectRatio: number
): { position: Coordinate3D; radiusFraction: number } {
  const theta = rng.range(0, Math.PI * 2);
  const phi = Math.acos(2 * rng.next() - 1);
  const t = Math.pow(rng.next(), 0.6);
  const r = t * radius;

  const x = r * Math.sin(phi) * Math.cos(theta);
  const y = r * Math.cos(phi) * aspectRatio;
  const z = r * Math.sin(phi) * Math.sin(theta);

  const radialDist = Math.sqrt(x * x + y * y + z * z);
  return {
    position: { x, y, z },
    radiusFraction: radialDist / radius,
  };
}

/**
 * 不规则星系位置生成
 */
function generateIrregularPosition(
  rng: Mulberry32,
  radius: number,
  thickness: number
): { position: Coordinate3D; radiusFraction: number } {
  const t = Math.pow(rng.next(), 0.55);
  const r = t * radius;
  const theta = rng.range(0, Math.PI * 2);
  const phi = Math.acos(2 * rng.next() - 1);
  const warp = Math.sin(t * 6 + rng.next() * 2) * radius * 0.15;

  const x = r * Math.sin(phi) * Math.cos(theta) + warp * Math.cos(theta * 2);
  const y = r * Math.cos(phi) * thickness / radius * (1 + 0.3 * Math.sin(t * 5));
  const z = r * Math.sin(phi) * Math.sin(theta) + warp * Math.sin(theta * 2);

  const radialDist = Math.sqrt(x * x + y * y + z * z);
  return {
    position: { x, y, z },
    radiusFraction: Math.min(1, radialDist / radius),
  };
}

/**
 * 主函数：根据 3D 坐标生成完整星系
 *
 * @param coordinate 星系宇宙坐标（Mpc）
 * @param generateStars 是否生成完整恒星数据（否则仅生成元数据）
 * @param starLimit 恒星生成上限（默认生成 100-1000）
 */
export function generateGalaxy(
  coordinate: Coordinate3D,
  generateStars: boolean = true,
  starLimit?: number
): Galaxy {
  const baseSeed = hashCoordinate3D(coordinate);
  const mainRng = createRng(baseSeed);
  const nameRng = createRng(mixSeeds(baseSeed, SALT_GALAXY_NAME));
  const structRng = createRng(mixSeeds(baseSeed, SALT_GALAXY_STRUCT));
  const starsRng = createRng(mixSeeds(baseSeed, SALT_GALAXY_STARS));

  const name = generateGalaxyName(nameRng);
  const type: GalaxyType = structRng.weightedPick(GALAXY_TYPES, GALAXY_TYPE_WEIGHTS);
  const hubbleSubtype = getHubbleSubtype(type, structRng);

  const isDwarf = structRng.boolean(0.35);
  const baseRadius = structRng.range(8000, 45000);
  const radius = isDwarf ? structRng.range(500, 4000) : baseRadius;
  const thickness =
    type === 'elliptical'
      ? radius * structRng.range(0.3, 1.0)
      : type === 'irregular'
        ? radius * structRng.range(0.3, 0.7)
        : radius * structRng.range(0.04, 0.12);

  const baseStarCount = Math.floor(
    Math.pow(radius / 1000, 1.5) * structRng.range(80, 120)
  );
  const rawStarCount = Math.max(
    100,
    Math.min(1000, isDwarf ? Math.floor(baseStarCount * 0.3) : baseStarCount)
  );
  const starCount = starLimit !== undefined ? Math.min(rawStarCount, starLimit) : rawStarCount;

  const hasBar = type === 'barred_spiral';
  const barLength = hasBar ? radius * structRng.range(0.15, 0.35) : 0;
  const ellipticalAspect = type === 'elliptical' ? structRng.range(0.35, 1.0) : 1;

  const arms = generateArms(structRng, type);

  const redshift = Math.sqrt(
    coordinate.x * coordinate.x +
    coordinate.y * coordinate.y +
    coordinate.z * coordinate.z
  ) * 0.00007;
  const distanceMpc = redshift / 0.00007;
  const absMag =
    -15 - Math.log10(starCount + 1) * 2 - structRng.range(0, 3);
  const appMag = absMag + 5 * Math.log10(distanceMpc * 1e6 / 10);

  const sfr =
    (type === 'irregular' ? 3 : type === 'elliptical' ? 0.1 : 1.5) *
    (starCount / 1000) *
    structRng.range(0.5, 2);

  const metallicityGradient = structRng.range(0.03, 0.08);
  const centralBHMass =
    Math.pow(10, structRng.range(6, 9)) * (starCount / 500) * structRng.range(0.5, 2);

  const stars: Star[] = [];
  if (generateStars) {
    for (let i = 0; i < starCount; i++) {
      const starRng = new Mulberry32(mixSeeds(baseSeed, i * 2654435761));
      let posData: { position: Coordinate3D; radiusFraction: number };

      switch (type) {
        case 'elliptical':
          posData = generateEllipticalPosition(starRng, radius, ellipticalAspect);
          break;
        case 'irregular':
          posData = generateIrregularPosition(starRng, radius, thickness);
          break;
        default:
          posData = generateDiskPosition(starRng, radius, thickness, arms, hasBar, barLength);
      }

      const star = generateStar(
        coordinate,
        baseSeed,
        i,
        posData.position,
        posData.radiusFraction,
        metallicityGradient,
        true
      );
      stars.push(star);
    }
  }

  return {
    id: `GALAXY-${baseSeed.toString(16).toUpperCase().padStart(8, '0')}`,
    name,
    coordinate: { x: coordinate.x, y: coordinate.y, z: coordinate.z },
    type,
    hubbleSubtype,
    radius,
    thickness,
    starCount,
    stars,
    arms,
    centralBlackHoleMass: centralBHMass,
    redshift,
    distance: distanceMpc,
    apparentMagnitude: appMag,
    absoluteMagnitude: absMag,
    starFormationRate: sfr,
    metallicityGradient,
  };
}

/**
 * 仅生成星系元数据（不含恒星），用于快速浏览
 */
export function generateGalaxyMeta(coordinate: Coordinate3D): Galaxy {
  return generateGalaxy(coordinate, false);
}

/**
 * 懒加载恒星生成器 - 返回指定索引的恒星
 */
export function getGalaxyStarAt(
  galaxy: Galaxy,
  starIndex: number
): Star | null {
  if (starIndex < 0 || starIndex >= galaxy.starCount) return null;
  const coordSeed = hashCoordinate3D(galaxy.coordinate);
  const starRng = new Mulberry32(mixSeeds(coordSeed, starIndex * 2654435761));

  let posData: { position: Coordinate3D; radiusFraction: number };
  switch (galaxy.type) {
    case 'elliptical': {
      const aspect =
        galaxy.thickness > 0
          ? Math.min(1, galaxy.thickness / galaxy.radius)
          : 0.5;
      posData = generateEllipticalPosition(starRng, galaxy.radius, aspect);
      break;
    }
    case 'irregular':
      posData = generateIrregularPosition(starRng, galaxy.radius, galaxy.thickness);
      break;
    default: {
      const hasBar = galaxy.type === 'barred_spiral';
      const barLen = hasBar ? galaxy.radius * 0.25 : 0;
      posData = generateDiskPosition(
        starRng,
        galaxy.radius,
        galaxy.thickness,
        galaxy.arms,
        hasBar,
        barLen
      );
    }
  }

  return generateStar(
    galaxy.coordinate,
    coordSeed,
    starIndex,
    posData.position,
    posData.radiusFraction,
    galaxy.metallicityGradient,
    true
  );
}
