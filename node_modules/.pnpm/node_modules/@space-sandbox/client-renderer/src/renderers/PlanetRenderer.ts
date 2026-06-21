import * as THREE from 'three';
import type { Planet, Star, ResourceType, BiomeType } from '@space-sandbox/universe-generator';
import { generateTerrain } from '@space-sandbox/universe-generator';
import { CoordinateTransformer, PLANET_RENDER_SCALE } from '../core/CoordinateTransformer';
import { atmosphereVertexShader, atmosphereFragmentShader, terrainVertexShader, terrainFragmentShader, gasGiantVertexShader, gasGiantFragmentShader, gasGiantAtmosphereShader } from '../shaders/shaders';
import type { RenderSettings, PlanetRenderData } from '../types';

const BIOME_INDEX_MAP: Record<BiomeType, number> = {
  ocean: 0,
  desert: 1,
  forest: 2,
  ice: 3,
  grassland: 4,
  mountain: 5,
  tundra: 6,
  jungle: 7,
  volcanic: 8
};

const RESOURCE_COLORS: Record<ResourceType, number> = {
  iron: 0x8b4513,
  copper: 0xb87333,
  gold: 0xffd700,
  diamond: 0xb9f2ff,
  uranium: 0x32cd32,
  water: 0x4169e1,
  oil: 0x2f2f2f,
  crystal: 0xda70d6,
  titanium: 0xc0c0c0,
  silicon: 0xa9a9a9,
  platinum: 0xe5e4e2,
  helium3: 0x00ffff
};

interface PlanetRenderObject {
  planet: Planet;
  mesh?: THREE.Mesh;
  atmosphere?: THREE.Mesh;
  resourceNodes?: THREE.Group;
  clouds?: THREE.Mesh;
}

export class PlanetRenderer {
  private scene: THREE.Scene;
  private coordinateTransformer: CoordinateTransformer;
  private renderSettings: RenderSettings;
  private planets: Map<string, PlanetRenderObject>;
  private currentStar: Star | null;
  private terrainResolution: number;
  private lightDirection: THREE.Vector3;
  private time: number;

  constructor(
    scene: THREE.Scene,
    coordinateTransformer: CoordinateTransformer,
    renderSettings: RenderSettings
  ) {
    this.scene = scene;
    this.coordinateTransformer = coordinateTransformer;
    this.renderSettings = renderSettings;
    this.planets = new Map();
    this.currentStar = null;
    this.terrainResolution = 128;
    this.lightDirection = new THREE.Vector3(1, 0.5, 0.3).normalize();
    this.time = 0;
  }

  setCurrentStar(star: Star | null): void {
    if (this.currentStar?.id === star?.id) return;

    this.clearAllPlanets();
    this.currentStar = star;

    if (star) {
      for (const planet of star.planets) {
        this.loadPlanet(planet);
      }
    }
  }

