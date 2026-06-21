/**
 * 行星系统生成器模块
 * 基于恒星种子生成完整的行星系统，包括：
 * - 开普勒轨道参数（半长轴、偏心率、倾角等）
 * - 行星类型（岩石/气态/冰巨/海洋等）
 * - 物理参数（质量、半径、温度、大气等）
 * - 卫星系统
 * - 宜居带评估
 */
import { Mulberry32, mixSeeds } from './hash';
const SALT_PLANET_ORBIT = 0x504c4e54;
const SALT_PLANET_MOON = 0x4d4f4f4e;
const SALT_PLANET_ATMOS = 0x41544d4f;
const PLANET_PREFIXES = [
    'Mer', 'Ven', 'Ter', 'Mar', 'Jov', 'Sat', 'Ura', 'Nep', 'Plu',
    'Kepler', 'Gliese', 'Tau', 'Ceti', 'Erid', 'Aurig', 'Prox',
    'Ara', 'Lup', 'Vul', 'Ael', 'Lyr', 'Vega'
];
const PLANET_SUFFIXES = [
    'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h',
    'Minor', 'Major', 'Prime', 'Secundus', 'Tertius',
    'I', 'II', 'III', 'IV', 'V',
    'Nova', 'Exo', 'Cryo', 'Pyro', 'Geo', 'Hydro'
];
const MOON_NAMES = [
    'Luna', 'Selene', 'Cynthia', 'Diana', 'Phoebe', 'Titania',
    'Oberon', 'Ariel', 'Umbriel', 'Miranda', 'Triton', 'Nereid',
    'Io', 'Europa', 'Ganymede', 'Callisto', 'Phobos', 'Deimos',
    'Charon', 'Hydra', 'Nix', 'Kerberos', 'Styx', 'Himalia'
];
function generatePlanetName(rng, starName, order) {
    const namingMode = rng.int(0, 3);
    switch (namingMode) {
        case 0:
            return `${starName} ${String.fromCharCode(97 + order)}`;
        case 1:
            return `${starName}-${order + 1}`;
        case 2:
            return `${rng.pick(PLANET_PREFIXES)}${rng.pick(PLANET_SUFFIXES)}`;
        default:
            return `${rng.pick(PLANET_PREFIXES)} ${order + 1}`;
    }
}
function keplerThirdLaw(semiMajorAxis, stellarMass) {
    return Math.sqrt((semiMajorAxis * semiMajorAxis * semiMajorAxis) / stellarMass);
}
function generateOrbit(rng, semiMajorAxis, stellarMass, index, planetType) {
    let eccentricityBase;
    if (planetType === 'gas_giant' || planetType === 'ice_giant') {
        eccentricityBase = Math.pow(rng.next(), 6) * 0.12;
    }
    else {
        eccentricityBase = Math.pow(rng.next(), 3) * 0.4;
    }
    const inclinationBase = index === 0
        ? rng.range(0, 0.05)
        : Math.pow(rng.next(), 2) * rng.range(0, 0.3);
    return {
        semiMajorAxis,
        eccentricity: eccentricityBase,
        inclination: inclinationBase,
        longitudeOfAscendingNode: rng.range(0, Math.PI * 2),
        argumentOfPeriapsis: rng.range(0, Math.PI * 2),
        trueAnomaly: rng.range(0, Math.PI * 2),
        orbitalPeriod: keplerThirdLaw(semiMajorAxis, stellarMass),
    };
}
function calculateEquilibriumTemperature(stellarLuminosity, semiMajorAxis, albedo, greenhouseFactor) {
    const solarConst = stellarLuminosity * 3.828e26;
    const auMeters = semiMajorAxis * 1.496e11;
    const flux = solarConst / (4 * Math.PI * auMeters * auMeters);
    const absorbed = flux * (1 - albedo) / 4;
    const tNoGh = Math.pow(absorbed / 5.67e-8, 0.25);
    return tNoGh * (1 + greenhouseFactor * 0.55);
}
function calculateHabitability(surfaceTemp, atmosphere, waterCoverage) {
    const celsius = surfaceTemp - 273.15;
    let tempScore;
    if (celsius < -100 || celsius > 150) {
        tempScore = 0;
    }
    else {
        tempScore = Math.max(0, 1 - Math.abs(celsius - 22) / 100);
    }
    let atmoScore = 0;
    if (atmosphere) {
        const pressure = atmosphere.pressure;
        if (pressure > 0.05 && pressure < 60) {
            const oxygenRatio = (atmosphere.composition['Oxygen'] ?? 0) / 100;
            atmoScore = oxygenRatio > 0.15 ? 0.7 : 0.2;
            atmoScore *= Math.max(0, 1 - Math.abs(Math.log10(Math.max(pressure, 0.001))) / 1.5);
        }
    }
    const waterScore = waterCoverage > 0.01 ? 0.5 + waterCoverage * 0.5 : 0.1;
    return Math.max(0, Math.min(1, tempScore * 0.45 + atmoScore * 0.35 + waterScore * 0.2));
}
function selectPlanetType(rng, semiMajorAxis, frostLine, mass, temp) {
    if (mass > 10) {
        return semiMajorAxis > frostLine
            ? rng.boolean(0.55) ? 'gas_giant' : 'ice_giant'
            : 'gas_giant';
    }
    if (temp < 120)
        return 'ice';
    if (temp > 700)
        return 'lava';
    if (mass > 5)
        return rng.boolean(0.5) ? 'ice_giant' : 'terrestrial';
    if (temp > 220 && temp < 400 && semiMajorAxis < frostLine * 0.7) {
        const t = rng.next();
        if (t < 0.35)
            return 'ocean';
        if (t < 0.75)
            return 'terrestrial';
        return 'rocky';
    }
    if (temp > 400)
        return 'desert';
    return rng.boolean(0.65) ? 'terrestrial' : 'rocky';
}
function generateAtmosphere(rng, planetType, mass, temp) {
    if (mass < 0.05 || temp > 1200 || (mass < 0.25 && rng.boolean(0.5)))
        return null;
    const comp = {};
    let pressure;
    switch (planetType) {
        case 'gas_giant':
        case 'ice_giant':
            pressure = rng.range(80, 1500);
            comp['Hydrogen'] = rng.range(70, 92);
            comp['Helium'] = rng.range(5, 24);
            comp['Methane'] = rng.range(0.2, 4);
            comp['Ammonia'] = rng.range(0.1, 2);
            break;
        case 'ocean':
        case 'terrestrial':
            pressure = rng.range(0.25, 3.5);
            comp['Nitrogen'] = rng.range(55, 82);
            comp['Oxygen'] = rng.range(12, 38);
            comp['Argon'] = rng.range(0.3, 2);
            comp['Carbon Dioxide'] = rng.range(0.02, 1.8);
            comp['Water Vapor'] = rng.range(0.5, 5);
            break;
        case 'desert':
            pressure = rng.range(0.08, 1.5);
            comp['Carbon Dioxide'] = rng.range(55, 96);
            comp['Nitrogen'] = rng.range(2, 38);
            comp['Sulfur Dioxide'] = rng.range(0.1, 4);
            break;
        case 'ice':
            pressure = rng.range(0.03, 0.6);
            comp['Nitrogen'] = rng.range(45, 82);
            comp['Methane'] = rng.range(4, 18);
            comp['Carbon Monoxide'] = rng.range(2, 12);
            break;
        case 'lava':
            pressure = rng.range(0.8, 40);
            comp['Sulfur Dioxide'] = rng.range(45, 82);
            comp['Carbon Dioxide'] = rng.range(6, 28);
            comp['Nitrogen'] = rng.range(4, 22);
            break;
        case 'carbon':
            pressure = rng.range(0.1, 2.5);
            comp['Carbon Dioxide'] = rng.range(40, 75);
            comp['Methane'] = rng.range(10, 35);
            comp['Nitrogen'] = rng.range(5, 20);
            break;
        default:
            pressure = rng.range(0, 1.4);
            comp['Nitrogen'] = rng.range(55, 92);
            comp['Oxygen'] = rng.range(0, 22);
            comp['Carbon Dioxide'] = rng.range(0, 12);
    }
    const total = Object.values(comp).reduce((s, v) => s + v, 0);
    if (total > 0) {
        for (const key in comp)
            comp[key] = (comp[key] / total) * 100;
    }
    const gh = (comp['Carbon Dioxide'] ?? 0) +
        (comp['Methane'] ?? 0) +
        (comp['Water Vapor'] ?? 0);
    return {
        pressure,
        composition: comp,
        greenhouseEffect: gh > 0.8,
        greenhouseFactor: Math.min(1.2, gh / 120),
    };
}
function generateWaterCoverage(rng, type, temp) {
    switch (type) {
        case 'ocean':
            return rng.range(0.82, 0.98);
        case 'terrestrial':
            return rng.range(0.35, 0.78);
        case 'ice':
            return rng.range(0.2, 0.65);
        case 'desert':
            return rng.range(0, 0.12);
        case 'lava':
            return 0;
        case 'gas_giant':
        case 'ice_giant':
            return 1;
        case 'carbon':
            return rng.range(0, 0.25);
        default:
            return rng.range(0, 0.35);
    }
}
function generateMoons(rng, seed, planetMass) {
    const count = planetMass > 15
        ? rng.int(2, 8)
        : planetMass > 1
            ? rng.int(0, 4)
            : rng.boolean(0.35) ? 1 : 0;
    const moons = [];
    let a = 0.00008;
    for (let i = 0; i < count; i++) {
        const moonMass = Math.pow(rng.next(), 4) * planetMass * rng.range(0.0008, 0.045);
        const radius = 1737 * Math.pow(Math.max(moonMass / 0.012, 0.001), 1 / 3);
        a = a * rng.range(1.5, 3);
        const ecc = Math.pow(rng.next(), 5) * 0.08;
        const inc = Math.pow(rng.next(), 2) * 0.25;
        const seed_i = mixSeeds(seed, i * 2654435761);
        moons.push({
            id: `MOON-${seed_i.toString(16).toUpperCase().padStart(8, '0')}-${i}`,
            name: MOON_NAMES[i % MOON_NAMES.length] +
                (i >= MOON_NAMES.length ? ` ${i + 1}` : ''),
            radius,
            mass: moonMass,
            orbit: {
                semiMajorAxis: a,
                eccentricity: ecc,
                inclination: inc,
                longitudeOfAscendingNode: rng.range(0, Math.PI * 2),
                argumentOfPeriapsis: rng.range(0, Math.PI * 2),
                trueAnomaly: rng.range(0, Math.PI * 2),
                orbitalPeriod: Math.sqrt((a * a * a) / Math.max(planetMass, 0.0001)),
            },
            tidallyLocked: rng.boolean(0.72),
        });
    }
    return moons;
}
/**
 * 主函数：根据恒星生成完整行星系统
 */
