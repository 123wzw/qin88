import type { ModuleDefinition } from './types';
import { ModuleType } from './types';
export declare const MODULE_DEFINITIONS: Record<ModuleType, ModuleDefinition>;
export declare function getModuleDefinition(type: ModuleType): ModuleDefinition;
