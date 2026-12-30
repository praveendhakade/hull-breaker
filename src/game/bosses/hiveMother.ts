import { TUNING } from '../../config/tuningConfig';
import { defineAttack } from './defineAttack';
import type { BossDefinition } from './types';

const BOSS_TUNING = TUNING.bosses.hiveMother;

const DRONE_LINE = defineAttack('droneLine', BOSS_TUNING.droneLine);

const SLOW_RING = defineAttack('ring', BOSS_TUNING.ring);

const FAST_DRONE_LINE = defineAttack('droneLine', BOSS_TUNING.fastDroneLine);

const SPREAD_SHOT = defineAttack('aimedBurst', BOSS_TUNING.spread);

export const HIVE_MOTHER: BossDefinition = {
  id: 'hive-mother',
  name: 'Hive Mother',
  maxHp: BOSS_TUNING.hp,
  telegraphMs: TUNING.boss.telegraphMs,
  movement: BOSS_TUNING.move,
  phases: [
    { hpThreshold: TUNING.boss.phaseOneThreshold, attacks: [DRONE_LINE] },
    { hpThreshold: TUNING.boss.phaseTwoThreshold, attacks: [DRONE_LINE, SLOW_RING] },
    { hpThreshold: TUNING.boss.phaseThreeThreshold, attacks: [FAST_DRONE_LINE, SPREAD_SHOT] },
  ],
};
