import * as THREE from 'three';
import type { ShipState, Vector3 } from '@space-sandbox/physics-engine';
import { Vec3, applyThrust, PHYSICS_CONSTANTS, calculateTsiolkovsky } from '@space-sandbox/physics-engine';
import type { CollisionSphere, TargetInfo } from '../types';

export interface ControlState {
  thrustForward: number;
  thrustBackward: number;
  yawLeft: number;
  yawRight: number;
  pitchUp: number;
  pitchDown: number;
  rollLeft: number;
  rollRight: number;
  autoBrake: boolean;
}

export interface ControllerCallbacks {
  onTargetSelect?: (target: TargetInfo | null) => void;
  onFuelUpdate?: (fuel: number, deltaV: number) => void;
}

export class ShipController {
  private canvas: HTMLCanvasElement;
  private shipState: ShipState;
  private controlState: ControlState;
  private rotation: THREE.Euler;
  private angularVelocity: THREE.Vector3;
  private camera: THREE.PerspectiveCamera;
  private thirdPersonCamera: boolean;
  private mouseDown: boolean;
  private lastMouse: { x: number; y: number };
  private cameraOffset: THREE.Spherical;
  private collisionSpheres: CollisionSphere[];
  private callbacks: ControllerCallbacks;
  private thrustIntensity: number;
  private autoBrakeActive: boolean;

  constructor(canvas: HTMLCanvasElement, camera: THREE.PerspectiveCamera, callbacks: ControllerCallbacks = {}) {
    this.canvas = canvas;
    this.camera = camera;
    this.callbacks = callbacks;
    this.thirdPersonCamera = true;
    this.mouseDown = false;
    this.lastMouse = { x: 0, y: 0 };
    this.autoBrakeActive = false;

    this.cameraOffset = new THREE.Spherical(15, Math.PI / 3, Math.PI);

    this.shipState = {
      position: { x: 0, y: 0, z: 0 },
      velocity: { x: 0, y: 0, z: 0 },
      mass: 10000,
      dryMass: 6000,
      fuelMass: 4000,
      specificImpulse: 300,
      thrust: 100000,
      orientation: { x: 0, y: 0, z: 0 },
      time: 0
    };

    this.controlState = {
      thrustForward: 0,
      thrustBackward: 0,
      yawLeft: 0,
      yawRight: 0,
      pitchUp: 0,
      pitchDown: 0,
      rollLeft: 0,
      rollRight: 0,
      autoBrake: false
    };

    this.rotation = new THREE.Euler(0, 0, 0, 'YXZ');
    this.angularVelocity = new THREE.Vector3();
    this.collisionSpheres = [];
    this.thrustIntensity = 0;

    this.setupEventListeners();
  }

