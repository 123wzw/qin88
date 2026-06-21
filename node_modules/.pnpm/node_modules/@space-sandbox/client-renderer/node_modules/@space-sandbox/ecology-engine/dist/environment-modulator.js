export function temperatureModifier(species, temp) {
    const pref = species.climatePreference;
    const diff = Math.abs(temp - pref.optimalTemperature);
    const tolerance = pref.temperatureTolerance;
    if (diff <= tolerance * 0.25) {
        return 1.0;
    }
    if (diff <= tolerance) {
        const ratio = (diff - tolerance * 0.25) / (tolerance * 0.75);
        return 1.0 - 0.5 * ratio;
    }
    if (diff <= tolerance * 2) {
        const ratio = (diff - tolerance) / tolerance;
        return 0.5 * (1 - ratio);
    }
    return 0.05;
}
export function oxygenModifier(species, oxygenLevel) {
    const pref = species.climatePreference;
    const diff = oxygenLevel - pref.optimalOxygen;
    const tolerance = pref.oxygenTolerance;
    if (Math.abs(diff) <= tolerance * 0.25) {
        return 1.0;
    }
    if (Math.abs(diff) <= tolerance) {
        const ratio = (Math.abs(diff) - tolerance * 0.25) / (tolerance * 0.75);
        return 1.0 - 0.4 * ratio;
    }
    if (Math.abs(diff) <= tolerance * 2) {
        const ratio = (Math.abs(diff) - tolerance) / tolerance;
        return 0.6 * (1 - ratio);
    }
    return 0.1;
}
export function precipitationModifier(species, precipitation) {
    const pref = species.climatePreference;
    const diff = Math.abs(precipitation - pref.optimalPrecipitation);
    const tolerance = pref.precipitationTolerance;
    if (diff <= tolerance * 0.25) {
        return 1.0;
    }
    if (diff <= tolerance) {
        const ratio = (diff - tolerance * 0.25) / (tolerance * 0.75);
        return 1.0 - 0.35 * ratio;
    }
    if (diff <= tolerance * 2) {
        const ratio = (diff - tolerance) / tolerance;
        return 0.65 * (1 - ratio);
    }
    return 0.1;
}
export function applyEnvironmentEffects(ecosystem, _dt) {
    const env = ecosystem.environment;
    for (const species of ecosystem.species) {
        if (species.extinct)
            continue;
        const population = ecosystem.populations[species.id];
        if (!population)
            continue;
        const tempMod = temperatureModifier(species, env.temperature);
        const oxyMod = oxygenModifier(species, env.oxygenLevel);
        const precipMod = precipitationModifier(species, env.precipitation);
        population.growthRateModifier = tempMod * oxyMod * precipMod;
    }
}
export function calculateBiodiversityIndex(ecosystem) {
    const populations = [];
    let totalCount = 0;
    for (const species of ecosystem.species) {
        if (species.extinct)
            continue;
        const pop = ecosystem.populations[species.id];
        if (pop && pop.count > 0) {
            populations.push(pop);
            totalCount += pop.count;
        }
    }
    if (totalCount === 0 || populations.length <= 1) {
        return 0;
    }
    let sumPiSquared = 0;
    for (const pop of populations) {
        const pi = pop.count / totalCount;
        sumPiSquared += pi * pi;
    }
    return 1 - sumPiSquared;
}
export function calculateEcosystemStability(ecosystem) {
    const speciesCount = ecosystem.species.filter(s => !s.extinct).length;
    if (speciesCount === 0)
        return 0;
    let totalStability = 0;
    let validSpecies = 0;
    for (const species of ecosystem.species) {
        if (species.extinct)
            continue;
        const pop = ecosystem.populations[species.id];
        if (!pop || pop.history.length < 5) {
            totalStability += 0.5;
            validSpecies++;
            continue;
        }
        const recentHistory = pop.history.slice(-20);
        const counts = recentHistory.map(h => h.count);
        const mean = counts.reduce((a, b) => a + b, 0) / counts.length;
        if (mean <= 0) {
            totalStability += 0;
            validSpecies++;
            continue;
        }
        const variance = counts.reduce((sum, c) => sum + Math.pow(c - mean, 2), 0) / counts.length;
        const stdDev = Math.sqrt(variance);
        const coefficientOfVariation = stdDev / mean;
        const stability = Math.max(0, Math.min(1, 1 - coefficientOfVariation * 0.5));
        totalStability += stability;
        validSpecies++;
    }
    return validSpecies > 0 ? totalStability / validSpecies : 0;
}
//# sourceMappingURL=environment-modulator.js.map