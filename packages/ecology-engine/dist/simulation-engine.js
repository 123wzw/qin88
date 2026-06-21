import { solveMultiSpeciesLV } from './lotka-volterra';
import { applyEnvironmentEffects, calculateBiodiversityIndex, calculateEcosystemStability } from './environment-modulator';
function generateEventId() {
    return 'evt_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
}
export class EcosystemSimulator {
    ecosystem;
    constructor(ecosystem) {
        this.ecosystem = ecosystem;
    }
    step(dt) {
        applyEnvironmentEffects(this.ecosystem, dt);
        const activeSpecies = this.ecosystem.species.filter(s => !s.extinct);
        if (activeSpecies.length > 0) {
            const populations = activeSpecies.map(s => this.ecosystem.populations[s.id]?.count ?? 0);
            const growthRates = activeSpecies.map(s => {
                const pop = this.ecosystem.populations[s.id];
                const mod = pop?.growthRateModifier ?? 1.0;
                return s.baseGrowthRate * mod;
            });
            const newPopulations = solveMultiSpeciesLV(populations, this.ecosystem.interactionMatrix, growthRates, dt);
            activeSpecies.forEach((species, i) => {
                const pop = this.ecosystem.populations[species.id];
                if (!pop)
                    return;
                let newCount = newPopulations[i];
                const carryingCapacity = this.ecosystem.carryingCapacities[species.id] ?? species.carryingCapacity;
                if (newCount > carryingCapacity) {
                    const excessRatio = (newCount - carryingCapacity) / newCount;
                    newCount = carryingCapacity + (newCount - carryingCapacity) * Math.exp(-excessRatio * 2);
                }
                pop.count = newCount;
                const record = {
                    time: this.ecosystem.environment.time,
                    count: pop.count
                };
                pop.history.push(record);
                if (pop.history.length > 200) {
                    pop.history = pop.history.slice(-200);
                }
            });
        }
        this.ecosystem.environment.time += dt;
        this.checkExtinctions();
        const stepEvents = this.detectEvents();
        const biodiversityIndex = calculateBiodiversityIndex(this.ecosystem);
        const stabilityIndex = calculateEcosystemStability(this.ecosystem);
        const populationsSnapshot = {};
        for (const species of this.ecosystem.species) {
            const pop = this.ecosystem.populations[species.id];
            populationsSnapshot[species.id] = pop?.count ?? 0;
        }
        const stepResult = {
            time: this.ecosystem.environment.time,
            dt,
            populations: populationsSnapshot,
            environment: { ...this.ecosystem.environment },
            biodiversityIndex,
            stabilityIndex,
            events: stepEvents
        };
        this.ecosystem.history.push(stepResult);
        if (this.ecosystem.history.length > 500) {
            this.ecosystem.history = this.ecosystem.history.slice(-500);
        }
        return stepResult;
    }
    simulateTo(targetTime) {
        const steps = [];
        const defaultDt = 1;
        while (this.ecosystem.environment.time < targetTime) {
            const remaining = targetTime - this.ecosystem.environment.time;
            const dt = Math.min(defaultDt, remaining);
            const step = this.step(dt);
            steps.push(step);
        }
        return steps;
    }
    addSpecies(species, initialPopulation) {
        if (this.ecosystem.species.some(s => s.id === species.id)) {
            return {
                success: false,
                speciesId: species.id,
                action: 'add',
                message: `物种 ${species.name} (${species.id}) 已存在于生态系统中`,
                populationChange: 0
            };
        }
        const population = {
            speciesId: species.id,
            count: Math.max(0, initialPopulation),
            history: [{
                    time: this.ecosystem.environment.time,
                    count: Math.max(0, initialPopulation)
                }],
            growthRateModifier: 1.0
        };
        this.ecosystem.species.push(species);
        this.ecosystem.populations[species.id] = population;
        this.ecosystem.carryingCapacities[species.id] = species.carryingCapacity;
        this.expandInteractionMatrix();
        const event = {
            id: generateEventId(),
            type: 'species_introduction',
            time: this.ecosystem.environment.time,
            speciesIds: [species.id],
            description: `新物种 ${species.name} 已添加到生态系统，初始种群: ${initialPopulation}`,
            severity: initialPopulation > species.carryingCapacity * 0.5 ? 'medium' : 'low'
        };
        this.ecosystem.events.push(event);
        return {
            success: true,
            speciesId: species.id,
            action: 'add',
            message: `物种 ${species.name} 成功添加，初始种群: ${initialPopulation}`,
            populationChange: initialPopulation,
            triggeredEvent: event
        };
    }
    removeSpecies(speciesId, amount, playerId) {
        const species = this.ecosystem.species.find(s => s.id === speciesId);
        if (!species) {
            return {
                success: false,
                speciesId,
                playerId,
                action: 'remove',
                message: `未找到物种 ID: ${speciesId}`,
                populationChange: 0
            };
        }
        const pop = this.ecosystem.populations[speciesId];
        if (!pop) {
            return {
                success: false,
                speciesId,
                playerId,
                action: 'remove',
                message: `物种 ${species.name} 没有种群数据`,
                populationChange: 0
            };
        }
        const actualRemoval = Math.min(amount, pop.count);
        pop.count -= actualRemoval;
        pop.history.push({
            time: this.ecosystem.environment.time,
            count: pop.count
        });
        let triggeredEvent;
        if (pop.count <= 0 && !species.extinct) {
            species.extinct = true;
            species.extinctionTime = this.ecosystem.environment.time;
            pop.count = 0;
            triggeredEvent = {
                id: generateEventId(),
                type: 'extinction',
                time: this.ecosystem.environment.time,
                speciesIds: [speciesId],
                description: playerId
                    ? `物种 ${species.name} 因玩家捕猎而灭绝`
                    : `物种 ${species.name} 已灭绝`,
                severity: 'critical'
            };
            this.ecosystem.events.push(triggeredEvent);
        }
        else if (actualRemoval > 0) {
            const ratio = actualRemoval / (pop.count + actualRemoval);
            if (ratio > 0.3) {
                triggeredEvent = {
                    id: generateEventId(),
                    type: 'population_crash',
                    time: this.ecosystem.environment.time,
                    speciesIds: [speciesId],
                    description: playerId
                        ? `玩家捕猎导致 ${species.name} 种群减少 ${Math.round(ratio * 100)}%`
                        : `${species.name} 种群减少 ${Math.round(ratio * 100)}%`,
                    severity: ratio > 0.6 ? 'high' : 'medium'
                };
                this.ecosystem.events.push(triggeredEvent);
            }
        }
        return {
            success: true,
            speciesId,
            playerId,
            action: 'remove',
            message: playerId
                ? `玩家移除了 ${actualRemoval} 个 ${species.name} 个体`
                : `移除了 ${actualRemoval} 个 ${species.name} 个体`,
            populationChange: -actualRemoval,
            triggeredEvent
        };
    }
    introduceSpecies(species, playerId) {
        const invasiveSpecies = {
            ...species,
            isInvasive: true,
            introducedBy: playerId
        };
        const initialPopulation = Math.max(10, Math.floor(species.carryingCapacity * 0.01));
        const result = this.addSpecies(invasiveSpecies, initialPopulation);
        if (result.success) {
            const event = {
                id: generateEventId(),
                type: 'invasive_outbreak',
                time: this.ecosystem.environment.time,
                speciesIds: [species.id],
                description: `玩家 ${playerId} 引入外来物种 ${species.name}，可能引发生态入侵`,
                severity: 'high',
                data: { playerId, initialPopulation }
            };
            this.ecosystem.events.push(event);
            result.triggeredEvent = event;
        }
        return {
            ...result,
            playerId,
            action: 'introduce'
        };
    }
    checkExtinctions() {
        const events = [];
        for (const species of this.ecosystem.species) {
            if (species.extinct)
                continue;
            const pop = this.ecosystem.populations[species.id];
            if (!pop)
                continue;
            if (pop.count < 1) {
                species.extinct = true;
                species.extinctionTime = this.ecosystem.environment.time;
                pop.count = 0;
                const event = {
                    id: generateEventId(),
                    type: 'extinction',
                    time: this.ecosystem.environment.time,
                    speciesIds: [species.id],
                    description: `物种 ${species.name} 已灭绝`,
                    severity: 'critical'
                };
                events.push(event);
                this.ecosystem.events.push(event);
            }
        }
        return events;
    }
    detectEvents() {
        const events = [];
        for (const species of this.ecosystem.species) {
            if (species.extinct)
                continue;
            const pop = this.ecosystem.populations[species.id];
            if (!pop || pop.history.length < 3)
                continue;
            const recent = pop.history.slice(-5);
            if (recent.length < 3)
                continue;
            const trend = this.calculateTrend(recent);
            const carryingCapacity = this.ecosystem.carryingCapacities[species.id] ?? species.carryingCapacity;
            const currentRatio = pop.count / carryingCapacity;
            if (trend === 'increasing' && currentRatio > 0.8) {
                const recentGrowth = (pop.count - recent[0].count) / Math.max(1, recent[0].count);
                if (recentGrowth > 0.3) {
                    const event = {
                        id: generateEventId(),
                        type: species.isInvasive ? 'invasive_outbreak' : 'population_boom',
                        time: this.ecosystem.environment.time,
                        speciesIds: [species.id],
                        description: species.isInvasive
                            ? `入侵物种 ${species.name} 种群爆发，已达承载力 ${Math.round(currentRatio * 100)}%`
                            : `${species.name} 种群爆发，已达承载力 ${Math.round(currentRatio * 100)}%`,
                        severity: currentRatio > 0.95 ? 'high' : 'medium'
                    };
                    events.push(event);
                    this.ecosystem.events.push(event);
                }
            }
            if (trend === 'decreasing' && pop.count < carryingCapacity * 0.1) {
                const event = {
                    id: generateEventId(),
                    type: 'population_crash',
                    time: this.ecosystem.environment.time,
                    speciesIds: [species.id],
                    description: `${species.name} 种群急剧下降，仅剩 ${Math.round(pop.count)} 个体`,
                    severity: pop.count < 20 ? 'critical' : 'high'
                };
                events.push(event);
                this.ecosystem.events.push(event);
            }
            if (species.isInvasive && currentRatio > 0.7) {
                for (const otherSpecies of this.ecosystem.species) {
                    if (otherSpecies.id === species.id || otherSpecies.extinct)
                        continue;
                    if (otherSpecies.trophicLevel !== species.trophicLevel)
                        continue;
                    const otherPop = this.ecosystem.populations[otherSpecies.id];
                    if (!otherPop)
                        continue;
                    const otherTrend = this.getPopulationTrend(otherSpecies.id, 10);
                    const otherRatio = otherPop.count / (this.ecosystem.carryingCapacities[otherSpecies.id] ?? otherSpecies.carryingCapacity);
                    if (otherTrend === 'decreasing' && otherRatio < 0.3) {
                        const exclusionEvent = {
                            id: generateEventId(),
                            type: 'competitive_exclusion',
                            time: this.ecosystem.environment.time,
                            speciesIds: [species.id, otherSpecies.id],
                            description: `入侵物种 ${species.name} 竞争排斥 ${otherSpecies.name}，后者种群严重下降`,
                            severity: 'high'
                        };
                        events.push(exclusionEvent);
                        this.ecosystem.events.push(exclusionEvent);
                    }
                }
            }
        }
        const stability = calculateEcosystemStability(this.ecosystem);
        if (stability < 0.3 && this.ecosystem.history.length > 10) {
            const recentHistory = this.ecosystem.history.slice(-5);
            const recentStabilityAvg = recentHistory.reduce((s, h) => s + h.stabilityIndex, 0) / recentHistory.length;
            if (recentStabilityAvg < 0.3) {
                const instabilityEvent = {
                    id: generateEventId(),
                    type: 'ecosystem_instability',
                    time: this.ecosystem.environment.time,
                    speciesIds: this.ecosystem.species.filter(s => !s.extinct).map(s => s.id),
                    description: `生态系统稳定性严重下降，当前稳定指数: ${stability.toFixed(3)}`,
                    severity: stability < 0.15 ? 'critical' : 'high'
                };
                events.push(instabilityEvent);
                this.ecosystem.events.push(instabilityEvent);
            }
        }
        return events;
    }
    getPopulationTrend(speciesId, window = 10) {
        const pop = this.ecosystem.populations[speciesId];
        if (!pop || pop.history.length < 2)
            return 'stable';
        const recent = pop.history.slice(-Math.min(window, pop.history.length));
        return this.calculateTrend(recent);
    }
    getCurrentState() {
        return {
            ...this.ecosystem,
            environment: { ...this.ecosystem.environment },
            populations: { ...this.ecosystem.populations },
            history: [...this.ecosystem.history],
            events: [...this.ecosystem.events],
            species: this.ecosystem.species.map(s => ({ ...s })),
            interactionMatrix: this.ecosystem.interactionMatrix.map(row => [...row]),
            carryingCapacities: { ...this.ecosystem.carryingCapacities }
        };
    }
    calculateTrend(records) {
        if (records.length < 2)
            return 'stable';
        const n = records.length;
        let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0;
        for (let i = 0; i < n; i++) {
            sumX += i;
            sumY += Math.log(Math.max(1, records[i].count));
            sumXY += i * Math.log(Math.max(1, records[i].count));
            sumX2 += i * i;
        }
        const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
        const threshold = 0.01;
        if (slope > threshold)
            return 'increasing';
        if (slope < -threshold)
            return 'decreasing';
        return 'stable';
    }
    expandInteractionMatrix() {
        const n = this.ecosystem.species.length;
        const currentSize = this.ecosystem.interactionMatrix.length;
        if (currentSize === n)
            return;
        if (currentSize === 0) {
            this.ecosystem.interactionMatrix = [[0]];
            return;
        }
        const newMatrix = [];
        for (let i = 0; i < n; i++) {
            newMatrix[i] = new Array(n).fill(0);
            for (let j = 0; j < currentSize && i < currentSize; j++) {
                newMatrix[i][j] = this.ecosystem.interactionMatrix[i]?.[j] ?? 0;
            }
        }
        this.ecosystem.interactionMatrix = newMatrix;
    }
}
//# sourceMappingURL=simulation-engine.js.map