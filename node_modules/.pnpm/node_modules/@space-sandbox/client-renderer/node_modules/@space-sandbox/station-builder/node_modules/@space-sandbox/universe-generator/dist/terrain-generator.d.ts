/**
 * 地形生成器模块
 * 基于行星种子确定性生成行星表面地形：
 * - 使用 FBM Simplex Noise 生成高度图
 * - 生物群落分类（海洋/沙漠/森林/冰原/草原/山脉/冻原/丛林/火山）
 * - 温度和湿度模拟
 * - 矿产资源分布（基于地层和生物群落）
 */
import type { TerrainData, BiomeType, ResourceType, Planet } from './types';
declare const ALL_BIOME_TYPES: BiomeType[];
declare const ALL_RESOURCE_TYPES: ResourceType[];
interface BiomeAffinity {
    biome: BiomeType;
    resources: Partial<Record<ResourceType, number>>;
}
declare const BIOME_RESOURCE_AFFINITY: BiomeAffinity[];
/**
 * 主函数：生成完整的地形数据
 *
 * @param planet 行星数据（用于提取种子信息和类型参数）
 * @param resolution 高度图分辨率（每边采样点数，建议 64-256）
 */
export declare function generateTerrain(planet: Planet, resolution?: number): TerrainData;
export { BIOME_RESOURCE_AFFINITY, ALL_BIOME_TYPES, ALL_RESOURCE_TYPES };
