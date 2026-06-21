/**
 * 恒星生成器模块
 * 基于坐标种子确定性生成恒星，包括：
 * - OBAFGKM 光谱分类系统
 * - 质量、半径、光度、温度等物理参数（基于主序星模型）
 * - 宜居带计算
 * - 恒星演化阶段
 */
import type { Star, SpectralType, Coordinate3D } from './types';
/** 光谱类型在主序星中的概率分布（真实银河系近似） */
declare const SPECTRAL_TYPE_WEIGHTS: Record<SpectralType, number>;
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
declare const SPECTRAL_PARAMS: Record<SpectralType, SpectralTypeParams>;
/** 光谱类型数组（按温度从高到低） */
declare const SPECTRAL_TYPES: SpectralType[];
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
export declare function generateStar(galaxyCoord: Coordinate3D, galaxySeed: number, starIndex: number, position: Coordinate3D, radiusFraction: number, metallicityGradient: number, generatePlanets?: boolean): Star;
/**
 * 仅生成基本恒星信息（不包含行星），用于快速预览和列表视图
 */
export declare function generateStarBasic(galaxyCoord: Coordinate3D, galaxySeed: number, starIndex: number, position: Coordinate3D, radiusFraction: number, metallicityGradient: number): Star;
export { SPECTRAL_PARAMS, SPECTRAL_TYPES, SPECTRAL_TYPE_WEIGHTS };
