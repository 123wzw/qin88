import type { Vector3 } from './types';

export class Vec3 implements Vector3 {
  public x: number;
  public y: number;
  public z: number;

  constructor(x: number = 0, y: number = 0, z: number = 0) {
    this.x = x;
    this.y = y;
    this.z = z;
  }

  static readonly ZERO = new Vec3(0, 0, 0);
  static readonly ONE = new Vec3(1, 1, 1);
  static readonly UNIT_X = new Vec3(1, 0, 0);
  static readonly UNIT_Y = new Vec3(0, 1, 0);
  static readonly UNIT_Z = new Vec3(0, 0, 1);

  static fromArray(arr: [number, number, number]): Vec3 {
    return new Vec3(arr[0], arr[1], arr[2]);
  }

  static fromObject(v: Vector3): Vec3 {
    return new Vec3(v.x, v.y, v.z);
  }

  add(v: Vector3): Vec3 {
    return new Vec3(this.x + v.x, this.y + v.y, this.z + v.z);
  }

  addInPlace(v: Vector3): this {
    this.x += v.x;
    this.y += v.y;
    this.z += v.z;
    return this;
  }

  subtract(v: Vector3): Vec3 {
    return new Vec3(this.x - v.x, this.y - v.y, this.z - v.z);
  }

  subtractInPlace(v: Vector3): this {
    this.x -= v.x;
    this.y -= v.y;
    this.z -= v.z;
    return this;
  }

  multiplyScalar(s: number): Vec3 {
    return new Vec3(this.x * s, this.y * s, this.z * s);
  }

  multiplyScalarInPlace(s: number): this {
    this.x *= s;
    this.y *= s;
    this.z *= s;
    return this;
  }

  multiply(v: Vector3): Vec3 {
    return new Vec3(this.x * v.x, this.y * v.y, this.z * v.z);
  }

  divideScalar(s: number): Vec3 {
    if (s === 0) {
      throw new Error('Cannot divide by zero');
    }
    return new Vec3(this.x / s, this.y / s, this.z / s);
  }

  divideScalarInPlace(s: number): this {
    if (s === 0) {
      throw new Error('Cannot divide by zero');
    }
    this.x /= s;
    this.y /= s;
    this.z /= s;
    return this;
  }

  dot(v: Vector3): number {
    return this.x * v.x + this.y * v.y + this.z * v.z;
  }

  cross(v: Vector3): Vec3 {
    return new Vec3(
      this.y * v.z - this.z * v.y,
      this.z * v.x - this.x * v.z,
      this.x * v.y - this.y * v.x
    );
  }

  crossInPlace(v: Vector3): this {
    const x = this.y * v.z - this.z * v.y;
    const y = this.z * v.x - this.x * v.z;
    const z = this.x * v.y - this.y * v.x;
    this.x = x;
    this.y = y;
    this.z = z;
    return this;
  }

  lengthSquared(): number {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }

  length(): number {
    return Math.sqrt(this.lengthSquared());
  }

  distanceTo(v: Vector3): number {
    const dx = this.x - v.x;
    const dy = this.y - v.y;
    const dz = this.z - v.z;
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
  }

  distanceSquaredTo(v: Vector3): number {
    const dx = this.x - v.x;
    const dy = this.y - v.y;
    const dz = this.z - v.z;
    return dx * dx + dy * dy + dz * dz;
  }

  normalize(): Vec3 {
    const len = this.length();
    if (len === 0) {
      return new Vec3(0, 0, 0);
    }
    return this.divideScalar(len);
  }

  normalizeInPlace(): this {
    const len = this.length();
    if (len === 0) {
      return this;
    }
    return this.divideScalarInPlace(len);
  }

  negate(): Vec3 {
    return new Vec3(-this.x, -this.y, -this.z);
  }

  negateInPlace(): this {
    this.x = -this.x;
    this.y = -this.y;
    this.z = -this.z;
    return this;
  }

  clamp(min: number, max: number): Vec3 {
    return new Vec3(
      Math.max(min, Math.min(max, this.x)),
      Math.max(min, Math.min(max, this.y)),
      Math.max(min, Math.min(max, this.z))
    );
  }

  lerp(v: Vector3, t: number): Vec3 {
    return new Vec3(
      this.x + (v.x - this.x) * t,
      this.y + (v.y - this.y) * t,
      this.z + (v.z - this.z) * t
    );
  }

  angleTo(v: Vector3): number {
    const dot = this.dot(v);
    const len1 = this.length();
    const len2 = new Vec3(v.x, v.y, v.z).length();
    if (len1 === 0 || len2 === 0) {
      return 0;
    }
    const cos = Math.max(-1, Math.min(1, dot / (len1 * len2)));
    return Math.acos(cos);
  }

  clone(): Vec3 {
    return new Vec3(this.x, this.y, this.z);
  }

  equals(v: Vector3, epsilon: number = 1e-10): boolean {
    return (
      Math.abs(this.x - v.x) <= epsilon &&
      Math.abs(this.y - v.y) <= epsilon &&
      Math.abs(this.z - v.z) <= epsilon
    );
  }

  toArray(): [number, number, number] {
    return [this.x, this.y, this.z];
  }

  toObject(): Vector3 {
    return { x: this.x, y: this.y, z: this.z };
  }

  toString(): string {
    return `Vec3(${this.x}, ${this.y}, ${this.z})`;
  }
}
