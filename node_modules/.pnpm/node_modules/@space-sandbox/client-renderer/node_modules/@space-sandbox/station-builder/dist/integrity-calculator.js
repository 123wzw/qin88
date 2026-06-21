import { getModuleDefinition } from './module-definitions';
import { buildAdjacencyGraph, findConnectedComponents, isStructurallySupported, getGroundModules, } from './station-graph';
export function calculateCenterOfMass(modules) {
    if (modules.length === 0) {
        return { x: 0, y: 0, z: 0 };
    }
    let totalMass = 0;
    let sumX = 0;
    let sumY = 0;
    let sumZ = 0;
    for (const mod of modules) {
        totalMass += mod.mass;
        sumX += mod.position.x * mod.mass;
        sumY += mod.position.y * mod.mass;
        sumZ += mod.position.z * mod.mass;
    }
    if (totalMass === 0) {
        return { x: 0, y: 0, z: 0 };
    }
    return {
        x: sumX / totalMass,
        y: sumY / totalMass,
        z: sumZ / totalMass,
    };
}
export function calculateStructuralIntegrity(station) {
    const issues = [];
    const criticalModules = [];
    const unsupportedModules = [];
    if (station.modules.length === 0) {
        return {
            score: 0,
            issues: ['空间站没有任何舱段'],
            criticalModules: [],
            disconnectedComponents: [],
            unsupportedModules: [],
        };
    }
    const graph = buildAdjacencyGraph(station.modules);
    const groundModules = getGroundModules(graph);
    const components = findConnectedComponents(graph);
    if (components.length > 1) {
        issues.push(`空间站结构不连通，存在 ${components.length} 个独立部分`);
    }
    for (const mod of station.modules) {
        if (!isStructurallySupported(mod, graph, groundModules)) {
            unsupportedModules.push(mod.id);
            const def = getModuleDefinition(mod.type);
            issues.push(`舱段 ${def.name} (${mod.id}) 缺乏有效支撑`);
        }
    }
    let minStrength = Infinity;
    let totalStrength = 0;
    for (const mod of station.modules) {
        const def = getModuleDefinition(mod.type);
        const edges = graph.edges.get(mod.id);
        const connectionCount = edges ? edges.size : 0;
        const loadFactor = connectionCount > 0 ? 1 / connectionCount : 1;
        const effectiveStrength = def.structuralStrength * loadFactor;
        if (effectiveStrength < minStrength) {
            minStrength = effectiveStrength;
        }
        totalStrength += def.structuralStrength;
    }
    const avgStrength = totalStrength / station.modules.length;
    for (const [moduleId, edges] of graph.edges) {
        if (edges.size === 1) {
            const mod = graph.nodes.get(moduleId);
            if (mod && !groundModules.has(moduleId)) {
                const def = getModuleDefinition(mod.type);
                criticalModules.push(moduleId);
                if (edges.size === 1) {
                    issues.push(`舱段 ${def.name} (${moduleId}) 只有单点连接，存在结构风险`);
                }
            }
        }
    }
    const com = calculateCenterOfMass(station.modules);
    const groundPositions = Array.from(groundModules).map((id) => graph.nodes.get(id).position);
    const avgGroundX = groundPositions.reduce((s, p) => s + p.x, 0) / Math.max(groundPositions.length, 1);
    const avgGroundZ = groundPositions.reduce((s, p) => s + p.z, 0) / Math.max(groundPositions.length, 1);
    const horizontalOffset = Math.sqrt(Math.pow(com.x - avgGroundX, 2) + Math.pow(com.z - avgGroundZ, 2));
    const heightFactor = Math.max(0, 1 - (com.y / 50));
    const offsetFactor = Math.max(0, 1 - (horizontalOffset / 20));
    const connectivityFactor = components.length === 1 ? 1 : 1 / components.length;
    const supportFactor = station.modules.length > 0
        ? 1 - (unsupportedModules.length / station.modules.length)
        : 1;
    const strengthFactor = Math.min(avgStrength / 100, 1);
    const criticalFactor = station.modules.length > 0
        ? 1 - (criticalModules.length / station.modules.length) * 0.5
        : 1;
    const rawScore = (connectivityFactor * 0.25 +
        supportFactor * 0.25 +
        heightFactor * 0.15 +
        offsetFactor * 0.15 +
        strengthFactor * 0.1 +
        criticalFactor * 0.1) * 100;
    const score = Math.max(0, Math.min(100, Math.round(rawScore)));
    return {
        score,
        issues,
        criticalModules,
        disconnectedComponents: components,
        unsupportedModules,
    };
}
export function simulateModuleRemoval(station, moduleId) {
    const targetModule = station.modules.find((m) => m.id === moduleId);
    if (!targetModule) {
        return [];
    }
    const graph = buildAdjacencyGraph(station.modules);
    const groundModules = getGroundModules(graph);
    const componentsAfterRemoval = findConnectedComponents(graph, moduleId);
    const groundModulesAfterRemoval = new Set();
    for (const id of groundModules) {
        if (id !== moduleId) {
            groundModulesAfterRemoval.add(id);
        }
    }
    const fallingModules = [];
    for (const component of componentsAfterRemoval) {
        const hasGroundContact = component.some((id) => groundModulesAfterRemoval.has(id));
        if (!hasGroundContact) {
            for (const id of component) {
                const mod = graph.nodes.get(id);
                if (mod) {
                    fallingModules.push(mod);
                }
            }
        }
        else {
            for (const id of component) {
                const mod = graph.nodes.get(id);
                if (!mod)
                    continue;
                const subGraph = {
                    nodes: new Map(),
                    edges: new Map(),
                };
                for (const cid of component) {
                    const cm = graph.nodes.get(cid);
                    if (cm) {
                        subGraph.nodes.set(cid, cm);
                        const originalEdges = graph.edges.get(cid);
                        if (originalEdges) {
                            subGraph.edges.set(cid, new Set(Array.from(originalEdges).filter((eid) => component.includes(eid))));
                        }
                    }
                }
                if (!isStructurallySupported(mod, subGraph, groundModulesAfterRemoval)) {
                    fallingModules.push(mod);
                }
            }
        }
    }
    return fallingModules;
}
export function findWeakPoints(station) {
    if (station.modules.length === 0) {
        return [];
    }
    const weakPoints = [];
    const graph = buildAdjacencyGraph(station.modules);
    const groundModules = getGroundModules(graph);
    for (const mod of station.modules) {
        const falling = simulateModuleRemoval(station, mod.id);
        const dependencyCount = falling.length;
        if (dependencyCount > 0 || groundModules.has(mod.id)) {
            let riskLevel = 'low';
            const totalModules = station.modules.length - 1;
            const lossRatio = totalModules > 0 ? dependencyCount / totalModules : 0;
            if (lossRatio >= 0.5 || dependencyCount >= 10) {
                riskLevel = 'critical';
            }
            else if (lossRatio >= 0.3 || dependencyCount >= 5) {
                riskLevel = 'high';
            }
            else if (lossRatio >= 0.1 || dependencyCount >= 2) {
                riskLevel = 'medium';
            }
            else if (dependencyCount >= 1 || groundModules.has(mod.id)) {
                riskLevel = 'low';
            }
            const edges = graph.edges.get(mod.id);
            const singlePointFailure = edges && edges.size === 1 && !groundModules.has(mod.id);
            if (singlePointFailure && riskLevel === 'low') {
                riskLevel = 'medium';
            }
            weakPoints.push({
                moduleId: mod.id,
                dependencyCount,
                riskLevel,
            });
        }
    }
    return weakPoints.sort((a, b) => b.dependencyCount - a.dependencyCount);
}
//# sourceMappingURL=integrity-calculator.js.map