import { TUNING } from '../../config/tuningConfig';
import { defineAttack } from './defineAttack';
import type { BossDefinition } from './types';

const BOSS_TUNING = TUNING.bosses.prismLancer;

const BEAM_VOLLEY = defineAttack('beamVolley', BOSS_TUNING.beam);

const WALL_GAP = defineAttack('wallGap', BOSS_TUNING.wall);

const FAST_BEAM_VOLLEY = defineAttack('beamVolley', BOSS_TUNING.p3Beam);

const FAST_WALL_GAP = defineAttack('wallGap', BOSS_TUNING.p3Wall);

export const PRISM_LANCER: BossDefinition = {
  id: 'prism-lancer',
  name: 'Prism Lancer',
  maxHp: BOSS_TUNING.hp,
  telegraphMs: TUNING.boss.telegraphMs,
  movement: BOSS_TUNING.move,
  phases: [
    { hpThreshold: TUNING.boss.phaseOneThreshold, attacks: [BEAM_VOLLEY] },
    { hpThreshold: TUNING.boss.phaseTwoThreshold, attacks: [WALL_GAP] },
    {
      hpThreshold: TUNING.boss.phaseThreeThreshold,
      attacks: [FAST_BEAM_VOLLEY, FAST_WALL_GAP],
    },
  ],
};
