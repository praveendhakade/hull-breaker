import { TUNING } from '../../config/tuningConfig';
import { defineAttack } from './defineAttack';
import type { BossDefinition } from './types';

const BOSS_TUNING = TUNING.bosses.coilWarden;

const SLOW_SPIRAL = defineAttack('spiral', BOSS_TUNING.spiral);

const DOUBLE_SPIRAL = defineAttack('doubleSpiral', BOSS_TUNING.double);

const FAST_SPIRAL = defineAttack('spiral', BOSS_TUNING.p3Spiral);

const SWEEP_STREAM = defineAttack('sweepStream', BOSS_TUNING.sweep);

export const COIL_WARDEN: BossDefinition = {
  id: 'coil-warden',
  name: 'Coil Warden',
  maxHp: BOSS_TUNING.hp,
  telegraphMs: TUNING.boss.telegraphMs,
  movement: BOSS_TUNING.move,
  phases: [
    { hpThreshold: TUNING.boss.phaseOneThreshold, attacks: [SLOW_SPIRAL] },
    { hpThreshold: TUNING.boss.phaseTwoThreshold, attacks: [DOUBLE_SPIRAL] },
    { hpThreshold: TUNING.boss.phaseThreeThreshold, attacks: [FAST_SPIRAL, SWEEP_STREAM] },
  ],
};
