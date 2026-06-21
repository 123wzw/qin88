/**
 * 3D Simplex Noise 纯 TypeScript 实现
 * 基于 Stefan Gustavson 的经典实现，无外部依赖
 * 输出范围约为 [-1, 1]，空间相关性良好，用于地形、云、密度场等自然现象
 */
/**
 * SimplexNoise 类 - 可种子化的 3D Simplex 噪声生成器
 */
export declare class SimplexNoise {
    private perm;
    private permMod12;
    /** 3D 梯度向量（12 个方向 + 4 个重复以填充到 256） */
    private static readonly GRAD3;
    /** 3D 压缩因子 (sqrt(3) - 1) / 2 */
    private static readonly F3;
    /** 3D 解压缩因子 (3 - sqrt(3)) / 6 */
    private static readonly G3;
    constructor(seed?: number);
    /**
     * 点乘 - 梯度与距离向量
     */
    private dot;
    /**
     * 采样 3D Simplex Noise
     * @param xin X 坐标
     * @param yin Y 坐标
     * @param zin Z 坐标
     * @returns 噪声值，约在 [-1, 1] 区间
     */
    noise3D(xin: number, yin: number, zin: number): number;
    /**
     * 分形布朗运动（Fractal Brownian Motion）
     * 叠加多层噪声生成更丰富的自然纹理
     *
     * @param x X 坐标
     * @param y Y 坐标
     * @param z Z 坐标
     * @param octaves 叠加层数（通常 3-8）
     * @param persistence 振幅衰减率（通常 0.5）
     * @param lacunarity 频率倍增（通常 2.0）
     * @returns FBM 值，大致范围 [-1, 1]
     */
    fbm3D(x: number, y: number, z: number, octaves?: number, persistence?: number, lacunarity?: number): number;
    /**
     * 湍流（Ridged Multi-fractal）
     * 适合生成山脉、海岸线等尖锐特征
     */
    ridged3D(x: number, y: number, z: number, octaves?: number, persistence?: number, lacunarity?: number): number;
}
/**
 * 种子化创建 SimplexNoise 实例的工厂函数
 */
export declare function createSimplexNoise(seed: number): SimplexNoise;
