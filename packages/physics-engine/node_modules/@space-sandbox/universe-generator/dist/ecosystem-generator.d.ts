/**
 * 生态系统生成器模块
 * 基于行星环境参数生成完整的生态系统，包括：
 * - 生物命名（科幻名 + 拉丁双名法）
 * - 物种生成（基于环境适应性）
 * - 食物链构建（生产者→初级消费者→次级消费者→顶级捕食者→分解者）
 * - Lotka-Volterra 种群动力学参数
 * - 承载力计算
 * - 生物样本生成
 */
import type { Planet, Species, Ecosystem, Biosample, TrophicLevel } from './types';
import { Mulberry32 } from './hash';
export declare function generateSpeciesName(rng: Mulberry32): string;
export declare function generateScientificName(rng: Mulberry32): string;
export declare function calculateCarryingCapacity(planet: Planet, species: Species): number;
export declare function generateSpecies(rng: Mulberry32, planet: Planet, index: number, role: TrophicLevel): Species;
export declare function generateEcosystem(planet: Planet): Ecosystem | null;
export declare function generateBiosample(species: Species, planetId: string, playerId: string): Biosample;
