export class Vec3 {
    x;
    y;
    z;
    constructor(x = 0, y = 0, z = 0) {
        this.x = x;
        this.y = y;
        this.z = z;
    }
    static ZERO = new Vec3(0, 0, 0);
    static ONE = new Vec3(1, 1, 1);
    static UNIT_X = new Vec3(1, 0, 0);
    static UNIT_Y = new Vec3(0, 1, 0);
    static UNIT_Z = new Vec3(0, 0, 1);
    static fromArray(arr) {
        return new Vec3(arr[0], arr[1], arr[2]);
    }
    static fromObject(v) {
        return new Vec3(v.x, v.y, v.z);
    }
    add(v) {
        return new Vec3(this.x + v.x, this.y + v.y, this.z + v.z);
    }
    addInPlace(v) {
        this.x += v.x;
        this.y += v.y;
        this.z += v.z;
        return this;
    }
    subtract(v) {
        return new Vec3(this.x - v.x, this.y - v.y, this.z - v.z);
    }
    subtractInPlace(v) {
        this.x -= v.x;
        this.y -= v.y;
        this.z -= v.z;
        return this;
    }
    multiplyScalar(s) {
        return new Vec3(this.x * s, this.y * s, this.z * s);
    }
    multiplyScalarInPlace(s) {
        this.x *= s;
        this.y *= s;
        this.z *= s;
        return this;
    }
    multiply(v) {
        return new Vec3(this.x * v.x, this.y * v.y, this.z * v.z);
    }
    divideScalar(s) {
        if (s === 0) {
            throw new Error('Cannot divide by zero');
        }
        return new Vec3(this.x / s, this.y / s, this.z / s);
    }
    divideScalarInPlace(s) {
        if (s === 0) {
            throw new Error('Cannot divide by zero');
        }
        this.x /= s;
        this.y /= s;
        this.z /= s;
        return this;
    }
    dot(v) {
        return this.x * v.x + this.y * v.y + this.z * v.z;
    }
    cross(v) {
        return new Vec3(this.y * v.z - this.z * v.y, this.z * v.x - this.x * v.z, this.x * v.y - this.y * v.x);
    }
    crossInPlace(v) {
        const x = this.y * v.z - this.z * v.y;
        const y = this.z * v.x - this.x * v.z;
        const z = this.x * v.y - this.y * v.x;
        this.x = x;
        this.y = y;
        this.z = z;
        return this;
    }
    lengthSquared() {
        return this.x * this.x + this.y * this.y + this.z * this.z;
    }
    length() {
        return Math.sqrt(this.lengthSquared());
    }
    distanceTo(v) {
        const dx = this.x - v.x;
        const dy = this.y - v.y;
        const dz = this.z - v.z;
        return Math.sqrt(dx * dx + dy * dy + dz * dz);
    }
    distanceSquaredTo(v) {
        const dx = this.x - v.x;
        const dy = this.y - v.y;
        const dz = this.z - v.z;
        return dx * dx + dy * dy + dz * dz;
    }
    normalize() {
        const len = this.length();
        if (len === 0) {
            return new Vec3(0, 0, 0);
        }
        return this.divideScalar(len);
    }
    normalizeInPlace() {
        const len = this.length();
        if (len === 0) {
            return this;
        }
        return this.divideScalarInPlace(len);
    }
    negate() {
        return new Vec3(-this.x, -this.y, -this.z);
    }
    negateInPlace() {
        this.x = -this.x;
        this.y = -this.y;
        this.z = -this.z;
        return this;
    }
    clamp(min, max) {
        return new Vec3(Math.max(min, Math.min(max, this.x)), Math.max(min, Math.min(max, this.y)), Math.max(min, Math.min(max, this.z)));
    }
    lerp(v, t) {
        return new Vec3(this.x + (v.x - this.x) * t, this.y + (v.y - this.y) * t, this.z + (v.z - this.z) * t);
    }
    angleTo(v) {
        const dot = this.dot(v);
        const len1 = this.length();
        const len2 = new Vec3(v.x, v.y, v.z).length();
        if (len1 === 0 || len2 === 0) {
            return 0;
        }
        const cos = Math.max(-1, Math.min(1, dot / (len1 * len2)));
        return Math.acos(cos);
    }
    clone() {
        return new Vec3(this.x, this.y, this.z);
    }
    equals(v, epsilon = 1e-10) {
        return (Math.abs(this.x - v.x) <= epsilon &&
            Math.abs(this.y - v.y) <= epsilon &&
            Math.abs(this.z - v.z) <= epsilon);
    }
    toArray() {
        return [this.x, this.y, this.z];
    }
    toObject() {
        return { x: this.x, y: this.y, z: this.z };
    }
    toString() {
        return `Vec3(${this.x}, ${this.y}, ${this.z})`;
    }
}
//# sourceMappingURL=vector3.js.map