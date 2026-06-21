import * as THREE from 'three';
import type { Star, SpectralType } from '@space-sandbox/universe-generator';
import { SPECTRAL_PARAMS } from '@space-sandbox/universe-generator';
import { CoordinateTransformer } from '../core/CoordinateTransformer';
import { starSpriteVertexShader, starSpriteFragmentShader, billboardVertexShader, billboardFragmentShader } from '../shaders/shaders';
import type { RenderSettings } from '../types';

const SPECTRAL_COLORS: Record<SpectralType, THREE.Color> = {
  O: new THREE.Color(0x9bb0ff),
  B: new THREE.Color(0xaabfff),
  A: new THREE.Color(0xcad7ff),
  F: new THREE.Color(0xf8f7ff),
  G: new THREE.Color(0xfff4ea),
  K: new THREE.Color(0xffd2a1),
  M: new THREE.Color(0xffacc6)
};

interface StarChunk {
  key: string;
  stars: Star[];
  points?: THREE.Points;
  billboards?: Map<string, THREE.Mesh>;
}

export class StarfieldRenderer {
  private scene: THREE.Scene;
  private coordinateTransformer: CoordinateTransformer;
  private chunks: Map<string, StarChunk>;
  private starMaterial: THREE.ShaderMaterial;
  private billboardMaterial: THREE.ShaderMaterial;
  private chunkSize: number;
  private renderSettings: RenderSettings;
  private galaxyStars: Star[];

  constructor(scene: THREE.Scene, coordinateTransformer: CoordinateTransformer, galaxyStars: Star[], renderSettings: RenderSettings) {
    this.scene = scene;
    this.coordinateTransformer = coordinateTransformer;
    this.galaxyStars = galaxyStars;
    this.chunks = new Map();
    this.chunkSize = 50;
    this.renderSettings = renderSettings;

    this.starMaterial = new THREE.ShaderMaterial({
      vertexShader: starSpriteVertexShader,
      fragmentShader: starSpriteFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    this.billboardMaterial = new THREE.ShaderMaterial({
      vertexShader: billboardVertexShader,
      fragmentShader: billboardFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uColor: { value: new THREE.Color(0xffffff) },
        uIntensity: { value: 1.5 },
        uSize: { value: 5 }
      }
    });
  }

  update(playerPosition: THREE.Vector3, camera: THREE.Camera): void {
    this.updateVisibleChunks(playerPosition);
    this.updateChunkPositions();
    this.updateLOD(playerPosition, camera);
  }

  private updateVisibleChunks(playerPosition: THREE.Vector3): void {
    const playerChunkX = Math.floor(playerPosition.x / this.chunkSize);
    const playerChunkY = Math.floor(playerPosition.y / this.chunkSize);
    const playerChunkZ = Math.floor(playerPosition.z / this.chunkSize);

    const renderDistanceChunks = Math.ceil(this.renderSettings.renderDistance / this.chunkSize);

    const neededKeys = new Set<string>();

    for (let dx = -renderDistanceChunks; dx <= renderDistanceChunks; dx++) {
      for (let dy = -renderDistanceChunks; dy <= renderDistanceChunks; dy++) {
        for (let dz = -renderDistanceChunks; dz <= renderDistanceChunks; dz++) {
          const cx = playerChunkX + dx;
          const cy = playerChunkY + dy;
          const cz = playerChunkZ + dz;
          const key = `${cx},${cy},${cz}`;
          neededKeys.add(key);

          if (!this.chunks.has(key)) {
            this.loadChunk(key, cx, cy, cz);
          }
        }
      }
    }

    for (const [key, chunk] of this.chunks) {
      if (!neededKeys.has(key)) {
        this.unloadChunk(chunk);
        this.chunks.delete(key);
      }
    }
  }

  private loadChunk(key: string, cx: number, cy: number, cz: number): void {
    const chunkWorldMinX = cx * this.chunkSize;
    const chunkWorldMinY = cy * this.chunkSize;
    const chunkWorldMinZ = cz * this.chunkSize;
    const chunkWorldMaxX = chunkWorldMinX + this.chunkSize;
    const chunkWorldMaxY = chunkWorldMinY + this.chunkSize;
    const chunkWorldMaxZ = chunkWorldMinZ + this.chunkSize;

    const starsInChunk: Star[] = [];

    for (const star of this.galaxyStars) {
      const localPos = this.coordinateTransformer.starIndexToLocalPosition(star);

      if (
        localPos.x >= chunkWorldMinX && localPos.x < chunkWorldMaxX &&
        localPos.y >= chunkWorldMinY && localPos.y < chunkWorldMaxY &&
        localPos.z >= chunkWorldMinZ && localPos.z < chunkWorldMaxZ
      ) {
        starsInChunk.push(star);
      }
    }

    if (starsInChunk.length === 0) {
      this.chunks.set(key, { key, stars: [] });
      return;
    }

    const chunk: StarChunk = {
      key,
      stars: starsInChunk,
      billboards: new Map()
    };

    this.createChunkPoints(chunk);
    this.chunks.set(key, chunk);
  }

  private createChunkPoints(chunk: StarChunk): void {
    const starCount = chunk.stars.length;
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);
    const sizes = new Float32Array(starCount);

    for (let i = 0; i < starCount; i++) {
      const star = chunk.stars[i];
      const localPos = this.coordinateTransformer.starIndexToLocalPosition(star);

      positions[i * 3] = localPos.x;
      positions[i * 3 + 1] = localPos.y;
      positions[i * 3 + 2] = localPos.z;

      const color = SPECTRAL_COLORS[star.spectralType] || SPECTRAL_COLORS.G;
      const brightness = Math.min(1.5, star.luminosity * 0.5 + 0.5);
      colors[i * 3] = color.r * brightness;
      colors[i * 3 + 1] = color.g * brightness;
      colors[i * 3 + 2] = color.b * brightness;

      const baseSize = Math.log10(star.radius + 1) * 0.5 + 1;
      sizes[i] = baseSize;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));