  update(deltaTime: number, playerPosition: THREE.Vector3, camera: THREE.Camera): void {
    this.time += deltaTime;

    if (!this.currentStar) return;

    const starLocalPos = this.coordinateTransformer.starIndexToLocalPosition(this.currentStar);
    this.lightDirection.set(
      starLocalPos.x - camera.position.x,
      starLocalPos.y - camera.position.y,
      starLocalPos.z - camera.position.z
    ).normalize();

    for (const planet of this.currentStar.planets) {
      const renderObj = this.planets.get(planet.id);
      if (!renderObj) continue;

      const localPos = this.coordinateTransformer.planetOrbitPosition(
        planet,
        this.currentStar.position,
        this.time * 1000
      );

      const renderPos = {
        x: localPos.x * PLANET_RENDER_SCALE,
        y: localPos.y * PLANET_RENDER_SCALE,
        z: localPos.z * PLANET_RENDER_SCALE
      };

      const distance = Math.sqrt(
        Math.pow(renderPos.x - playerPosition.x, 2) +
        Math.pow(renderPos.y - playerPosition.y, 2) +
        Math.pow(renderPos.z - playerPosition.z, 2)
      );

      this.updatePlanetLOD(renderObj, distance, planet);

      if (renderObj.mesh) {
        renderObj.mesh.position.set(renderPos.x, renderPos.y, renderPos.z);

        const material = renderObj.mesh.material as THREE.ShaderMaterial;
        if (material.uniforms) {
          material.uniforms.uTime.value = this.time;
          if (material.uniforms.uLightDirection) {
            material.uniforms.uLightDirection.value.copy(this.lightDirection);
          }
        }
      }

      if (renderObj.atmosphere) {
        renderObj.atmosphere.position.set(renderPos.x, renderPos.y, renderPos.z);
        const atmMaterial = renderObj.atmosphere.material as THREE.ShaderMaterial;
        if (atmMaterial.uniforms) {
          atmMaterial.uniforms.uCameraPosition.value.copy(camera.position);
        }
      }

      if (renderObj.clouds) {
        renderObj.clouds.position.set(renderPos.x, renderPos.y, renderPos.z);
        renderObj.clouds.rotation.y += deltaTime * 0.01;
        const cloudMaterial = renderObj.clouds.material as THREE.ShaderMaterial;
        if (cloudMaterial.uniforms && cloudMaterial.uniforms.uTime) {
          cloudMaterial.uniforms.uTime.value = this.time;
        }
      }

      if (renderObj.resourceNodes) {
        renderObj.resourceNodes.position.set(renderPos.x, renderPos.y, renderPos.z);
      }
    }
  }

  private loadPlanet(planet: Planet): void {
    const renderObj: PlanetRenderObject = { planet };
    this.planets.set(planet.id, renderObj);

    if (planet.type === 'gas_giant' || planet.type === 'ice_giant') {
      this.createGasGiantMesh(planet, renderObj);
    } else {
      this.createPlanetMesh(planet, renderObj);
    }

    if (planet.atmosphere && planet.atmosphere.pressure > 0) {
      this.createAtmosphere(planet, renderObj);
    }

    if (planet.type === 'gas_giant' || planet.type === 'ice_giant') {
      this.createGasGiantCloudLayer(planet, renderObj);
    } else if (planet.waterCoverage > 0.1 || (planet.atmosphere && planet.atmosphere.pressure > 0)) {
      this.createClouds(planet, renderObj);
    }
  }

