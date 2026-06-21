import type { Station, Module, ModuleType as ModuleTypeEnum, Coordinate3D, Face } from './types';
import { ModuleType } from './types';
import { getModuleDefinition } from './module-definitions';
import { buildAdjacencyGraph, findConnectedComponents, isStructurallySupported, getGroundModules } from './station-graph';
import { calculateCenterOfMass, simulateModuleRemoval, calculateStructuralIntegrity } from './integrity-calculator';

let moduleCounter = 0;

function generateModuleId(): string {
  moduleCounter++;
  return `mod_${Date.now().toString(36)}_${moduleCounter.toString(36)}`;
}

function generateStationId(): string {
  return `station_${Date.now().toString(36)}`;
}

function oppositeFace(face: Face): Face {
  const opposites: Record<Face, Face> = {
    top: 'bottom',
    bottom: 'top',
    front: 'back',
    back: 'front',
    left: 'right',
    right: 'left',
  };
  return opposites[face];
}

function getConnectionWorldPosition(
  module: Module,
  offset: Coordinate3D,
): Coordinate3D {
  return {
    x: module.position.x + offset.x,
    y: module.position.y + offset.y,
    z: module.position.z + offset.z,
  };
}

function positionsEqual(a: Coordinate3D, b: Coordinate3D, tolerance: number = 0.01): boolean {
  return (
    Math.abs(a.x - b.x) < tolerance &&
    Math.abs(a.y - b.y) < tolerance &&
    Math.abs(a.z - b.z) < tolerance
  );
}

export function createStation(name: string): Station {
  moduleCounter = 0;
  return {
    id: generateStationId(),
    name,
    modules: [],
    centerOfMass: { x: 0, y: 0, z: 0 },
    totalMass: 0,
    totalPower: 0,
    totalHeat: 0,
    structuralIntegrity: 0,
  };
}

export function validateConnection(station: Station, newModule: Module): { valid: boolean; reason?: string } {
  if (station.modules.length === 0) {
    return { valid: true };
  }

  const newDef = getModuleDefinition(newModule.type);

  for (const existing of station.modules) {
    const existingDef = getModuleDefinition(existing.type);

    if (positionsEqual(existing.position, newModule.position)) {
      return { valid: false, reason: '位置已被其他舱段占用' };
    }

    for (const newConn of newDef.connectionPoints) {
      const newWorldPos = getConnectionWorldPosition(newModule, newConn.offset);

      for (const existingConn of existingDef.connectionPoints) {
        if (existingConn.face !== oppositeFace(newConn.face)) continue;

        const existingWorldPos = getConnectionWorldPosition(existing, existingConn.offset);

        if (positionsEqual(newWorldPos, existingWorldPos)) {
          return { valid: true };
        }
      }
    }
  }

  return { valid: false, reason: '新舱段无法连接到现有结构，请调整位置使其与已有舱段的连接点对齐' };
}

function createModuleFromType(
  moduleType: ModuleTypeEnum,
  position: Coordinate3D,
  rotation: Coordinate3D,
): Module {
  const def = getModuleDefinition(moduleType);
  return {
    id: generateModuleId(),
    type: moduleType,
    position: { ...position },
    rotation: { ...rotation },
    mass: def.baseMass,
    powerConsumption: def.basePowerConsumption,
    powerGeneration: def.basePowerGeneration,
    heatGeneration: def.baseHeatGeneration,
    heatDissipation: def.baseHeatDissipation,
    capacity: def.baseCapacity,
    cost: def.baseCost,
  };
}

function updateStationStats(station: Station): Station {
  const totalMass = station.modules.reduce((sum, m) => sum + m.mass, 0);
  const totalPower = station.modules.reduce(
    (sum, m) => sum + m.powerGeneration - m.powerConsumption,
    0,
  );
  const totalHeat = station.modules.reduce(
    (sum, m) => sum + m.heatGeneration - m.heatDissipation,
    0,
  );
  const centerOfMass = calculateCenterOfMass(station.modules);
  const integrity = calculateStructuralIntegrity(station);

  return {
    ...station,
    totalMass,
    totalPower,
    totalHeat,
    centerOfMass,
    structuralIntegrity: integrity.score,
  };
}

export function addModule(
  station: Station,
  moduleType: ModuleTypeEnum,
  position: Coordinate3D,
  rotation: Coordinate3D,
): { station: Station; module: Module; valid: boolean; reason?: string; detachedModules?: Module[] } {
  const newModule = createModuleFromType(moduleType, position, rotation);

  const validation = validateConnection(station, newModule);
  if (!validation.valid) {
    return {
      station,
      module: newModule,
      valid: false,
      reason: validation.reason,
    };
  }

  const updatedModules = [...station.modules, newModule];
  let tempStation: Station = {
    ...station,
    modules: updatedModules,
  };

  const graph = buildAdjacencyGraph(tempStation.modules);
  const groundModules = getGroundModules(graph);
  const components = findConnectedComponents(graph);

  if (components.length > 1) {
    return {
      station,
      module: newModule,
      valid: false,
      reason: '添加后会产生不连通的独立结构',
    };
  }

  const detachedModules: Module[] = [];
  const stillSupported: Module[] = [];

  for (const mod of tempStation.modules) {
    if (isStructurallySupported(mod, graph, groundModules)) {
      stillSupported.push(mod);
    } else {
      if (mod.id !== newModule.id) {
        detachedModules.push(mod);
      }
    }
  }

  const finalModules = detachedModules.length > 0
    ? stillSupported.filter((m) => !detachedModules.some((d) => d.id === m.id))
    : updatedModules;

  let finalStation: Station = {
    ...station,
    modules: finalModules,
  };

  finalStation = updateStationStats(finalStation);

  return {
    station: finalStation,
    module: newModule,
    valid: true,
    detachedModules: detachedModules.length > 0 ? detachedModules : undefined,
  };
}

export function removeModule(
  station: Station,
  moduleId: string,
): { station: Station; removedModule?: Module; detachedModules: Module[] } {
  const targetModule = station.modules.find((m) => m.id === moduleId);
  if (!targetModule) {
    return {
      station,
      detachedModules: [],
    };
  }

  const fallingModules = simulateModuleRemoval(station, moduleId);
  const allRemovedIds = new Set<string>([moduleId, ...fallingModules.map((m) => m.id)]);

  const remainingModules = station.modules.filter((m) => !allRemovedIds.has(m.id));

  let finalStation: Station = {
    ...station,
    modules: remainingModules,
  };

  finalStation = updateStationStats(finalStation);

  return {
    station: finalStation,
    removedModule: targetModule,
    detachedModules: fallingModules,
  };
}