    const points = new THREE.Points(geometry, this.starMaterial);
    points.frustumCulled = false;
    this.scene.add(points);
    chunk.points = points;
  }

  private createBillboard(star: Star, localPos: { x: number; y: number; z: number }): THREE.Mesh {
    const geometry = new THREE.PlaneGeometry(1, 1);
    const color = SPECTRAL_COLORS[star.spectralType] || SPECTRAL_COLORS.G;

    const material = this.billboardMaterial.clone();
    material.uniforms = {
      uColor: { value: color.clone() },
      uIntensity: { value: Math.min(3, star.luminosity * 0.8 + 1) },
      uSize: { value: Math.log10(star.radius + 1) * 3 + 2 }
    };

    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(localPos.x, localPos.y, localPos.z);
    mesh.frustumCulled = false;
    this.scene.add(mesh);

    return mesh;
  }

  private unloadChunk(chunk: StarChunk): void {
    if (chunk.points) {
      this.scene.remove(chunk.points);
      chunk.points.geometry.dispose();
    }

    if (chunk.billboards) {
      for (const billboard of chunk.billboards.values()) {
        this.scene.remove(billboard);
        billboard.geometry.dispose();
        (billboard.material as THREE.ShaderMaterial).dispose();
      }
      chunk.billboards.clear();
    }
  }

  private updateChunkPositions(): void {
    for (const chunk of this.chunks.values()) {
      if (!chunk.points) continue;

      const positionAttr = chunk.points.geometry.getAttribute('position') as THREE.BufferAttribute;
      const positions = positionAttr.array as Float32Array;

      for (let i = 0; i < chunk.stars.length; i++) {
        const star = chunk.stars[i];
        const localPos = this.coordinateTransformer.starIndexToLocalPosition(star);

        positions[i * 3] = localPos.x;
        positions[i * 3 + 1] = localPos.y;
        positions[i * 3 + 2] = localPos.z;
      }

      positionAttr.needsUpdate = true;

      if (chunk.billboards) {
        for (const star of chunk.stars) {
          const billboard = chunk.billboards.get(star.id);
          if (billboard) {
            const localPos = this.coordinateTransformer.starIndexToLocalPosition(star);
            billboard.position.set(localPos.x, localPos.y, localPos.z);
          }
        }
      }
    }
  }

  private updateLOD(playerPosition: THREE.Vector3, camera: THREE.Camera): void {
    for (const chunk of this.chunks.values()) {
      if (!chunk.billboards) continue;

      for (const star of chunk.stars) {
        const localPos = this.coordinateTransformer.starIndexToLocalPosition(star);
        const distance = Math.sqrt(
          Math.pow(localPos.x - playerPosition.x, 2) +
          Math.pow(localPos.y - playerPosition.y, 2) +
          Math.pow(localPos.z - playerPosition.z, 2)
        );

        const isClose = distance < this.renderSettings.starLODDistance;
        const existingBillboard = chunk.billboards.get(star.id);

        if (isClose && !existingBillboard) {
          const billboard = this.createBillboard(star, localPos);
          chunk.billboards.set(star.id, billboard);
        } else if (!isClose && existingBillboard) {
          this.scene.remove(existingBillboard);
          existingBillboard.geometry.dispose();
          (existingBillboard.material as THREE.ShaderMaterial).dispose();
          chunk.billboards.delete(star.id);
        }
      }
    }
  }

  getStarAtScreenPosition(
    screenX: number,
    screenY: number,
    camera: THREE.Camera,
    canvasWidth: number,
    canvasHeight: number
  ): Star | null {
    const ndcX = (screenX / canvasWidth) * 2 - 1;
    const ndcY = -(screenY / canvasHeight) * 2 + 1;

    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(new THREE.Vector2(ndcX, ndcY), camera);

    let closestStar: Star | null = null;
    let closestDistance = Infinity;

    for (const chunk of this.chunks.values()) {
      for (const star of chunk.stars) {
        const localPos = this.coordinateTransformer.starIndexToLocalPosition(star);
        const starPos = new THREE.Vector3(localPos.x, localPos.y, localPos.z);

        const distance = raycaster.ray.distanceSqToPoint(starPos);
        const threshold = Math.max(1, Math.log10(star.radius + 1) * 2);

        if (distance < threshold * threshold && distance < closestDistance) {
          const worldDistance = starPos.distanceTo(camera.position);
          if (worldDistance < closestDistance) {
            closestDistance = worldDistance;
            closestStar = star;
          }
        }
      }
    }

    return closestStar;
  }

  dispose(): void {
    for (const chunk of this.chunks.values()) {
      this.unloadChunk(chunk);
    }
    this.chunks.clear();
    this.starMaterial.dispose();
    this.billboardMaterial.dispose();
  }
}
