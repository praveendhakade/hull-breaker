import { TUNING } from '../../config/tuningConfig';
import {
  CORE_EATER_PHASE_ONE_ATTACKS,
  CORE_EATER_PHASE_THREE_ATTACKS,
  CORE_EATER_PHASE_TWO_ATTACKS,
} from './coreEaterAttacks';
import type { BossDefinition } from './types';

const BOSS_TUNING = TUNING.bosses.coreEater;

export const CORE_EATER: BossDefinition = {
  id: 'core-eater',
  name: 'The Core Eater',
  maxHp: BOSS_TUNING.hp,
  telegraphMs: TUNING.boss.telegraphMs,
  movement: BOSS_TUNING.move,
  phases: [
    { hpThreshold: TUNING.boss.phaseOneThreshold, attacks: CORE_EATER_PHASE_ONE_ATTACKS },
    { hpThreshold: TUNING.boss.phaseTwoThreshold, attacks: CORE_EATER_PHASE_TWO_ATTACKS },
    { hpThreshold: TUNING.boss.phaseThreeThreshold, attacks: CORE_EATER_PHASE_THREE_ATTACKS },
  ],
  rage: BOSS_TUNING.rage,
};
