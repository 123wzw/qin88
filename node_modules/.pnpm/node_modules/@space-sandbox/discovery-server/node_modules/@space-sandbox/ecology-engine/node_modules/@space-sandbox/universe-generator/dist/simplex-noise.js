/**
 * 3D Simplex Noise 纯 TypeScript 实现
 * 基于 Stefan Gustavson 的经典实现，无外部依赖
 * 输出范围约为 [-1, 1]，空间相关性良好，用于地形、云、密度场等自然现象
 */
/**
 * SimplexNoise 类 - 可种子化的 3D Simplex 噪声生成器
 */
export class SimplexNoise {
    perm;
    permMod12;
    /** 3D 梯度向量（12 个方向 + 4 个重复以填充到 256） */
    static GRAD3 = [
        [1, 1, 0], [-1, 1, 0], [1, -1, 0], [-1, -1, 0],
        [1, 0, 1], [-1, 0, 1], [1, 0, -1], [-1, 0, -1],
        [0, 1, 1], [0, -1, 1], [0, 1, -1], [0, -1, -1]
    ];
    /** 3D 压缩因子 (sqrt(3) - 1) / 2 */
    static F3 = 1.0 / 3.0;
    /** 3D 解压缩因子 (3 - sqrt(3)) / 6 */
    static G3 = 1.0 / 6.0;
    constructor(seed = 1337) {
        const p = new Uint8Array(256);
        for (let i = 0; i < 256; i++) {
            p[i] = i;
        }
        let s = seed >>> 0;
        for (let i = 255; i > 0; i--) {
            s = (s * 1664525 + 1013904223) >>> 0;
            const j = s % (i + 1);
            const tmp = p[i];
            p[i] = p[j];
            p[j] = tmp;
        }
        this.perm = new Uint8Array(512);
        this.permMod12 = new Uint8Array(512);
        for (let i = 0; i < 512; i++) {
            this.perm[i] = p[i & 255];
            this.permMod12[i] = this.perm[i] % 12;
        }
    }
    /**
     * 点乘 - 梯度与距离向量
     */
    dot(g, x, y, z) {
        return g[0] * x + g[1] * y + g[2] * z;
    }
    /**
     * 采样 3D Simplex Noise
     * @param xin X 坐标
     * @param yin Y 坐标
     * @param zin Z 坐标
     * @returns 噪声值，约在 [-1, 1] 区间
     */
    noise3D(xin, yin, zin) {
        const F3 = SimplexNoise.F3;
        const G3 = SimplexNoise.G3;
        let n0, n1, n2, n3;
        const s = (xin + yin + zin) * F3;
        const i = Math.floor(xin + s);
        const j = Math.floor(yin + s);
        const k = Math.floor(zin + s);
        const t = (i + j + k) * G3;
        const X0 = i - t;
        const Y0 = j - t;
        const Z0 = k - t;
        const x0 = xin - X0;
        const y0 = yin - Y0;
        const z0 = zin - Z0;
        let i1, j1, k1;
        let i2, j2, k2;
        if (x0 >= y0) {
            if (y0 >= z0) {
                i1 = 1;
                j1 = 0;
                k1 = 0;
                i2 = 1;
                j2 = 1;
                k2 = 0;
            }
            else if (x0 >= z0) {
                i1 = 1;
                j1 = 0;
                k1 = 0;
                i2 = 1;
                j2 = 0;
                k2 = 1;
            }
            else {
                i1 = 0;
                j1 = 0;
                k1 = 1;
                i2 = 1;
                j2 = 0;
                k2 = 1;
            }
        }
        else {
            if (y0 < z0) {
                i1 = 0;
                j1 = 0;
                k1 = 1;
                i2 = 0;
                j2 = 1;
                k2 = 1;
            }
            else if (x0 < z0) {
                i1 = 0;
                j1 = 1;
                k1 = 0;
                i2 = 0;
                j2 = 1;
                k2 = 1;
            }
            else {
                i1 = 0;
                j1 = 1;
                k1 = 0;
                i2 = 1;
                j2 = 1;
                k2 = 0;
            }
        }
        const x1 = x0 - i1 + G3;
        const y1 = y0 - j1 + G3;
        const z1 = z0 - k1 + G3;
        const x2 = x0 - i2 + 2.0 * G3;
        const y2 = y0 - j2 + 2.0 * G3;
        const z2 = z0 - k2 + 2.0 * G3;
        const x3 = x0 - 1.0 + 3.0 * G3;
        const y3 = y0 - 1.0 + 3.0 * G3;
        const z3 = z0 - 1.0 + 3.0 * G3;
        const ii = i & 255;
        const jj = j & 255;
        const kk = k & 255;
        const gi0 = this.permMod12[ii + this.perm[jj + this.perm[kk]]];
        const gi1 = this.permMod12[ii + i1 + this.perm[jj + j1 + this.perm[kk + k1]]];
        const gi2 = this.permMod12[ii + i2 + this.perm[jj + j2 + this.perm[kk + k2]]];
        const gi3 = this.permMod12[ii + 1 + this.perm[jj + 1 + this.perm[kk + 1]]];
        let t0 = 0.6 - x0 * x0 - y0 * y0 - z0 * z0;
        if (t0 < 0) {
            n0 = 0.0;
        }
        else {
            t0 *= t0;
            n0 = t0 * t0 * this.dot(SimplexNoise.GRAD3[gi0], x0, y0, z0);
        }
        let t1 = 0.6 - x1 * x1 - y1 * y1 - z1 * z1;
        if (t1 < 0) {
            n1 = 0.0;
        }
        else {
            t1 *= t1;
            n1 = t1 * t1 * this.dot(SimplexNoise.GRAD3[gi1], x1, y1, z1);
        }
        let t2 = 0.6 - x2 * x2 - y2 * y2 - z2 * z2;
        if (t2 < 0) {
            n2 = 0.0;
        }
        else {
            t2 *= t2;
            n2 = t2 * t2 * this.dot(SimplexNoise.GRAD3[gi2], x2, y2, z2);
        }
        let t3 = 0.6 - x3 * x3 - y3 * y3 - z3 * z3;
        if (t3 < 0) {
            n3 = 0.0;
        }
        else {
            t3 *= t3;
            n3 = t3 * t3 * this.dot(SimplexNoise.GRAD3[gi3], x3, y3, z3);
        }
        return 32.0 * (n0 + n1 + n2 + n3);
    }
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
    fbm3D(x, y, z, octaves = 6, persistence = 0.5, lacunarity = 2.0) {
        let value = 0.0;
        let amplitude = 1.0;
        let frequency = 1.0;
        let maxValue = 0.0;
        for (let i = 0; i < octaves; i++) {
            value += this.noise3D(x * frequency, y * frequency, z * frequency) * amplitude;
            maxValue += amplitude;
            amplitude *= persistence;
            frequency *= lacunarity;
        }
        return value / maxValue;
    }
    /**
     * 湍流（Ridged Multi-fractal）
     * 适合生成山脉、海岸线等尖锐特征
     */
    ridged3D(x, y, z, octaves = 6, persistence = 0.5, lacunarity = 2.0) {
        let value = 0.0;
        let amplitude = 1.0;
        let frequency = 1.0;
        let maxValue = 0.0;
        for (let i = 0; i < octaves; i++) {
            const n = 1.0 - Math.abs(this.noise3D(x * frequency, y * frequency, z * frequency));
            value += n * n * amplitude;
            maxValue += amplitude;
            amplitude *= persistence;
            frequency *= lacunarity;
        }
        return (value / maxValue) * 2.0 - 1.0;
    }
}
/**
 * 种子化创建 SimplexNoise 实例的工厂函数
 */
export function createSimplexNoise(seed) {
    return new SimplexNoise(seed);
}
//# sourceMappingURL=simplex-noise.js.map