export function generatePlanetarySystem(starSeed, star, systemRng) {
    const planets = [];
    const frostLine = 4.8 * Math.sqrt(star.luminosity);
    const maxPlanets = Math.min(8, Math.max(0, Math.floor(systemRng.range(1, 9))));
    const numPlanets = star.mass < 0.5 ? Math.min(maxPlanets, 4) : maxPlanets;
    let a = star.spectralType === 'M' ? 0.01 : 0.04;
    for (let i = 0; i < numPlanets; i++) {
        a = a * systemRng.range(1.3, 2.1);
        if (a > 80)
            break;
        const planetSeed = mixSeeds(starSeed, i * 0x9e3779b1);
        const planetRng = new Mulberry32(planetSeed);
        const moonRng = new Mulberry32(mixSeeds(planetSeed, SALT_PLANET_MOON));
        const atmosRng = new Mulberry32(mixSeeds(planetSeed, SALT_PLANET_ATMOS));
        const nameRng = new Mulberry32(mixSeeds(planetSeed, SALT_PLANET_ORBIT + 1));
        const orbitRng = new Mulberry32(mixSeeds(planetSeed, SALT_PLANET_ORBIT));
        const massT = Math.pow(planetRng.next(), 2.5);
        const massRaw = a < frostLine
            ? 0.05 + massT * (a < 1.5 ? 5 : 10)
            : 5 + massT * 500;
        const mass = Math.max(0.01, massRaw);
        const tempAlbedo = 0.15 + planetRng.next() * 0.5;
        const firstPassTemp = calculateEquilibriumTemperature(star.luminosity, a, tempAlbedo, 0);
        const type = selectPlanetType(planetRng, a, frostLine, mass, firstPassTemp);
        const atmosphere = generateAtmosphere(atmosRng, type, mass, firstPassTemp);
        const greenhouseFactor = atmosphere?.greenhouseFactor ?? 0;
        const surfaceTemperature = calculateEquilibriumTemperature(star.luminosity, a, tempAlbedo, greenhouseFactor);
        const waterCoverage = generateWaterCoverage(planetRng, type, surfaceTemperature);
        const habitabilityScore = calculateHabitability(surfaceTemperature, atmosphere, waterCoverage);
        const gravityG = mass / Math.pow(Math.max(mass, 0.01), 2 / 3);
        const density = type === 'gas_giant'
            ? 0.8 + planetRng.range(0, 0.6)
            : type === 'ice_giant'
                ? 1.2 + planetRng.range(0, 0.6)
                : 3 + planetRng.range(0, 5);
        const earthRadius = 6371;
        const earthMassKg = 5.972e24;
        const volume = (mass * earthMassKg) / (density * 1000);
        const radius = Math.pow((3 * volume) / (4 * Math.PI), 1 / 3) / 1000;
        const normalizedRadius = radius / earthRadius;
        const orbit = generateOrbit(orbitRng, a, star.mass, i, type);
        const moons = generateMoons(moonRng, planetSeed, mass);
        const hasRings = (type === 'gas_giant' || type === 'ice_giant')
            ? planetRng.boolean(0.8)
            : normalizedRadius > 3 && planetRng.boolean(0.15);
        const name = generatePlanetName(nameRng, star.name, i);
        planets.push({
            id: `PLANET-${planetSeed.toString(16).toUpperCase().padStart(8, '0')}-${i}`,
            name,
            type,
            order: i + 1,
            radius,
            mass,
            density,
            gravity: gravityG,
            rotationPeriod: planetRng.range(0.2, 30),
            axialTilt: Math.pow(planetRng.next(), 2) * Math.PI * 0.5,
            orbit,
            surfaceTemperature,
            atmosphere,
            waterCoverage,
            habitabilityScore,
            moons,
            hasRings,
            ringAlbedo: hasRings ? planetRng.range(0.1, 0.8) : 0,
        });
    }
    return planets;
}
//# sourceMappingURL=planet-generator.js.map