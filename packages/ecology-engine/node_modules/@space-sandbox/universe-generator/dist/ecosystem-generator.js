/**
 * 生态系统生成器模块
 * 基于行星环境参数生成完整的生态系统，包括：
 * - 生物命名（科幻名 + 拉丁双名法）
 * - 物种生成（基于环境适应性）
 * - 食物链构建（生产者→初级消费者→次级消费者→顶级捕食者→分解者）
 * - Lotka-Volterra 种群动力学参数
 * - 承载力计算
 * - 生物样本生成
 */
import { Mulberry32, mixSeeds, hashCoordinate3D } from './hash';
const SALT_ECOSYSTEM = 0x45434f53;
const SALT_SPECIES = 0x53504543;
const SALT_BIOSAMPLE = 0x42494f53;
const NAME_PREFIXES = [
    'Crimson', 'Frost', 'Shadow', 'Crystal', 'Ember', 'Void', 'Stellar', 'Nebula',
    'Silver', 'Golden', 'Obsidian', 'Emerald', 'Sapphire', 'Amber', 'Jade', 'Ruby',
    'Thunder', 'Storm', 'Mist', 'Dusk', 'Dawn', 'Aurora', 'Eclipse', 'Solar',
    'Lunar', 'Cosmic', 'Primal', 'Ancient', 'Deep', 'Shimmer', 'Glow', 'Dread',
    'Swift', 'Iron', 'Stone', 'Glass', 'Bone', 'Ash', 'Moss', 'Cinder', 'Plasma',
];
const NAME_SUFFIXES = [
    'Glider', 'Stalker', 'Crawler', 'Wyrm', 'Phoenix', 'Leviathan', 'Sprite', 'Drone',
    'Hawk', 'Serpent', 'Bear', 'Wolf', 'Fox', 'Deer', 'Turtle', 'Jellyfish',
    'Crab', 'Moth', 'Beetle', 'Lizard', 'Frog', 'Whale', 'Shark', 'Octopus',
    'Raptor', 'Mantis', 'Scorpion', 'Slug', 'Coral', 'Fern', 'Mushroom', 'Lichen',
    'Bloom', 'Reef', 'Cactus', 'Vine', 'Thorn', 'Root', 'Frond', 'Tendril',
];
const LATIN_PREFIXES = [
    'Cryo', 'Pyro', 'Aero', 'Hydro', 'Geo', 'Bio', 'Xeno', 'Nebulo',
    'Stello', 'Lunaro', 'Solare', 'Astro', 'Cosmo', 'Terra', 'Mare', 'Nivis',
    'Silva', 'Saxum', 'Ignis', 'Umbra', 'Lux', 'Aurum', 'Argentum', 'Ferrum',
    'Velox', 'Gravis', 'Tenax', 'Noctis', 'Diei', 'Vivax', 'Mortis', 'Aether',
];
const LATIN_SUFFIXES = [
    'rex', 'draco', 'vulpes', 'serpens', 'aquila', 'ursus', 'cervus', 'testudo',
    'cetus', 'piscis', 'avis', 'insectum', 'aranea', 'musca', 'formica', 'scarabaeus',
    'virens', 'alba', 'nigra', 'rubra', 'caerulea', 'flavens', 'purpurea', 'aurea',
    'giganteus', 'minimus', 'sapiens', 'ferox', 'docilis', 'nocturnus', 'diurnus', 'aquadulcis',
];
const MEDICINAL_PROPERTIES = ['antibiotic', 'analgesic', 'anti_cancer', 'stimulant', 'sedative'];
function temperatureToClimate(temp) {
    const celsius = temp - 273.15;
    if (celsius < -30)
        return 'polar';
    if (celsius < 0)
        return 'tundra';
    if (celsius < 15)
        return 'temperate';
    if (celsius < 25)
        return 'subtropical';
    if (celsius < 40)
        return 'tropical';
    if (celsius < 80)
        return 'desert';
    return 'mountain';
}
function climateToAdaptations(rng, climate, oxygenLevel) {
    const adaptations = [];
    switch (climate) {
        case 'polar':
        case 'tundra':
            adaptations.push('cold_resistant');
            adaptations.push('slow_metabolism');
            break;
        case 'desert':
        case 'tropical':
            adaptations.push('heat_resistant');
            if (climate === 'desert')
                adaptations.push('slow_metabolism');
            break;
        case 'mountain':
            adaptations.push('cold_resistant');
            adaptations.push('low_oxygen');
            break;
        case 'temperate':
        case 'subtropical':
            break;
    }
    if (oxygenLevel > 28)
        adaptations.push('high_oxygen');
    if (oxygenLevel < 12)
        adaptations.push('low_oxygen');
    if (rng.boolean(0.3))
        adaptations.push('camouflage');
    if (rng.boolean(0.2))
        adaptations.push('venomous');
    if (rng.boolean(0.25))
        adaptations.push('nocturnal');
    if (rng.boolean(0.2))
        adaptations.push('fast_metabolism');
    if (rng.boolean(0.15))
        adaptations.push('aerial');
    if (rng.boolean(0.1))
        adaptations.push('radiation_resistant');
    return Array.from(new Set(adaptations));
}
export function generateSpeciesName(rng) {
    const prefix = rng.pick(NAME_PREFIXES);
    const suffix = rng.pick(NAME_SUFFIXES);
    return `${prefix} ${suffix}`;
}
export function generateScientificName(rng) {
    const genus = rng.pick(LATIN_PREFIXES);
    const species = rng.pick(LATIN_SUFFIXES);
    return `${genus} ${species}`;
}
export function calculateCarryingCapacity(planet, species) {
    const habitability = planet.habitabilityScore;
    const waterFactor = planet.waterCoverage;
    const oxygenLevel = planet.atmosphere?.composition['Oxygen'] ?? 0;
    const temp = planet.surfaceTemperature;
    const tempCelsius = temp - 273.15;
    let tempScore = Math.max(0, 1 - Math.abs(tempCelsius - 22) / 80);
    const oxygenScore = Math.min(1, oxygenLevel / 21);
    const climateMatch = species.climatePreference === temperatureToClimate(temp) ? 1.2 : 0.6;
    const baseCapacity = 10000 * habitability * species.carryingCapacityFactor;
    return Math.max(10, Math.floor(baseCapacity * tempScore * oxygenScore * waterFactor * climateMatch));
}
export function generateSpecies(rng, planet, index, role) {
    const climate = temperatureToClimate(planet.surfaceTemperature);
    const oxygenLevel = planet.atmosphere?.composition['Oxygen'] ?? 0;
    const adaptations = climateToAdaptations(rng, climate, oxygenLevel);
    const isAquatic = planet.waterCoverage > 0.6 && rng.boolean(0.5);
    if (isAquatic && !adaptations.includes('aquatic'))
        adaptations.push('aquatic');
    let bodySize;
    const oxygenFactor = oxygenLevel / 21;
    const sizeRoll = rng.next();
    if (oxygenFactor > 1.5 && sizeRoll < 0.25)
        bodySize = 'giant';
    else if (oxygenFactor > 1.2 && sizeRoll < 0.4)
        bodySize = 'large';
    else if (sizeRoll < 0.6)
        bodySize = 'medium';
    else if (sizeRoll < 0.85)
        bodySize = 'small';
    else
        bodySize = 'micro';
    if (role === 'apex_predator' && bodySize === 'micro')
        bodySize = 'medium';
    if (role === 'apex_predator' && rng.boolean(0.6))
        bodySize = 'large';
    if (role === 'producer' && bodySize === 'giant')
        bodySize = 'large';
    let speciesRole;
    if (role === 'producer' || role === 'decomposer')
        speciesRole = 'prey';
    else if (role === 'apex_predator')
        speciesRole = 'predator';
    else
        speciesRole = rng.boolean(0.4) ? 'both' : (role === 'primary_consumer' ? 'prey' : 'predator');
    let growthRate;
    let predationRate;
    let predatorEfficiency;
    let predatorMortality;
    switch (role) {
        case 'producer':
            growthRate = rng.range(0.8, 2.5);
            predationRate = 0;
            predatorEfficiency = 0;
            predatorMortality = 0;
            break;
        case 'primary_consumer':
            growthRate = rng.range(0.4, 1.2);
            predationRate = 0;
            predatorEfficiency = 0;
            predatorMortality = rng.range(0.1, 0.4);
            break;
        case 'secondary_consumer':
            growthRate = rng.range(0.2, 0.6);
            predationRate = rng.range(0.01, 0.08);
            predatorEfficiency = rng.range(0.1, 0.25);
            predatorMortality = rng.range(0.2, 0.5);
            break;
        case 'apex_predator':
            growthRate = rng.range(0.1, 0.3);
            predationRate = rng.range(0.02, 0.1);
            predatorEfficiency = rng.range(0.05, 0.15);
            predatorMortality = rng.range(0.1, 0.3);
            break;
        case 'decomposer':
            growthRate = rng.range(0.5, 1.5);
            predationRate = 0;
            predatorEfficiency = 0;
            predatorMortality = rng.range(0.05, 0.2);
            break;
    }
    const hasMedicinalValue = rng.boolean(0.3);
    const medicinalProperties = hasMedicinalValue
        ? MEDICINAL_PROPERTIES.filter(() => rng.boolean(0.3))
        : undefined;
    const rarityRoll = rng.next();
    let rarity;
    if (rarityRoll < 0.5)
        rarity = 'common';
    else if (rarityRoll < 0.8)
        rarity = 'uncommon';
    else if (rarityRoll < 0.95)
        rarity = 'rare';
    else
        rarity = 'endangered';
    const basePopulation = Math.floor((role === 'producer' ? rng.range(5000, 50000) :
        role === 'primary_consumer' ? rng.range(2000, 20000) :
            role === 'secondary_consumer' ? rng.range(500, 5000) :
                role === 'apex_predator' ? rng.range(50, 500) :
                    rng.range(3000, 30000)) * planet.habitabilityScore);
    const carryingCapacityFactor = rng.range(0.5, 2.0);
    const seed = mixSeeds(hashCoordinate3D({ x: index, y: 0, z: 0 }), SALT_SPECIES);
    return {
        id: `SP-${seed.toString(16).toUpperCase().padStart(8, '0')}-${index}`,
        name: generateSpeciesName(rng),
        scientificName: generateScientificName(rng),
        trophicLevel: role,
        role: speciesRole,
        climatePreference: climate,
        adaptations,
        basePopulation: Math.max(10, basePopulation),
        carryingCapacityFactor,
        growthRate,
        predationRate,
        predatorEfficiency,
        predatorMortality,
        preyPreference: [],
        bodySize,
        hasMedicinalValue,
        medicinalProperties,
        rarity,
        description: `A ${role} species adapted to ${climate} climates.`,
    };
}
export function generateEcosystem(planet) {
    if (planet.habitabilityScore < 0.05)
        return null;
    const seed = mixSeeds(parseInt(planet.id.split('-')[1] || '0', 16), SALT_ECOSYSTEM);
    const rng = new Mulberry32(seed);
    const numSpecies = Math.max(3, Math.min(12, Math.floor(planet.habitabilityScore * 14)));
    const species = [];
    const populations = {};
    const carryingCapacity = {};
    const producerCount = Math.max(1, Math.ceil(numSpecies * 0.35));
    const primaryConsumerCount = Math.max(1, Math.ceil(numSpecies * 0.3));
    const secondaryConsumerCount = Math.max(0, Math.floor(numSpecies * 0.2));
    const apexPredatorCount = Math.max(0, Math.floor(numSpecies * 0.08));
    const decomposerCount = Math.max(1, Math.ceil(numSpecies * 0.1));
    let idx = 0;
    for (let i = 0; i < producerCount; i++) {
        const sp = generateSpecies(rng, planet, idx++, 'producer');
        species.push(sp);
    }
    for (let i = 0; i < primaryConsumerCount; i++) {
        const sp = generateSpecies(rng, planet, idx++, 'primary_consumer');
        sp.preyPreference = species.filter(s => s.trophicLevel === 'producer').map(s => s.id).slice(0, 3);
        species.push(sp);
    }
    for (let i = 0; i < secondaryConsumerCount; i++) {
        const sp = generateSpecies(rng, planet, idx++, 'secondary_consumer');
        sp.preyPreference = species.filter(s => s.trophicLevel === 'primary_consumer').map(s => s.id).slice(0, 2);
        species.push(sp);
    }
    for (let i = 0; i < apexPredatorCount; i++) {
        const sp = generateSpecies(rng, planet, idx++, 'apex_predator');
        sp.preyPreference = species.filter(s => s.trophicLevel === 'secondary_consumer' || s.trophicLevel === 'primary_consumer').map(s => s.id).slice(0, 2);
        species.push(sp);
    }
    for (let i = 0; i < decomposerCount; i++) {
        const sp = generateSpecies(rng, planet, idx++, 'decomposer');
        species.push(sp);
    }
    for (const sp of species) {
        carryingCapacity[sp.id] = calculateCarryingCapacity(planet, sp);
        populations[sp.id] = Math.min(sp.basePopulation, carryingCapacity[sp.id]);
    }
    const history = species.map(sp => ({
        speciesId: sp.id,
        population: populations[sp.id],
        timestamp: Date.now(),
    }));
    const oxygenLevel = planet.atmosphere?.composition['Oxygen'] ?? 0;
    const precipitation = Math.min(1, planet.waterCoverage * rng.range(0.5, 1.5));
    const biodiversityIndex = Math.min(1, species.length / 12);
    const stability = Math.min(1, 0.3 + biodiversityIndex * 0.5 + planet.habitabilityScore * 0.2);
    const events = species.map((sp, i) => ({
        id: `EVT-${seed.toString(16).toUpperCase()}-${i}`,
        type: 'introduction',
        timestamp: Date.now(),
        speciesId: sp.id,
        description: `${sp.name} (${sp.scientificName}) emerged in the ecosystem.`,
        causedBy: 'nature',
    }));
    return {
        planetId: planet.id,
        species,
        populations,
        history,
        carryingCapacity,
        environmentParams: {
            temperature: planet.surfaceTemperature,
            precipitation,
            oxygenLevel,
            biodiversityIndex,
            stability,
        },
        introducedSpecies: [],
        lastUpdateTime: Date.now(),
        isBalanced: stability > 0.6 && apexPredatorCount > 0 && decomposerCount > 0,
        events,
    };
}
export function generateBiosample(species, planetId, playerId) {
    const seed = mixSeeds(parseInt(species.id.split('-')[1] || '0', 16), SALT_BIOSAMPLE);
    const rng = new Mulberry32(seed + Date.now() % 1000000);
    const analysis = {
        speciesName: species.name,
        scientificName: species.scientificName,
        trophicLevel: species.trophicLevel,
        adaptations: [...species.adaptations],
        hasMedicinalValue: species.hasMedicinalValue,
        medicinalProperties: species.medicinalProperties ?? [],
        geneticDiversity: rng.range(0.2, 0.95),
        recommendedAction: species.rarity === 'endangered' ? 'preserve' :
            species.hasMedicinalValue ? 'study' :
                species.rarity === 'rare' ? 'quarantine' :
                    rng.boolean(0.3) ? 'harvest' : 'study',
        notes: `Collected from planet ${planetId}. ${species.adaptations.length > 0 ? 'Displays notable adaptations: ' + species.adaptations.join(', ') + '.' : ''}`,
    };
    return {
        id: `BS-${seed.toString(16).toUpperCase().padStart(8, '0')}-${Date.now().toString(36)}`,
        speciesId: species.id,
        planetId,
        collectedBy: playerId,
        collectedAt: Date.now(),
        analysisStatus: 'pending',
        analysisProgress: 0,
        analysis,
        location: {
            x: rng.range(0, 1),
            y: rng.range(0, 1),
        },
    };
}
//# sourceMappingURL=ecosystem-generator.js.map