import type { AdjacencyGraph, Module } from './types';
export declare function buildAdjacencyGraph(modules: Module[]): AdjacencyGraph;
export declare function findConnectedComponents(graph: AdjacencyGraph, removedModuleId?: string): string[][];
export declare function isStructurallySupported(module: Module, graph: AdjacencyGraph, groundModules: Set<string>): boolean;
export declare function getGroundModules(graph: AdjacencyGraph): Set<string>;
