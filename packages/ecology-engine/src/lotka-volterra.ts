import type { LVParams, LVResult, MultiSpeciesLVParams } from './types';

function preyDerivative(N: number, P: number, params: LVParams): number {
  return params.r * N - params.a * N * P;
}

function predatorDerivative(N: number, P: number, params: LVParams): number {
  return params.b * params.a * N * P - params.m * P;
}

export function solveLotkaVolterra(
  preyCount: number,
  predatorCount: number,
  params: LVParams,
  dt: number
): LVResult {
  const N0 = Math.max(0, preyCount);
  const P0 = Math.max(0, predatorCount);

  const k1N = preyDerivative(N0, P0, params);
  const k1P = predatorDerivative(N0, P0, params);

  const k2N = preyDerivative(N0 + dt / 2 * k1N, P0 + dt / 2 * k1P, params);
  const k2P = predatorDerivative(N0 + dt / 2 * k1N, P0 + dt / 2 * k1P, params);

  const k3N = preyDerivative(N0 + dt / 2 * k2N, P0 + dt / 2 * k2P, params);
  const k3P = predatorDerivative(N0 + dt / 2 * k2N, P0 + dt / 2 * k2P, params);

  const k4N = preyDerivative(N0 + dt * k3N, P0 + dt * k3P, params);
  const k4P = predatorDerivative(N0 + dt * k3N, P0 + dt * k3P, params);

  const newPrey = N0 + (dt / 6) * (k1N + 2 * k2N + 2 * k3N + k4N);
  const newPredator = P0 + (dt / 6) * (k1P + 2 * k2P + 2 * k3P + k4P);

  return {
    prey: Math.max(0, newPrey),
    predator: Math.max(0, newPredator)
  };
}

function multiSpeciesDerivatives(
  populations: number[],
  params: MultiSpeciesLVParams
): number[] {
  const n = populations.length;
  const derivatives: number[] = new Array(n).fill(0);

  for (let i = 0; i < n; i++) {
    const Ni = Math.max(0, populations[i]);
    let sum = 0;
    for (let j = 0; j < n; j++) {
      if (i !== j) {
        const Nj = Math.max(0, populations[j]);
        sum += params.interactionMatrix[i][j] * Nj;
      }
    }
    derivatives[i] = Ni * (params.growthRates[i] + sum);
  }

  return derivatives;
}

function addVectors(a: number[], b: number[], scale: number = 1): number[] {
  return a.map((v, i) => v + scale * b[i]);
}

export function solveMultiSpeciesLV(
  populations: number[],
  interactionMatrix: number[][],
  growthRates: number[],
  dt: number
): number[] {
  const n = populations.length;
  const params: MultiSpeciesLVParams = { growthRates, interactionMatrix };

  const safePopulations = populations.map(p => Math.max(0, p));

  const k1 = multiSpeciesDerivatives(safePopulations, params);

  const p2 = addVectors(safePopulations, k1, dt / 2);
  const k2 = multiSpeciesDerivatives(p2, params);

  const p3 = addVectors(safePopulations, k2, dt / 2);
  const k3 = multiSpeciesDerivatives(p3, params);

  const p4 = addVectors(safePopulations, k3, dt);
  const k4 = multiSpeciesDerivatives(p4, params);

  const result: number[] = new Array(n);
  for (let i = 0; i < n; i++) {
    result[i] = safePopulations[i] + (dt / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]);
    result[i] = Math.max(0, result[i]);
  }

  return result;
}
