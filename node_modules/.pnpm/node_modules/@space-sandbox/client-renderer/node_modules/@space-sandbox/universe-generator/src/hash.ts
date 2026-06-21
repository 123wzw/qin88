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
export class Mulberry32 {
  private state: number;

  constructor(seed: number) {
    this.state = seed >>> 0;
  }

  /** 生成下一个 32 位无符号整数 */
  nextUint(): number {
    this.state = (this.state + 0x6d2b79f5) >>> 0;
    let t = this.state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0);
  }

  /** 生成 [0, 1) 区间的浮点随机数 */
  next(): number {
    return this.nextUint() / 4294967296;
  }

  /** 生成 [min, max) 区间的浮点随机数 */
  range(min: number, max: number): number {
    return min + this.next() * (max - min);
  }

  /** 生成 [min, max] 区间的整数随机数 */
  int(min: number, max: number): number {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(this.next() * (max - min + 1)) + min;
  }

  /** 从数组中随机选择一个元素 */
  pick<T>(arr: T[]): T {
    return arr[this.int(0, arr.length - 1)];
  }

  /** 加权随机选择（权重为正数数组） */
  weightedPick<T>(items: T[], weights: number[]): T {
    const total = weights.reduce((sum, w) => sum + w, 0);
    let r = this.next() * total;
    for (let i = 0; i < items.length; i++) {
      r -= weights[i];
      if (r <= 0) return items[i];
    }
    return items[items.length - 1];
  }

  /** 生成随机布尔值 */
  boolean(probability: number = 0.5): boolean {
    return this.next() < probability;
  }
}

/**
 * 3D 坐标确定性哈希 - FNV-1a 变体
 * 将 (x, y, z) 整数坐标映射到 32 位无符号种子值
 * 雪崩效应良好，相邻坐标产生完全不同的种子
 */
export function hash3D(x: number, y: number, z: number): number {
  let h = 0x811c9dc5;

  h ^= (x | 0);
  h = Math.imul(h, 0x01000193);
  h ^= ((x >>> 8) | 0);
  h = Math.imul(h, 0x01000193);
  h ^= ((x >>> 16) | 0);
  h = Math.imul(h, 0x01000193);
  h ^= ((x >>> 24) | 0);
  h = Math.imul(h, 0x01000193);

  h ^= (y | 0);
  h = Math.imul(h, 0x01000193);
  h ^= ((y >>> 8) | 0);
  h = Math.imul(h, 0x01000193);
  h ^= ((y >>> 16) | 0);
  h = Math.imul(h, 0x01000193);
  h ^= ((y >>> 24) | 0);
  h = Math.imul(h, 0x01000193);

  h ^= (z | 0);
  h = Math.imul(h, 0x01000193);
  h ^= ((z >>> 8) | 0);
  h = Math.imul(h, 0x01000193);
  h ^= ((z >>> 16) | 0);
  h = Math.imul(h, 0x01000193);
  h ^= ((z >>> 24) | 0);
  h = Math.imul(h, 0x01000193);

  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;

  return h >>> 0;
}

/**
 * 额外盐值哈希 - 在坐标基础上添加额外种子
 * 用于同一坐标下不同类别的随机化（如：恒星 vs 行星 vs 地形）
 */
export function hash3DWithSalt(x: number, y: number, z: number, salt: number): number {
  const base = hash3D(x, y, z);
  let h = base;
  h ^= salt;
  h = Math.imul(h, 0x01000193);
  h ^= ((salt >>> 8) | 0);
  h = Math.imul(h, 0x01000193);
  h ^= ((salt >>> 16) | 0);
  h = Math.imul(h, 0x01000193);
  h ^= ((salt >>> 24) | 0);
  h = Math.imul(h, 0x01000193);
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return h >>> 0;
}

/** 从 Coordinate3D 对象创建种子 */
export function hashCoordinate3D(coord: Coordinate3D): number {
  return hash3D(Math.floor(coord.x), Math.floor(coord.y), Math.floor(coord.z));
}

/** 从 Coordinate3D + 盐值创建种子 */
export function hashCoordinate3DWithSalt(coord: Coordinate3D, salt: number): number {
  return hash3DWithSalt(Math.floor(coord.x), Math.floor(coord.y), Math.floor(coord.z), salt);
}

/** 混合两个种子值 */
export function mixSeeds(a: number, b: number): number {
  let h = 0x811c9dc5;
  h ^= a;
  h = Math.imul(h, 0x01000193);
  h ^= b;
  h = Math.imul(h, 0x01000193);
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return h >>> 0;
}

/** 从种子创建 PRNG 实例 */
export function createRng(seed: number): Mulberry32 {
  return new Mulberry32(seed);
}

/** 从 3D 坐标直接创建 PRNG */
export function createRngFrom3D(x: number, y: number, z: number): Mulberry32 {
  return new Mulberry32(hash3D(x, y, z));
}
