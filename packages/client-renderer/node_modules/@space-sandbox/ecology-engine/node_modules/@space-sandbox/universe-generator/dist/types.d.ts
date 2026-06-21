/**
 * 宇宙生成模块类型定义
 * 包含星系、恒星、行星、地形、生物群落等核心数据结构
 */
/** 3D 空间坐标 */
export interface Coordinate3D {
    x: number;
    y: number;
    z: number;
}
/** 2D 平面坐标 */
export interface Coordinate2D {
    x: number;
    y: number;
}
/** 光谱类型：O B A F G K M（从热到冷） */
export type SpectralType = 'O' | 'B' | 'A' | 'F' | 'G' | 'K' | 'M';
/** 生物群落类型 */
export type BiomeType = 'ocean' | 'desert' | 'forest' | 'ice' | 'grassland' | 'mountain' | 'tundra' | 'jungle' | 'volcanic';
/** 资源类型 */
export type ResourceType = 'iron' | 'copper' | 'gold' | 'diamond' | 'uranium' | 'water' | 'oil' | 'crystal' | 'titanium' | 'silicon' | 'platinum' | 'helium3';
/** 资源分布数据 */
export interface Resource {
    type: ResourceType;
    /** 丰度 0-1 */
    abundance: number;
    /** 分布位置（表面坐标列表） */
    locations: Coordinate2D[];
    /** 开采难度 1-10 */
    difficulty: number;
}
/** 生物群落区域 */
export interface Biome {
    type: BiomeType;
    /** 区域中心 2D 坐标（纬度/经度或 UV 映射） */
    center: Coordinate2D;
    /** 区域半径（弧度 0-PI） */
    radius: number;
    /** 平均海拔高度（-1 到 1，0 为海平面） */
    elevation: number;
    /** 平均温度（开尔文） */
    temperature: number;
    /** 平均湿度 0-1 */
    humidity: number;
}
/** 地形数据 - 基于 2D 网格采样 */
export interface TerrainData {
    /** 分辨率（每边采样数） */
    resolution: number;
    /** 高度图 -1 到 1，0 为海平面 */
    heightMap: Float32Array;
    /** 温度图（开尔文） */
    temperatureMap: Float32Array;
    /** 湿度图 0-1 */
    humidityMap: Float32Array;
    /** 每个采样点的生物群落索引 */
    biomeMap: Uint8Array;
    /** 生物群落区域列表 */
    biomes: Biome[];
    /** 资源分布列表 */
    resources: Resource[];
    /** 海平面高度（-1 到 1） */
    seaLevel: number;
    /** 最高海拔 */
    maxElevation: number;
    /** 最低海拔 */
    minElevation: number;
}
/** 开普勒轨道参数 */
export interface KeplerOrbit {
    /** 半长轴（天文单位 AU） */
    semiMajorAxis: number;
    /** 偏心率 0-1 */
    eccentricity: number;
    /** 轨道倾角（弧度） */
    inclination: number;
    /** 升交点赤经（弧度） */
    longitudeOfAscendingNode: number;
    /** 近心点幅角（弧度） */
    argumentOfPeriapsis: number;
    /** 初始真近点角（弧度） */
    trueAnomaly: number;
    /** 轨道周期（地球年） */
    orbitalPeriod: number;
}
/** 行星类型 */
export type PlanetType = 'rocky' | 'terrestrial' | 'ocean' | 'desert' | 'ice' | 'gas_giant' | 'ice_giant' | 'lava' | 'carbon';
/** 行星大气成分 */
export interface Atmosphere {
    /** 大气压（地球大气压倍数） */
    pressure: number;
    /** 主要气体成分及百分比 */
    composition: Record<string, number>;
    /** 是否有温室效应 */
    greenhouseEffect: boolean;
    /** 温室效应强度系数 */
    greenhouseFactor: number;
}
/** 卫星（月球） */
export interface Moon {
    id: string;
    name: string;
    /** 半径（公里） */
    radius: number;
    /** 质量（地球质量倍数） */
    mass: number;
    /** 轨道参数 */
    orbit: KeplerOrbit;
    /** 是否有潮汐锁定 */
    tidallyLocked: boolean;
}
/** 行星 */
export interface Planet {
    id: string;
    name: string;
    /** 行星类型 */
    type: PlanetType;
    /** 序号（距离恒星的第几个行星） */
    order: number;
    /** 半径（公里，地球半径=6371） */
    radius: number;
    /** 质量（地球质量倍数） */
    mass: number;
    /** 密度（克/立方厘米） */
    density: number;
    /** 表面重力（地球重力倍数） */
    gravity: number;
    /** 自转周期（地球日） */
    rotationPeriod: number;
    /** 轴倾角（弧度） */
    axialTilt: number;
    /** 轨道参数 */
    orbit: KeplerOrbit;
    /** 平均表面温度（开尔文） */
    surfaceTemperature: number;
    /** 大气数据 */
    atmosphere: Atmosphere | null;
    /** 水覆盖率 0-1 */
    waterCoverage: number;
    /** 宜居带评分 0-1 */
    habitabilityScore: number;
    /** 卫星列表 */
    moons: Moon[];
    /** 是否有行星环 */
    hasRings: boolean;
    /** 行星环反射率 0-1 */
    ringAlbedo: number;
    /** 地形数据（可选，按需生成） */
    terrain?: TerrainData;
    /** 生态系统（可选，按需生成） */
    ecosystem?: Ecosystem;
}
/** 恒星演化阶段 */
export type StellarEvolution = 'protostar' | 'main_sequence' | 'red_giant' | 'supergiant' | 'white_dwarf' | 'neutron_star' | 'black_hole';
/** 恒星 */
export interface Star {
    id: string;
    name: string;
    /** 相对于星系中心的偏移坐标（秒差距） */
    position: Coordinate3D;
    /** 光谱类型 */
    spectralType: SpectralType;
    /** 光谱子类型 0-9 */
    spectralSubtype: number;
    /** 光度等级 I-V (I=超巨星, V=主序星) */
    luminosityClass: string;
    /** 恒星演化阶段 */
    evolution: StellarEvolution;
    /** 质量（太阳质量倍数） */
    mass: number;
    /** 半径（太阳半径倍数） */
    radius: number;
    /** 光度（太阳光度倍数） */
    luminosity: number;
    /** 表面温度（开尔文） */
    temperature: number;
    /** 年龄（十亿年） */
    age: number;
    /** 预估寿命（十亿年） */
    lifespan: number;
    /** 金属丰度 [Fe/H] */
    metallicity: number;
    /** B-V 色指数 */
    bvColorIndex: number;
    /** 行星系统 */
    planets: Planet[];
    /** 宜居带内半径（AU） */
    habitableZoneInner: number;
    /** 宜居带外半径（AU） */
    habitableZoneOuter: number;
    /** 逃逸速度（公里/秒） */
    escapeVelocity: number;
}
/** 星系旋臂结构 */
export interface GalaxyArm {
    id: string;
    /** 旋臂名称 */
    name: string;
    /** 起始角度（弧度） */
    startAngle: number;
    /** 缠绕紧密程度（每千秒差距角度变化） */
    windingPitch: number;
    /** 厚度（秒差距） */
    thickness: number;
    /** 恒星密度系数 */
    densityFactor: number;
}
/** 星系类型 */
export type GalaxyType = 'spiral' | 'barred_spiral' | 'elliptical' | 'lenticular' | 'irregular';
/** 星系 */
export interface Galaxy {
    id: string;
    name: string;
    /** 宇宙坐标（百万秒差距 Mpc） */
    coordinate: Coordinate3D;
    /** 星系类型 */
    type: GalaxyType;
    /** 星系哈勃分类子类 */
    hubbleSubtype: string;
    /** 半径（秒差距 pc） */
    radius: number;
    /** 厚度（秒差距 pc，盘状星系） */
    thickness: number;
    /** 恒星总数 */
    starCount: number;
    /** 恒星列表 */
    stars: Star[];
    /** 旋臂结构（螺旋星系） */
    arms: GalaxyArm[];
    /** 中心黑洞质量（太阳质量倍数） */
    centralBlackHoleMass: number;
    /** 红移 */
    redshift: number;
    /** 距离观测者（百万秒差距） */
    distance: number;
    /** 视星等 */
    apparentMagnitude: number;
    /** 绝对星等 */
    absoluteMagnitude: number;
    /** 恒星形成率（每年太阳质量） */
    starFormationRate: number;
    /** 金属丰度梯度（每千秒差距 [Fe/H]） */
    metallicityGradient: number;
}
/** 营养级 */
export type TrophicLevel = 'producer' | 'primary_consumer' | 'secondary_consumer' | 'apex_predator' | 'decomposer';
/** 气候带 */
export type ClimateZone = 'polar' | 'tundra' | 'temperate' | 'subtropical' | 'tropical' | 'desert' | 'mountain';
/** 适应特征 */
export type AdaptationTrait = 'cold_resistant' | 'heat_resistant' | 'high_oxygen' | 'low_oxygen' | 'aquatic' | 'aerial' | 'nocturnal' | 'camouflage' | 'venomous' | 'fast_metabolism' | 'slow_metabolism' | 'radiation_resistant';
/** 物种角色 */
export type SpeciesRole = 'prey' | 'predator' | 'both';
/** 物种 */
export interface Species {
    id: string;
    name: string;
    scientificName: string;
    trophicLevel: TrophicLevel;
    role: SpeciesRole;
    climatePreference: ClimateZone;
    adaptations: AdaptationTrait[];
    basePopulation: number;
    carryingCapacityFactor: number;
    growthRate: number;
    predationRate: number;
    predatorEfficiency: number;
    predatorMortality: number;
    preyPreference: string[];
    bodySize: 'micro' | 'small' | 'medium' | 'large' | 'giant';
    hasMedicinalValue: boolean;
    medicinalProperties?: string[];
    rarity: 'common' | 'uncommon' | 'rare' | 'endangered' | 'extinct';
    description: string;
}
/** 种群快照 */
export interface PopulationSnapshot {
    speciesId: string;
    population: number;
    timestamp: number;
}
/** 生态系统事件 */
export interface EcosystemEvent {
    id: string;
    type: 'introduction' | 'extinction' | 'population_boom' | 'population_collapse' | 'invasion' | 'hunting' | 'natural_disaster';
    timestamp: number;
    speciesId?: string;
    description: string;
    causedBy?: string;
}
/** 生物样本分析结果 */
export interface BiosampleAnalysis {
    speciesName: string;
    scientificName: string;
    trophicLevel: TrophicLevel;
    adaptations: AdaptationTrait[];
    hasMedicinalValue: boolean;
    medicinalProperties: string[];
    geneticDiversity: number;
    recommendedAction: 'preserve' | 'study' | 'harvest' | 'quarantine';
    notes: string;
}
/** 生物样本 */
export interface Biosample {
    id: string;
    speciesId: string;
    planetId: string;
    collectedBy: string;
    collectedAt: number;
    analysisStatus: 'pending' | 'analyzing' | 'complete' | 'failed';
    analysisProgress: number;
    analysis?: BiosampleAnalysis;
    location: {
        x: number;
        y: number;
    };
}
/** 生态系统 */
export interface Ecosystem {
    planetId: string;
    species: Species[];
    populations: Record<string, number>;
    history: PopulationSnapshot[];
    carryingCapacity: Record<string, number>;
    environmentParams: {
        temperature: number;
        precipitation: number;
        oxygenLevel: number;
        biodiversityIndex: number;
        stability: number;
    };
    introducedSpecies: string[];
    lastUpdateTime: number;
    isBalanced: boolean;
    events: EcosystemEvent[];
}
