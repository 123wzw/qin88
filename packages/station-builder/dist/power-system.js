import { buildAdjacencyGraph, findConnectedComponents } from './station-graph';
export function calculatePowerBalance(station) {
    if (station.modules.length === 0) {
        return {
            totalGeneration: 0,
            totalConsumption: 0,
            balance: 0,
            poweredModules: 0,
            unpoweredModules: 0,
        };
    }
    const graph = buildAdjacencyGraph(station.modules);
    const components = findConnectedComponents(graph);
    let totalGeneration = 0;
    let totalConsumption = 0;
    let poweredModules = 0;
    let unpoweredModules = 0;
    for (const component of components) {
        const compModules = component
            .map((id) => graph.nodes.get(id))
            .filter((m) => m !== undefined);
        const compGeneration = compModules.reduce((sum, m) => sum + m.powerGeneration, 0);
        const compConsumption = compModules.reduce((sum, m) => sum + m.powerConsumption, 0);
        totalGeneration += compGeneration;
        totalConsumption += compConsumption;
        if (compGeneration >= compConsumption) {
            poweredModules += compModules.length;
        }
        else {
            const deficit = compConsumption - compGeneration;
            if (deficit <= 0) {
                poweredModules += compModules.length;
            }
            else {
                const sortedByPriority = [...compModules].sort((a, b) => {
                    const priorityA = getPowerPriority(a);
                    const priorityB = getPowerPriority(b);
                    return priorityB - priorityA;
                });
                let remainingPower = compGeneration;
                for (const m of sortedByPriority) {
                    if (remainingPower >= m.powerConsumption) {
                        remainingPower -= m.powerConsumption;
                        poweredModules++;
                    }
                    else {
                        unpoweredModules++;
                    }
                }
            }
        }
    }
    return {
        totalGeneration,
        totalConsumption,
        balance: totalGeneration - totalConsumption,
        poweredModules,
        unpoweredModules,
    };
}
function getPowerPriority(module) {
    switch (module.type) {
        case 'POWER':
            return 100;
        case 'HABITAT':
            return 90;
        case 'LABORATORY':
            return 80;
        case 'HUB':
            return 85;
        case 'FUEL_TANK':
            return 70;
        case 'STORAGE':
            return 60;
        case 'RADIATOR':
            return 95;
        case 'FACTORY':
            return 75;
        case 'SHIPYARD':
            return 72;
        case 'THRUSTER':
            return 65;
        case 'BEAM':
            return 50;
        default:
            return 50;
    }
}
export function calculateHeatBalance(station) {
    if (station.modules.length === 0) {
        return {
            totalGeneration: 0,
            totalDissipation: 0,
            balance: 0,
            overheatingModules: [],
        };
    }
    const graph = buildAdjacencyGraph(station.modules);
    const components = findConnectedComponents(graph);
    let totalGeneration = 0;
    let totalDissipation = 0;
    const overheatingModules = [];
    for (const component of components) {
        const compModules = component
            .map((id) => graph.nodes.get(id))
            .filter((m) => m !== undefined);
        const compGeneration = compModules.reduce((sum, m) => sum + m.heatGeneration, 0);
        const compDissipation = compModules.reduce((sum, m) => sum + m.heatDissipation, 0);
        totalGeneration += compGeneration;
        totalDissipation += compDissipation;
        if (compGeneration > compDissipation) {
            const heatRatio = compGeneration / Math.max(compDissipation, 1);
            const moduleHeatContribution = new Map();
            for (const m of compModules) {
                moduleHeatContribution.set(m.id, m.heatGeneration * heatRatio);
            }
            const sortedByHeat = [...compModules].sort((a, b) => (moduleHeatContribution.get(b.id) || 0) - (moduleHeatContribution.get(a.id) || 0));
            let currentHeat = compGeneration;
            let currentDissipation = compDissipation;
            for (const m of sortedByHeat) {
                const moduleHeat = moduleHeatContribution.get(m.id) || 0;
                if (moduleHeat > m.heatDissipation * 1.5) {
                    overheatingModules.push(m);
                }
                currentHeat -= m.heatGeneration;
                currentDissipation -= m.heatDissipation;
                if (currentHeat <= currentDissipation) {
                    break;
                }
            }
            if (heatRatio > 1.3) {
                for (const m of compModules) {
                    if (m.heatGeneration > m.heatDissipation * 2 && !overheatingModules.includes(m)) {
                        overheatingModules.push(m);
                    }
                }
            }
        }
    }
    return {
        totalGeneration,
        totalDissipation,
        balance: totalDissipation - totalGeneration,
        overheatingModules,
    };
}
export function findOverloadedModules(station) {
    const result = [];
    const powerBalance = calculatePowerBalance(station);
    const heatBalance = calculateHeatBalance(station);
    if (station.modules.length === 0) {
        return result;
    }
    const graph = buildAdjacencyGraph(station.modules);
    const components = findConnectedComponents(graph);
    for (const component of components) {
        const compModules = component
            .map((id) => graph.nodes.get(id))
            .filter((m) => m !== undefined);
        const compGeneration = compModules.reduce((sum, m) => sum + m.powerGeneration, 0);
        const compConsumption = compModules.reduce((sum, m) => sum + m.powerConsumption, 0);
        const compHeatGen = compModules.reduce((sum, m) => sum + m.heatGeneration, 0);
        const compHeatDiss = compModules.reduce((sum, m) => sum + m.heatDissipation, 0);
        const powerDeficit = compConsumption - compGeneration;
        const heatSurplus = compHeatGen - compHeatDiss;
        if (powerDeficit > 0) {
            const ratio = compConsumption / Math.max(compGeneration, 1);
            const sortedByConsumption = [...compModules].sort((a, b) => b.powerConsumption - a.powerConsumption);
            let remainingDeficit = powerDeficit;
            for (const m of sortedByConsumption) {
                if (m.powerConsumption === 0)
                    continue;
                if (remainingDeficit > 0) {
                    const share = Math.min(m.powerConsumption, remainingDeficit);
                    const overloadRatio = (m.powerConsumption + share) / Math.max(m.powerConsumption, 1);
                    const existing = result.find((r) => r.module.id === m.id);
                    if (existing) {
                        existing.type = 'both';
                        existing.overloadRatio = Math.max(existing.overloadRatio, overloadRatio);
                    }
                    else {
                        result.push({
                            module: m,
                            overloadRatio,
                            type: 'power',
                        });
                    }
                    remainingDeficit -= share;
                }
            }
        }
        if (heatSurplus > 0) {
            const ratio = compHeatGen / Math.max(compHeatDiss, 1);
            const sortedByHeat = [...compModules].sort((a, b) => b.heatGeneration - a.heatGeneration);
            let remainingSurplus = heatSurplus;
            for (const m of sortedByHeat) {
                if (m.heatGeneration === 0)
                    continue;
                if (remainingSurplus > 0) {
                    const share = Math.min(m.heatGeneration, remainingSurplus);
                    const overloadRatio = (m.heatGeneration + share) / Math.max(m.heatDissipation, m.heatGeneration, 1);
                    const existing = result.find((r) => r.module.id === m.id);
                    if (existing) {
                        existing.type = 'both';
                        existing.overloadRatio = Math.max(existing.overloadRatio, overloadRatio);
                    }
                    else {
                        result.push({
                            module: m,
                            overloadRatio,
                            type: 'heat',
                        });
                    }
                    remainingSurplus -= share;
                }
            }
        }
    }
    return result.sort((a, b) => b.overloadRatio - a.overloadRatio);
}
//# sourceMappingURL=power-system.js.map