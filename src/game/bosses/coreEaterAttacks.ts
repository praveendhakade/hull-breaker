import { TUNING } from '../../config/tuningConfig';
import { defineAttack } from './defineAttack';
import type { AttackDefinition } from './types';

const BOSS_TUNING = TUNING.bosses.coreEater;

export const CORE_EATER_PHASE_ONE_ATTACKS: readonly AttackDefinition[] = [
  defineAttack('ring', BOSS_TUNING.ring),
  defineAttack('spiral', BOSS_TUNING.spiral),
  defineAttack('aimedBurst', BOSS_TUNING.burst),
];

export const CORE_EATER_PHASE_TWO_ATTACKS: readonly AttackDefinition[] = [
  defineAttack('doubleSpiral', BOSS_TUNING.double),
  defineAttack('sweepStream', BOSS_TUNING.sweep),
  defineAttack('wallGap', BOSS_TUNING.wall),
  defineAttack('droneLine', BOSS_TUNING.droneLine),
];

export const CORE_EATER_PHASE_THREE_ATTACKS: readonly AttackDefinition[] = [
  defineAttack('beamVolley', BOSS_TUNING.beam),
  defineAttack('aimedBurst', BOSS_TUNING.rageBurst),
  defineAttack('droneLine', BOSS_TUNING.rageDroneLine),
];
