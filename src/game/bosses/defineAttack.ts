import type { AttackTuning } from '../../config/tuningConfig';
import type { AttackDefinition, PatternKind } from './types';

// Converts the compact config tuple into a boss attack definition.
export function defineAttack(pattern: PatternKind, tuning: AttackTuning): AttackDefinition {
  return {
    pattern,
    params: {
      count: tuning[0],
      speed: tuning[1],
      angleStep: tuning[2],
      hp: tuning[6],
    },
    volleys: tuning[3],
    intervalMs: tuning[4],
    cooldownMs: tuning[5],
  };
}
