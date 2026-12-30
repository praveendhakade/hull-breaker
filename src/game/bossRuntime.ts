import { TUNING } from '../config/tuningConfig';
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
  volleysRemaining: number;
  volleyTimerMs: number;
  pauseRemainingMs: number;
  flashRemainingMs: number;
  rageRemainingMs: number;
  moveClockMs: number;
}

export function createBossRuntime(definition: BossDefinition): BossRuntime {
  return {
    x: TUNING.boss.x,
    y: TUNING.boss.y,
    hp: definition.maxHp,
    maxHp: definition.maxHp,
    phaseIndex: 0,
    telegraphing: 1,
    telegraphRemainingMs: definition.telegraphMs,
    cooldownMs: 0,
    attackIndex: 0,
    patternAngle: 0,
    volleysRemaining: 0,
    volleyTimerMs: 0,
    pauseRemainingMs: 0,
    flashRemainingMs: 0,
    rageRemainingMs: 0,
    moveClockMs: 0,
  };
}