  private createPlanetMesh(planet: Planet, renderObj: PlanetRenderObject): void {
    const scaledRadius = planet.radius * 1000 * PLANET_RENDER_SCALE;
    const terrainData = planet.terrain || generateTerrain(planet, this.terrainResolution);

    const geometry = new THREE.PlaneGeometry(
      scaledRadius * 2,
      scaledRadius * 2,
      this.terrainResolution - 1,
      this.terrainResolution - 1
    );

    const heightMapCanvas = this.createDataTexture(
      terrainData.heightMap,
      this.terrainResolution,
      this.terrainResolution,
      1
    );

    const biomeMapCanvas = this.createBiomeMap(
      terrainData.biomeMap,
      this.terrainResolution,
      this.terrainResolution
    );

    const cloudTexture = this.createCloudTexture(64, 64);

    const material = new THREE.ShaderMaterial({
      vertexShader: terrainVertexShader,
      fragmentShader: terrainFragmentShader,
      uniforms: {
        uHeightMap: { value: new THREE.CanvasTexture(heightMapCanvas) },
        uBiomeMap: { value: new THREE.CanvasTexture(biomeMapCanvas) },
        uHeightScale: { value: scaledRadius * 0.08 },
        uSeaLevel: { value: terrainData.seaLevel },
        uLightDirection: { value: this.lightDirection.clone() },
        uTime: { value: 0 },
        uCloudTexture: { value: new THREE.CanvasTexture(cloudTexture) }
      }
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.rotation.x = -Math.PI / 2;
    mesh.visible = false;

    this.scene.add(mesh);
    renderObj.mesh = mesh;

    this.createResourceNodes(terrainData.resources, scaledRadius, renderObj);
  }

  private getGasGiantColors(planet: Planet): { color1: THREE.Color; color2: THREE.Color; color3: THREE.Color } {
    const composition = planet.atmosphere?.composition || {};
    const heliumRatio = (composition['Helium'] || 10) / 100;
    const methaneRatio = (composition['Methane'] || 1) / 100;
    const ammoniaRatio = (composition['Ammonia'] || 1) / 100;

    if (planet.type === 'ice_giant') {
      const baseBlue = 0.3 + methaneRatio * 0.5;
      return {
        color1: new THREE.Color(0.3, 0.5 + methaneRatio * 0.3, 0.8 + methaneRatio * 0.2),
        color2: new THREE.Color(0.2 + ammoniaRatio * 0.1, 0.4 + methaneRatio * 0.2, 0.7),
        color3: new THREE.Color(0.1, 0.3 + methaneRatio * 0.1, 0.6)
      };
    }

    const baseR = 0.9 - ammoniaRatio * 0.3;
    const baseG = 0.7 + heliumRatio * 0.1 - ammoniaRatio * 0.2;
    const baseB = 0.4 + heliumRatio * 0.1;

    return {
      color1: new THREE.Color(baseR, baseG, baseB),
      color2: new THREE.Color(baseR * 0.85, baseG * 0.75, baseB * 0.6),
      color3: new THREE.Color(baseR * 0.7, baseG * 0.55, baseB * 0.4)
    };
  }

  private createGasGiantMesh(planet: Planet, renderObj: PlanetRenderObject): void {
    const scaledRadius = planet.radius * 1000 * PLANET_RENDER_SCALE;

    const geometry = new THREE.SphereGeometry(scaledRadius, 96, 64);

    const colors = this.getGasGiantColors(planet);
    const planetSeed = parseInt(planet.id.replace(/[^0-9a-f]/gi, '').slice(0, 8) || '12345678', 16);
    const rng = (n: number) => {
      const x = Math.sin(planetSeed * n * 12.9898) * 43758.5453;
      return x - Math.floor(x);
    };

    const stormCount = planet.type === 'gas_giant' ? 1 + Math.floor(rng(1) * 2) : 1;
    const mainStormAngle = rng(2) * Math.PI * 2;
    const mainStormLat = (rng(3) - 0.5) * 0.5;
    const mainStormSize = 0.08 + rng(4) * 0.1;
    const mainStormIntensity = 0.6 + rng(5) * 0.4;

    const material = new THREE.ShaderMaterial({
      vertexShader: gasGiantVertexShader,
      fragmentShader: gasGiantFragmentShader,
      uniforms: {
        uLightDirection: { value: this.lightDirection.clone() },
        uTime: { value: 0 },
        uBandColor1: { value: colors.color1 },
        uBandColor2: { value: colors.color2 },
        uBandColor3: { value: colors.color3 },
        uBandFrequency: { value: 8 + rng(6) * 8 },
        uBandSharpness: { value: 0.3 + rng(7) * 0.5 },
        uStormIntensity: { value: mainStormIntensity },
        uStormCenter: { value: new THREE.Vector2(
          0.5 + Math.cos(mainStormAngle) * mainStormLat,
          0.5 + mainStormLat
        ) },
        uStormSize: { value: mainStormSize },
        uRotationOffset: { value: rng(8) * 1000 }
      }
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.visible = false;

    this.scene.add(mesh);
    renderObj.mesh = mesh;
  }

  private createGasGiantCloudLayer(planet: Planet, renderObj: PlanetRenderObject): void {
    const scaledRadius = planet.radius * 1000 * PLANET_RENDER_SCALE;
    const cloudRadius = scaledRadius * 1.01;

    const geometry = new THREE.SphereGeometry(cloudRadius, 48, 32);

    const material = new THREE.ShaderMaterial({
      vertexShader: atmosphereVertexShader,
      fragmentShader: gasGiantAtmosphereShader,
      transparent: true,
      side: THREE.FrontSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uAtmosphereColor: { value: this.getGasGiantColors(planet).color2 },
        uIntensity: { value: 0.4 },
        uCameraPosition: { value: new THREE.Vector3() },
        uTime: { value: 0 }
      }
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.visible = false;

    this.scene.add(mesh);
    renderObj.clouds = mesh;
  }

  private createDataTexture(
    data: Float32Array,
    width: number,
    height: number,
    channels: number
  ): HTMLCanvasElement {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d')!;
    const imageData = ctx.createImageData(width, height);

    for (let i = 0; i < width * height; i++) {
      const value = Math.max(0, Math.min(1, (data[i] + 1) / 2));
      const pixelValue = Math.floor(value * 255);
      imageData.data[i * 4] = pixelValue;
      imageData.data[i * 4 + 1] = channels > 1 ? pixelValue : 0;
      imageData.data[i * 4 + 2] = channels > 2 ? pixelValue : 0;
      imageData.data[i * 4 + 3] = 255;
    }

    ctx.putImageData(imageData, 0, 0);
    return canvas;
  }

  private createBiomeMap(data: Uint8Array, width: number, height: number): HTMLCanvasElement {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d')!;
    const imageData = ctx.createImageData(width, height);

    for (let i = 0; i < width * height; i++) {
      const biomeIdx = data[i] ?? 0;
      imageData.data[i * 4] = biomeIdx;
      imageData.data[i * 4 + 1] = 0;
      imageData.data[i * 4 + 2] = 0;
      imageData.data[i * 4 + 3] = 255;
    }

    ctx.putImageData(imageData, 0, 0);
    return canvas;
  }

  private createCloudTexture(width: number, height: number): HTMLCanvasElement {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d')!;
    const imageData = ctx.createImageData(width, height);

    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const i = (y * width + x) * 4;
        const noise = this.simpleNoise(x, y);
        const value = Math.floor(noise * 255);
        imageData.data[i] = value;
        imageData.data[i + 1] = value;
        imageData.data[i + 2] = value;
        imageData.data[i + 3] = 255;
      }
    }

    ctx.putImageData(imageData, 0, 0);
    return canvas;
  }

  private simpleNoise(x: number, y: number): number {
    const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
    const n2 = Math.sin(x * 4.123 + y * 9.456) * 12345.678;
    const n3 = Math.sin(x * 25.123 + y * 32.456) * 56789.123;
    return (
      ((n - Math.floor(n)) * 0.5 +
        (n2 - Math.floor(n2)) * 0.3 +
        (n3 - Math.floor(n3)) * 0.2)
    );
  }

  private createAtmosphere(planet: Planet, renderObj: PlanetRenderObject): void {
    const scaledRadius = planet.radius * 1000 * PLANET_RENDER_SCALE;
    const atmosphereRadius = scaledRadius * 1.08;

    const geometry = new THREE.SphereGeometry(atmosphereRadius, 32, 32);

    const pressureFactor = Math.min(1, planet.atmosphere!.pressure);
    const atmosphereColor = this.getAtmosphereColor(planet.atmosphere!.composition, pressureFactor);

    const material = new THREE.ShaderMaterial({
      vertexShader: atmosphereVertexShader,
      fragmentShader: atmosphereFragmentShader,
      transparent: true,
      side: THREE.BackSide,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uAtmosphereColor: { value: new THREE.Color(atmosphereColor) },
        uIntensity: { value: 0.8 + pressureFactor * 0.7 },
        uCameraPosition: { value: new THREE.Vector3() }
      }
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.visible = false;

    this.scene.add(mesh);
    renderObj.atmosphere = mesh;
  }

  private getAtmosphereColor(composition: Record<string, number>, pressure: number): number {
    const r = (composition['nitrogen'] || 0) * 0x60 / 100 + (composition['oxygen'] || 0) * 0x80 / 100;
    const g = (composition['nitrogen'] || 0) * 0x90 / 100 + (composition['oxygen'] || 0) * 0xa0 / 100;
    const b = 0xd0 + (composition['carbon_dioxide'] || 0) * 0x30 / 100;

    return (
      (Math.min(255, Math.floor(r)) << 16) |
      (Math.min(255, Math.floor(g)) << 8) |
      Math.min(255, Math.floor(b))
    );
  }

  private createClouds(planet: Planet, renderObj: PlanetRenderObject): void {
    const scaledRadius = planet.radius * 1000 * PLANET_RENDER_SCALE;
    const cloudRadius = scaledRadius * 1.02;

    const cloudCanvas = this.createCloudTexture(128, 64);
    const texture = new THREE.CanvasTexture(cloudCanvas);

    const material = new THREE.MeshBasicMaterial({
      map: texture,
      transparent: true,
      opacity: 0.3 * Math.min(1, planet.waterCoverage + (planet.atmosphere?.pressure || 0) * 0.5),
      depthWrite: false
    });

    const geometry = new THREE.PlaneGeometry(cloudRadius * 2, cloudRadius * 2);
    const mesh = new THREE.Mesh(geometry, material);
    mesh.rotation.x = -Math.PI / 2;
    mesh.visible = false;

    this.scene.add(mesh);
    renderObj.clouds = mesh;
  }

  private createResourceNodes(
    resources: Array<{ type: ResourceType; locations: Array<{ x: number; y: number }>; abundance: number }>,
    planetRadius: number,
    renderObj: PlanetRenderObject
  ): void {
    const group = new THREE.Group();
    group.visible = false;

    for (const resource of resources) {
      const color = RESOURCE_COLORS[resource.type] || 0xffffff;
      const nodeSize = 0.1 + resource.abundance * 0.2;

      for (const loc of resource.locations) {
        const geometry = new THREE.OctahedronGeometry(nodeSize * planetRadius, 0);
        const material = new THREE.MeshBasicMaterial({
          color,
          transparent: true,
          opacity: 0.8,
          depthWrite: false
        });

        const mesh = new THREE.Mesh(geometry, material);
        const u = (loc.x + 1) / 2;
        const v = (loc.y + 1) / 2;
        const theta = 2 * Math.PI * u;
        const phi = Math.PI * v;

        const r = planetRadius * 1.01;
        mesh.position.set(
          r * Math.sin(phi) * Math.cos(theta),
          r * Math.cos(phi),
          r * Math.sin(phi) * Math.sin(theta)
        );

        mesh.lookAt(0, 0, 0);
        group.add(mesh);
      }
    }

    this.scene.add(group);
    renderObj.resourceNodes = group;
  }

  private updatePlanetLOD(renderObj: PlanetRenderObject, distance: number, planet: Planet): void {
    const scaledRadius = planet.radius * 1000 * PLANET_RENDER_SCALE;
    const lodDistances = this.renderSettings.planetLODDistance;

    const showDetail = distance < lodDistances;
    const showAtmosphere = distance < lodDistances * 2;
    const showResources = distance < scaledRadius * 50;

    if (renderObj.mesh) {
      renderObj.mesh.visible = showDetail;
    }

    if (renderObj.atmosphere) {
      renderObj.atmosphere.visible = showAtmosphere;
    }

    if (renderObj.clouds) {
      renderObj.clouds.visible = showDetail;
    }

    if (renderObj.resourceNodes) {
      renderObj.resourceNodes.visible = showResources;
    }
  }

  private clearAllPlanets(): void {
    for (const renderObj of this.planets.values()) {
      if (renderObj.mesh) {
        this.scene.remove(renderObj.mesh);
        renderObj.mesh.geometry.dispose();
        (renderObj.mesh.material as THREE.ShaderMaterial).dispose();
      }
      if (renderObj.atmosphere) {
        this.scene.remove(renderObj.atmosphere);
        renderObj.atmosphere.geometry.dispose();
        (renderObj.atmosphere.material as THREE.ShaderMaterial).dispose();
      }
      if (renderObj.clouds) {
        this.scene.remove(renderObj.clouds);
        renderObj.clouds.geometry.dispose();
        (renderObj.clouds.material as THREE.Material).dispose();
      }
      if (renderObj.resourceNodes) {
        this.scene.remove(renderObj.resourceNodes);
        renderObj.resourceNodes.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.geometry.dispose();
            (obj.material as THREE.Material).dispose();
          }
        });
      }
    }
    this.planets.clear();
  }

  getPlanetAtScreenPosition(
    screenX: number,
    screenY: number,
    camera: THREE.Camera,
    canvasWidth: number,
    canvasHeight: number
  ): PlanetRenderData | null {
    if (!this.currentStar) return null;

    const ndcX = (screenX / canvasWidth) * 2 - 1;
    const ndcY = -(screenY / canvasHeight) * 2 + 1;

    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(new THREE.Vector2(ndcX, ndcY), camera);

    let closestPlanet: PlanetRenderData | null = null;
    let closestDistance = Infinity;

    for (const planet of this.currentStar.planets) {
      const localPos = this.coordinateTransformer.planetOrbitPosition(
        planet,
        this.currentStar.position,
        this.time * 1000
      );
      const renderPos = {
        x: localPos.x * PLANET_RENDER_SCALE,
        y: localPos.y * PLANET_RENDER_SCALE,
        z: localPos.z * PLANET_RENDER_SCALE
      };

      const scaledRadius = planet.radius * 1000 * PLANET_RENDER_SCALE;
      const planetPos = new THREE.Vector3(renderPos.x, renderPos.y, renderPos.z);
      const distance = raycaster.ray.distanceSqToPoint(planetPos);
      const threshold = Math.max(1, scaledRadius * 2);

      if (distance < threshold * threshold) {
        const worldDistance = planetPos.distanceTo(camera.position);
        if (worldDistance < closestDistance) {
          closestDistance = worldDistance;
          closestPlanet = {
            id: planet.id,
            name: planet.name,
            worldPosition: this.currentStar.position,
            localPosition: renderPos,
            radius: planet.radius,
            type: planet.type,
            hasAtmosphere: !!planet.atmosphere,
            hasTerrain: !!planet.terrain,
            distance: worldDistance / PLANET_RENDER_SCALE / 1000,
            planetData: planet
          };
        }
      }
    }

    return closestPlanet;
  }

  getPlanetList(): PlanetRenderData[] {
    if (!this.currentStar) return [];

    const result: PlanetRenderData[] = [];

    for (const planet of this.currentStar.planets) {
      const localPos = this.coordinateTransformer.planetOrbitPosition(
        planet,
        this.currentStar.position,
        this.time * 1000
      );
      const renderPos = {
        x: localPos.x * PLANET_RENDER_SCALE,
        y: localPos.y * PLANET_RENDER_SCALE,
        z: localPos.z * PLANET_RENDER_SCALE
      };

      result.push({
        id: planet.id,
        name: planet.name,
        worldPosition: this.currentStar.position,
        localPosition: renderPos,
        radius: planet.radius,
        type: planet.type,
        hasAtmosphere: !!planet.atmosphere,
        hasTerrain: !!planet.terrain,
        distance: 0,
        planetData: planet
      });
    }

    return result;
  }

  dispose(): void {
    this.clearAllPlanets();
  }
}
