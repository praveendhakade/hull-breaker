import { TUNING } from '../../config/tuningConfig';
import { defineAttack } from './defineAttack';
import type { BossDefinition } from './types';

const BOSS_TUNING = TUNING.bosses.scrapjaw;

const AIMED_BURST = defineAttack('aimedBurst', BOSS_TUNING.aimedBurst);

const SLOW_RING = defineAttack('ring', BOSS_TUNING.ring);

const FAST_RING = defineAttack('ring', BOSS_TUNING.p3Ring);

const FAST_BURST = defineAttack('aimedBurst', BOSS_TUNING.p3Burst);

export const SCRAPJAW: BossDefinition = {
  id: 'scrapjaw',
  name: 'Scrapjaw',
  maxHp: BOSS_TUNING.hp,
  telegraphMs: TUNING.boss.telegraphMs,
  movement: BOSS_TUNING.move,
  phases: [
    { hpThreshold: TUNING.boss.phaseOneThreshold, attacks: [AIMED_BURST] },
    { hpThreshold: TUNING.boss.phaseTwoThreshold, attacks: [SLOW_RING] },
    { hpThreshold: TUNING.boss.phaseThreeThreshold, attacks: [FAST_RING, FAST_BURST] },
  ],
};
