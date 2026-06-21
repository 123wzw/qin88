import * as THREE from 'three';
import { engineFlameVertexShader, engineFlameFragmentShader } from '../shaders/shaders';

export class ShipRenderer {
  private scene: THREE.Scene;
  private group: THREE.Group;
  private bodyMesh: THREE.Group;
  private engineFlames: THREE.Group;
  private flameMaterial!: THREE.ShaderMaterial;
  private flameIntensity: number;
  private attitudeIndicator: THREE.Group;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.bodyMesh = new THREE.Group();
    this.engineFlames = new THREE.Group();
    this.attitudeIndicator = new THREE.Group();
    this.flameIntensity = 0;

    this.createShipBody();
    this.createEngineFlames();
    this.createAttitudeIndicator();

    this.group.add(this.bodyMesh);
    this.group.add(this.engineFlames);
    this.group.add(this.attitudeIndicator);
    this.scene.add(this.group);
  }

  private createShipBody(): void {
    const hullMaterial = new THREE.MeshStandardMaterial({
      color: 0x4a5568,
      metalness: 0.7,
      roughness: 0.3
    });

    const accentMaterial = new THREE.MeshStandardMaterial({
      color: 0x2d3748,
      metalness: 0.8,
      roughness: 0.2
    });

    const windowMaterial = new THREE.MeshStandardMaterial({
      color: 0x63b3ed,
      emissive: 0x3182ce,
      emissiveIntensity: 0.5,
      metalness: 0.3,
      roughness: 0.1
    });

    const fuselage = new THREE.Mesh(
      new THREE.BoxGeometry(1.5, 1.2, 4),
      hullMaterial
    );
    fuselage.position.z = 0.5;
    this.bodyMesh.add(fuselage);

    const nose = new THREE.Mesh(
      new THREE.ConeGeometry(0.75, 1.5, 8),
      accentMaterial
    );
    nose.rotation.x = Math.PI / 2;
    nose.position.z = 3;
    this.bodyMesh.add(nose);

    const cockpit = new THREE.Mesh(
      new THREE.SphereGeometry(0.6, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2),
      windowMaterial
    );
    cockpit.position.set(0, 0.4, 1.5);
    this.bodyMesh.add(cockpit);

    const leftWing = new THREE.Mesh(
      new THREE.BoxGeometry(3, 0.15, 1.5),
      hullMaterial
    );
    leftWing.position.set(0, -0.1, 0);
    this.bodyMesh.add(leftWing);

    const leftWingTip = new THREE.Mesh(
      new THREE.BoxGeometry(0.3, 0.3, 0.5),
      accentMaterial
    );
    leftWingTip.position.set(-1.5, 0, -0.2);
    this.bodyMesh.add(leftWingTip);

    const rightWingTip = leftWingTip.clone();
    rightWingTip.position.x = 1.5;
    this.bodyMesh.add(rightWingTip);

    const verticalStabilizer = new THREE.Mesh(
      new THREE.BoxGeometry(0.15, 1, 1),
      hullMaterial
    );
    verticalStabilizer.position.set(0, 0.5, -0.8);
    this.bodyMesh.add(verticalStabilizer);

    const engineNacelleL = new THREE.Mesh(
      new THREE.CylinderGeometry(0.25, 0.3, 1, 16),
      accentMaterial
    );
    engineNacelleL.rotation.x = Math.PI / 2;
    engineNacelleL.position.set(-1, -0.15, -1.5);
    this.bodyMesh.add(engineNacelleL);

    const engineNacelleR = engineNacelleL.clone();
    engineNacelleR.position.x = 1;
    this.bodyMesh.add(engineNacelleR);

    const engineNacelleC = engineNacelleL.clone();
    engineNacelleC.scale.set(1.3, 1.3, 1.3);
    engineNacelleC.position.set(0, 0, -1.8);
    this.bodyMesh.add(engineNacelleC);

    const landingGearFL = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.1, 0.4, 8),
      accentMaterial
    );
    landingGearFL.position.set(-0.6, -0.55, 1);
    this.bodyMesh.add(landingGearFL);

    const landingGearFR = landingGearFL.clone();
    landingGearFR.position.x = 0.6;
    this.bodyMesh.add(landingGearFR);

    const landingGearR = landingGearFL.clone();
    landingGearR.position.set(0, -0.55, -1);
    this.bodyMesh.add(landingGearR);
  }

  private createEngineFlames(): void {
    this.flameMaterial = new THREE.ShaderMaterial({
      vertexShader: engineFlameVertexShader,
      fragmentShader: engineFlameFragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
        uIntensity: { value: 0 }
      }
    });

    const flamePositions = [
      { x: -1, y: -0.15, z: -2.1, size: 0.3 },
      { x: 1, y: -0.15, z: -2.1, size: 0.3 },
      { x: 0, y: 0, z: -2.5, size: 0.45 }
    ];

    for (const pos of flamePositions) {
      const flame = this.createFlame(pos.size);
      flame.position.set(pos.x, pos.y, pos.z);
      this.engineFlames.add(flame);
    }
  }

  private createFlame(size: number): THREE.Group {
    const group = new THREE.Group();
    const particleCount = 40;

    const positions = new Float32Array(particleCount * 3);
    const randoms = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const t = i / particleCount;
      const angle = Math.random() * Math.PI * 2;
      const radius = size * (1 - t) * 0.5;

      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = -t * size * 3;
      positions[i * 3 + 2] = Math.sin(angle) * radius;

      randoms[i] = Math.random();
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('aRandom', new THREE.BufferAttribute(randoms, 1));

    const material = this.flameMaterial.clone();
    material.uniforms = {
      uTime: { value: 0 },
      uIntensity: { value: 0 }
    };

    const points = new THREE.Points(geometry, material);
    group.add(points);

    const innerGeometry = new THREE.ConeGeometry(size * 0.5, size * 2, 8);
    innerGeometry.translate(0, -size, 0);
    const innerMaterial = new THREE.MeshBasicMaterial({
      color: 0xffffaa,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const innerFlame = new THREE.Mesh(innerGeometry, innerMaterial);
    group.add(innerFlame);

    return group;
  }

  private createAttitudeIndicator(): void {
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0x00ff88,
      transparent: true,
      opacity: 0.4,
      side: THREE.DoubleSide,
      depthWrite: false
    });

    const radius = 8;

    const horizontalRing = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.02, 8, 64),
      ringMaterial
    );
    horizontalRing.rotation.x = Math.PI / 2;
    this.attitudeIndicator.add(horizontalRing);

    const verticalRingMaterial = ringMaterial.clone();
    (verticalRingMaterial as THREE.MeshBasicMaterial).color.set(0x00aaff);
    const verticalRing = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.02, 8, 64),
      verticalRingMaterial
    );
    this.attitudeIndicator.add(verticalRing);

    const pitchMaterial = ringMaterial.clone();
    (pitchMaterial as THREE.MeshBasicMaterial).color.set(0xff4444);
    const pitchRing = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.02, 8, 64),
      pitchMaterial
    );
    pitchRing.rotation.z = Math.PI / 2;
    this.attitudeIndicator.add(pitchRing);

    const directionArrow = new THREE.Mesh(
      new THREE.ConeGeometry(0.15, 0.6, 8),
      new THREE.MeshBasicMaterial({
        color: 0x00ff00,
        transparent: true,
        opacity: 0.6,
        depthWrite: false
      })
    );
    directionArrow.rotation.x = Math.PI / 2;
    directionArrow.position.set(0, 0, -radius);
    this.attitudeIndicator.add(directionArrow);

    this.attitudeIndicator.visible = false;
  }

  update(
    position: THREE.Vector3,
    rotation: THREE.Euler,
    deltaTime: number,
    thrustIntensity: number,
    showAttitudeIndicator: boolean = false
  ): void {
    this.group.position.copy(position);
    this.group.rotation.copy(rotation);

    this.flameIntensity = THREE.MathUtils.lerp(this.flameIntensity, thrustIntensity, 0.1);

    this.engineFlames.traverse((obj) => {
      if (obj instanceof THREE.Points) {
        const material = obj.material as THREE.ShaderMaterial;
        if (material.uniforms) {
          material.uniforms.uTime.value += deltaTime * 1000;
          material.uniforms.uIntensity.value = this.flameIntensity;
        }
      }
      if (obj instanceof THREE.Mesh && obj.material instanceof THREE.MeshBasicMaterial) {
        obj.material.opacity = this.flameIntensity * 0.8;
        obj.visible = this.flameIntensity > 0.05;
      }
    });

    this.attitudeIndicator.visible = showAttitudeIndicator;
    if (showAttitudeIndicator) {
      this.attitudeIndicator.position.copy(position);
    }
  }

  getShipPosition(): THREE.Vector3 {
    return this.group.position.clone();
  }

  getShipRotation(): THREE.Euler {
    return this.group.rotation.clone();
  }

  getGroup(): THREE.Group {
    return this.group;
  }

  setVisible(visible: boolean): void {
    this.group.visible = visible;
  }

  dispose(): void {
    this.scene.remove(this.group);

    this.bodyMesh.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => m.dispose());
        } else {
          obj.material.dispose();
        }
      }
    });

    this.engineFlames.traverse((obj) => {
      if (obj instanceof THREE.Points) {
        obj.geometry.dispose();
        (obj.material as THREE.ShaderMaterial).dispose();
      }
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        (obj.material as THREE.Material).dispose();
      }
    });

    this.attitudeIndicator.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        (obj.material as THREE.Material).dispose();
      }
    });

    this.flameMaterial.dispose();
  }
}
