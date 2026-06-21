/**
 * 星系生成器模块
 * 基于 3D 坐标确定性生成星系，包含：
 * - 螺旋/椭圆/不规则星系形态
 * - 旋臂结构生成
 * - 100-1000 颗恒星的空间分布
 * - 金属丰度梯度
 * - 中心黑洞参数
 */
import type { Galaxy, Coordinate3D, Star } from './types';
/**
 * 主函数：根据 3D 坐标生成完整星系
 *
 * @param coordinate 星系宇宙坐标（Mpc）
 * @param generateStars 是否生成完整恒星数据（否则仅生成元数据）
 * @param starLimit 恒星生成上限（默认生成 100-1000）
 */
export declare function generateGalaxy(coordinate: Coordinate3D, generateStars?: boolean, starLimit?: number): Galaxy;
/**
 * 仅生成星系元数据（不含恒星），用于快速浏览
 */
export declare function generateGalaxyMeta(coordinate: Coordinate3D): Galaxy;
/**
 * 懒加载恒星生成器 - 返回指定索引的恒星
 */
export declare function getGalaxyStarAt(galaxy: Galaxy, starIndex: number): Star | null;