  private setupEventListeners(): void {
    window.addEventListener('keydown', this.onKeyDown.bind(this));
    window.addEventListener('keyup', this.onKeyUp.bind(this));

    this.canvas.addEventListener('mousedown', this.onMouseDown.bind(this));
    this.canvas.addEventListener('mouseup', this.onMouseUp.bind(this));
    this.canvas.addEventListener('mousemove', this.onMouseMove.bind(this));
    this.canvas.addEventListener('wheel', this.onWheel.bind(this));
    this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  private onKeyDown(e: KeyboardEvent): void {
    switch (e.code) {
      case 'KeyW':
        this.controlState.thrustForward = 1;
        break;
      case 'KeyS':
        this.controlState.thrustBackward = 1;
        break;
      case 'KeyA':
        this.controlState.yawLeft = 1;
        break;
      case 'KeyD':
        this.controlState.yawRight = 1;
        break;
      case 'KeyQ':
        this.controlState.rollLeft = 1;
        break;
      case 'KeyE':
        this.controlState.rollRight = 1;
        break;
      case 'KeyR':
        this.controlState.pitchUp = 1;
        break;
      case 'KeyF':
        this.controlState.pitchDown = 1;
        break;
      case 'Space':
        this.controlState.autoBrake = !this.controlState.autoBrake;
        if (this.controlState.autoBrake) {
          this.autoBrakeActive = true;
        }
        break;
      case 'KeyV':
        this.thirdPersonCamera = !this.thirdPersonCamera;
        break;
      case 'Digit1':
        this.controlState.thrustForward = 0.25;
        break;
      case 'Digit2':
        this.controlState.thrustForward = 0.5;
        break;
      case 'Digit3':
        this.controlState.thrustForward = 0.75;
        break;
      case 'Digit4':
        this.controlState.thrustForward = 1;
        break;
    }
  }

  private onKeyUp(e: KeyboardEvent): void {
    switch (e.code) {
      case 'KeyW':
        if (this.controlState.thrustForward > 0 && e.code === 'KeyW') {
          this.controlState.thrustForward = 0;
        }
        break;
      case 'KeyS':
        this.controlState.thrustBackward = 0;
        break;
      case 'KeyA':
        this.controlState.yawLeft = 0;
        break;
      case 'KeyD':
        this.controlState.yawRight = 0;
        break;
      case 'KeyQ':
        this.controlState.rollLeft = 0;
        break;
      case 'KeyE':
        this.controlState.rollRight = 0;
        break;
      case 'KeyR':
        this.controlState.pitchUp = 0;
        break;
      case 'KeyF':
        this.controlState.pitchDown = 0;
        break;
    }
  }

  private onMouseDown(e: MouseEvent): void {
    if (e.button === 2) {
      this.mouseDown = true;
      this.lastMouse = { x: e.clientX, y: e.clientY };
    } else if (e.button === 0) {
      this.handleClick(e);
    }
  }

  private onMouseUp(e: MouseEvent): void {
    if (e.button === 2) {
      this.mouseDown = false;
    }
  }

  private onMouseMove(e: MouseEvent): void {
    if (this.mouseDown) {
      const dx = e.clientX - this.lastMouse.x;
      const dy = e.clientY - this.lastMouse.y;

      this.cameraOffset.theta -= dx * 0.005;
      this.cameraOffset.phi = Math.max(
        0.1,
        Math.min(Math.PI - 0.1, this.cameraOffset.phi - dy * 0.005)
      );

      this.lastMouse = { x: e.clientX, y: e.clientY };
    }
  }

  private onWheel(e: WheelEvent): void {
    e.preventDefault();
    const delta = e.deltaY * 0.01;
    this.cameraOffset.radius = Math.max(
      5,
      Math.min(100, this.cameraOffset.radius + delta * 2)
    );
  }

  private handleClick(e: MouseEvent): void {
    const rect = this.canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (this.callbacks.onTargetSelect) {
      this.callbacks.onTargetSelect(null);
    }
  }

  setCollisionSpheres(spheres: CollisionSphere[]): void {
    this.collisionSpheres = spheres;
  }

  update(deltaTime: number): { position: THREE.Vector3; rotation: THREE.Euler; thrustIntensity: number } {
    this.updateRotation(deltaTime);

    if (this.controlState.autoBrake) {
      this.updateAutoBrake();
    }

    this.updatePhysics(deltaTime);
    this.checkCollisions();
    this.updateCamera();

    const deltaVRemaining = calculateTsiolkovsky(
      this.shipState.specificImpulse,
      this.shipState.fuelMass,
      this.shipState.dryMass
    );

    if (this.callbacks.onFuelUpdate) {
      this.callbacks.onFuelUpdate(this.shipState.fuelMass, deltaVRemaining);
    }

    this.thrustIntensity = Math.max(
      this.controlState.thrustForward,
      this.controlState.thrustBackward * 0.5
    );

    return {
      position: new THREE.Vector3(
        this.shipState.position.x,
        this.shipState.position.y,
        this.shipState.position.z
      ),
      rotation: this.rotation.clone(),
      thrustIntensity: this.thrustIntensity
    };
  }

  private updateRotation(deltaTime: number): void {
    const rotSpeed = 1.5;
    const damping = 5;

    const pitchInput = (this.controlState.pitchUp - this.controlState.pitchDown) * rotSpeed;
    const yawInput = (this.controlState.yawRight - this.controlState.yawLeft) * rotSpeed;
    const rollInput = (this.controlState.rollRight - this.controlState.rollLeft) * rotSpeed;

    this.angularVelocity.x += (pitchInput - this.angularVelocity.x * damping) * deltaTime;
    this.angularVelocity.y += (yawInput - this.angularVelocity.y * damping) * deltaTime;
    this.angularVelocity.z += (rollInput - this.angularVelocity.z * damping) * deltaTime;

    this.rotation.x += this.angularVelocity.x * deltaTime;
    this.rotation.y += this.angularVelocity.y * deltaTime;
    this.rotation.z += this.angularVelocity.z * deltaTime;

    this.rotation.x = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, this.rotation.x));
    this.rotation.z = Math.max(-Math.PI, Math.min(Math.PI, this.rotation.z));

