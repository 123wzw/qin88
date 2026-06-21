import { getModuleDefinition } from './module-definitions';
function oppositeFace(face) {
    const opposites = {
        top: 'bottom',
        bottom: 'top',
        front: 'back',
        back: 'front',
        left: 'right',
        right: 'left',
    };
    return opposites[face];
}
function getConnectionWorldPosition(module, offset) {
    return {
        x: module.position.x + offset.x,
        y: module.position.y + offset.y,
        z: module.position.z + offset.z,
    };
}
function positionsEqual(a, b, tolerance = 0.01) {
    return (Math.abs(a.x - b.x) < tolerance &&
        Math.abs(a.y - b.y) < tolerance &&
        Math.abs(a.z - b.z) < tolerance);
}
export function buildAdjacencyGraph(modules) {
    const nodes = new Map();
    const edges = new Map();
    modules.forEach((m) => {
        nodes.set(m.id, m);
        edges.set(m.id, new Set());
    });
    for (let i = 0; i < modules.length; i++) {
        const moduleA = modules[i];
        const defA = getModuleDefinition(moduleA.type);
        for (let j = i + 1; j < modules.length; j++) {
            const moduleB = modules[j];
            const defB = getModuleDefinition(moduleB.type);
            let connected = false;
            for (const connA of defA.connectionPoints) {
                const worldPosA = getConnectionWorldPosition(moduleA, connA.offset);
                for (const connB of defB.connectionPoints) {
                    if (connB.face !== oppositeFace(connA.face))
                        continue;
                    const worldPosB = getConnectionWorldPosition(moduleB, connB.offset);
                    if (positionsEqual(worldPosA, worldPosB)) {
                        connected = true;
                        break;
                    }
                }
                if (connected)
                    break;
            }
            if (connected) {
                edges.get(moduleA.id).add(moduleB.id);
                edges.get(moduleB.id).add(moduleA.id);
            }
        }
    }
    return { nodes, edges };
}
export function findConnectedComponents(graph, removedModuleId) {
    const visited = new Set();
    const components = [];
    const activeNodes = new Set(graph.nodes.keys());
    if (removedModuleId) {
        activeNodes.delete(removedModuleId);
    }
    for (const nodeId of activeNodes) {
        if (visited.has(nodeId))
            continue;
        const component = [];
        const queue = [nodeId];
        visited.add(nodeId);
        while (queue.length > 0) {
            const current = queue.shift();
            component.push(current);
            const neighbors = graph.edges.get(current);
            if (!neighbors)
                continue;
            for (const neighbor of neighbors) {
                if (!activeNodes.has(neighbor))
                    continue;
                if (visited.has(neighbor))
                    continue;
                visited.add(neighbor);
                queue.push(neighbor);
            }
        }
        if (component.length > 0) {
            components.push(component);
        }
    }
    return components;
}
export function isStructurallySupported(module, graph, groundModules) {
    if (groundModules.has(module.id)) {
        return true;
    }
    const visited = new Set();
    const queue = [module.id];
    visited.add(module.id);
    while (queue.length > 0) {
        const current = queue.shift();
        if (groundModules.has(current)) {
            return true;
        }
        const currentModule = graph.nodes.get(current);
        if (!currentModule)
            continue;
        const neighbors = graph.edges.get(current);
        if (!neighbors)
            continue;
        for (const neighborId of neighbors) {
            if (visited.has(neighborId))
                continue;
            const neighbor = graph.nodes.get(neighborId);
            if (!neighbor)
                continue;
            if (neighbor.position.y < currentModule.position.y ||
                (neighbor.position.y === currentModule.position.y && neighbor.position.y <= 0)) {
                visited.add(neighborId);
                queue.push(neighborId);
            }
        }
    }
    return false;
}
export function getGroundModules(graph) {
    const groundModules = new Set();
    let minY = Infinity;
    for (const mod of graph.nodes.values()) {
        if (mod.position.y < minY) {
            minY = mod.position.y;
        }
    }
    for (const [id, mod] of graph.nodes) {
        if (Math.abs(mod.position.y - minY) < 0.01) {
            groundModules.add(id);
        }
    }
    return groundModules;
}
//# sourceMappingURL=station-graph.js.map