/**
 * 确定性哈希函数模块
 * 基于 3D 整数坐标生成确定性种子值，确保相同坐标总是生成相同内容
 */
import type { Coordinate3D } from './types';
/**
 * Mulberry32 伪随机数生成器
 * 基于 32 位种子的快速、高质量 PRNG
 * 状态占用小，统计性质良好
 */
export declare class Mulberry32 {
    private state;
    constructor(seed: number);
    /** 生成下一个 32 位无符号整数 */
    nextUint(): number;
    /** 生成 [0, 1) 区间的浮点随机数 */
    next(): number;
    /** 生成 [min, max) 区间的浮点随机数 */
    range(min: number, max: number): number;
    /** 生成 [min, max] 区间的整数随机数 */
    int(min: number, max: number): number;
    /** 从数组中随机选择一个元素 */
    pick<T>(arr: T[]): T;
    /** 加权随机选择（权重为正数数组） */
    weightedPick<T>(items: T[], weights: number[]): T;
    /** 生成随机布尔值 */
    boolean(probability?: number): boolean;
}
/**
 * 3D 坐标确定性哈希 - FNV-1a 变体
 * 将 (x, y, z) 整数坐标映射到 32 位无符号种子值
 * 雪崩效应良好，相邻坐标产生完全不同的种子
 */
export declare function hash3D(x: number, y: number, z: number): number;
/**
 * 额外盐值哈希 - 在坐标基础上添加额外种子
 * 用于同一坐标下不同类别的随机化（如：恒星 vs 行星 vs 地形）
 */
export declare function hash3DWithSalt(x: number, y: number, z: number, salt: number): number;
/** 从 Coordinate3D 对象创建种子 */
export declare function hashCoordinate3D(coord: Coordinate3D): number;
/** 从 Coordinate3D + 盐值创建种子 */
export declare function hashCoordinate3DWithSalt(coord: Coordinate3D, salt: number): number;
/** 混合两个种子值 */
export declare function mixSeeds(a: number, b: number): number;
/** 从种子创建 PRNG 实例 */
export declare function createRng(seed: number): Mulberry32;
/** 从 3D 坐标直接创建 PRNG */
export declare function createRngFrom3D(x: number, y: number, z: number): Mulberry32;