    this.shipState.orientation = {
      x: this.rotation.x,
      y: this.rotation.y,
      z: this.rotation.z
    };
  }

  private updateAutoBrake(): void {
    const velocity = new Vec3(
      this.shipState.velocity.x,
      this.shipState.velocity.y,
      this.shipState.velocity.z
    );

    const speed = velocity.length();
    if (speed < 0.1) {
      this.shipState.velocity = { x: 0, y: 0, z: 0 };
      this.autoBrakeActive = false;
      this.controlState.autoBrake = false;
      return;
    }

    this.autoBrakeActive = true;

    const retrograde = velocity.clone().normalize().multiplyScalar(-1);
    const quat = new THREE.Quaternion().setFromEuler(this.rotation);
    const forward = new THREE.Vector3(0, 0, 1).applyQuaternion(quat);

    const alignment = retrograde.dot(new Vec3(forward.x, forward.y, forward.z));

    if (alignment < 0.95) {
      const targetYaw = Math.atan2(retrograde.x, retrograde.z);
      const targetPitch = Math.asin(-retrograde.y);

      const yawDiff = this.normalizeAngle(targetYaw - this.rotation.y);
      const pitchDiff = this.normalizeAngle(targetPitch - this.rotation.x);

      this.rotation.y += Math.sign(yawDiff) * Math.min(Math.abs(yawDiff), 0.05);
      this.rotation.x += Math.sign(pitchDiff) * Math.min(Math.abs(pitchDiff), 0.05);
    } else {
      this.controlState.thrustForward = Math.min(1, speed / 100);
    }
  }

  private normalizeAngle(angle: number): number {
    while (angle > Math.PI) angle -= 2 * Math.PI;
    while (angle < -Math.PI) angle += 2 * Math.PI;
    return angle;
  }

  private updatePhysics(deltaTime: number): void {
    const quat = new THREE.Quaternion().setFromEuler(this.rotation);

    const thrustMagnitude = (this.controlState.thrustForward - this.controlState.thrustBackward * 0.5);

    if (thrustMagnitude !== 0 && this.shipState.fuelMass > 0) {
      const forwardDir = new THREE.Vector3(0, 0, 1).applyQuaternion(quat);
      const thrustDir = new Vec3(forwardDir.x, forwardDir.y, forwardDir.z);

      const effectiveThrust = this.shipState.thrust * Math.abs(thrustMagnitude);
      const effectiveDuration = deltaTime * Math.sign(thrustMagnitude);

      const tempState: ShipState = {
        ...this.shipState,
        thrust: effectiveThrust
      };

      const result = applyThrust(tempState, thrustDir, Math.abs(effectiveDuration));

      if (effectiveDuration < 0) {
        result.velocity.x = this.shipState.velocity.x - (result.velocity.x - this.shipState.velocity.x);
        result.velocity.y = this.shipState.velocity.y - (result.velocity.y - this.shipState.velocity.y);
        result.velocity.z = this.shipState.velocity.z - (result.velocity.z - this.shipState.velocity.z);
      }

      this.shipState = result;
    }

    this.shipState.position.x += this.shipState.velocity.x * deltaTime;
    this.shipState.position.y += this.shipState.velocity.y * deltaTime;
    this.shipState.position.z += this.shipState.velocity.z * deltaTime;

    this.shipState.time += deltaTime;
  }

  private checkCollisions(): void {
    const shipPos = new THREE.Vector3(
      this.shipState.position.x,
      this.shipState.position.y,
      this.shipState.position.z
    );
    const shipRadius = 5;

    for (const sphere of this.collisionSpheres) {
      const spherePos = new THREE.Vector3(
        sphere.position.x,
        sphere.position.y,
        sphere.position.z
      );

      const distance = shipPos.distanceTo(spherePos);
      const minDistance = shipRadius + sphere.radius;

      if (distance < minDistance) {
        const normal = shipPos.clone().sub(spherePos).normalize();
        const overlap = minDistance - distance;

        this.shipState.position.x += normal.x * overlap;
        this.shipState.position.y += normal.y * overlap;
        this.shipState.position.z += normal.z * overlap;

        const velocity = new THREE.Vector3(
          this.shipState.velocity.x,
          this.shipState.velocity.y,
          this.shipState.velocity.z
        );
        const dotProduct = velocity.dot(normal);

        if (dotProduct < 0) {
          const restitution = 0.3;
          velocity.sub(normal.multiplyScalar((1 + restitution) * dotProduct));

          this.shipState.velocity.x = velocity.x;
          this.shipState.velocity.y = velocity.y;
          this.shipState.velocity.z = velocity.z;
        }
      }
    }
  }

  private updateCamera(): void {
    const shipPos = new THREE.Vector3(
      this.shipState.position.x,
      this.shipState.position.y,
      this.shipState.position.z
    );

    if (this.thirdPersonCamera) {
      const offset = new THREE.Vector3().setFromSpherical(this.cameraOffset);
      const quat = new THREE.Quaternion().setFromEuler(this.rotation);
      offset.applyQuaternion(quat);

      const targetCamPos = shipPos.clone().add(offset);

      this.camera.position.lerp(targetCamPos, 0.1);

      const lookTarget = shipPos.clone();
      lookTarget.add(new THREE.Vector3(0, 2, 0));
      this.camera.lookAt(lookTarget);
    } else {
      const quat = new THREE.Quaternion().setFromEuler(this.rotation);
      const cockpitOffset = new THREE.Vector3(0, 1.5, 2).applyQuaternion(quat);
      const targetCamPos = shipPos.clone().add(cockpitOffset);

      this.camera.position.lerp(targetCamPos, 0.15);

      const lookDir = new THREE.Vector3(0, 0, 10).applyQuaternion(quat);
      this.camera.lookAt(shipPos.clone().add(lookDir));
    }
  }

  getShipState(): ShipState {
    return { ...this.shipState };
  }

  getVelocity(): THREE.Vector3 {
    return new THREE.Vector3(
      this.shipState.velocity.x,
      this.shipState.velocity.y,
      this.shipState.velocity.z
    );
  }

  getSpeed(): number {
    return Math.sqrt(
      this.shipState.velocity.x ** 2 +
      this.shipState.velocity.y ** 2 +
      this.shipState.velocity.z ** 2
    );
  }

  getFuelMass(): number {
    return this.shipState.fuelMass;
  }

  getDeltaVRemaining(): number {
    return calculateTsiolkovsky(
      this.shipState.specificImpulse,
      this.shipState.fuelMass,
      this.shipState.dryMass
    );
  }

  getThrustIntensity(): number {
    return this.thrustIntensity;
  }

  isAutoBraking(): boolean {
    return this.autoBrakeActive;
  }

  setShipState(state: Partial<ShipState>): void {
    this.shipState = { ...this.shipState, ...state };
  }

  setPosition(position: Vector3): void {
    this.shipState.position = { ...position };
  }

  setVelocity(velocity: Vector3): void {
    this.shipState.velocity = { ...velocity };
  }

  setRotation(rotation: THREE.Euler): void {
    this.rotation.copy(rotation);
    this.shipState.orientation = {
      x: rotation.x,
      y: rotation.y,
      z: rotation.z
    };
  }

  dispose(): void {
    window.removeEventListener('keydown', this.onKeyDown.bind(this));
    window.removeEventListener('keyup', this.onKeyUp.bind(this));
  }
}
