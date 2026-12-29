import { BOSS_X, BOSS_Y } from '../config/bossConfig';
import type { BossDefinition } from './bosses/types';

export interface BossRuntime {
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  phaseIndex: number;
  telegraphing: number;
  telegraphRemainingMs: number;
  cooldownMs: number;
  attackIndex: number;
  patternAngle: number;
}

export function createBossRuntime(definition: BossDefinition): BossRuntime {
  return {
    x: BOSS_X,
    y: BOSS_Y,
    hp: definition.maxHp,
    maxHp: definition.maxHp,
    phaseIndex: 0,
    telegraphing: 1,
    telegraphRemainingMs: definition.telegraphMs,
    cooldownMs: 0,
    attackIndex: 0,
    patternAngle: 0,
  };
}
