/**
 * 行星系统生成器模块
 * 基于恒星种子生成完整的行星系统，包括：
 * - 开普勒轨道参数（半长轴、偏心率、倾角等）
 * - 行星类型（岩石/气态/冰巨/海洋等）
 * - 物理参数（质量、半径、温度、大气等）
 * - 卫星系统
 * - 宜居带评估
 */
import type { Planet, Star } from './types';
import { Mulberry32 } from './hash';
/**
 * 主函数：根据恒星生成完整行星系统
 */
export declare function generatePlanetarySystem(starSeed: number, star: Star, systemRng: Mulberry32): Planet[];
