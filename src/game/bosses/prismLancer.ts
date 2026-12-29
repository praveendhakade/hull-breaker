import {
  BOSS_PHASE_ONE_THRESHOLD,
  BOSS_PHASE_THREE_THRESHOLD,
  BOSS_PHASE_TWO_THRESHOLD,
  BOSS_TELEGRAPH_MS,
} from '../../config/bossConfig';
import {
  PRISM_LANCER_BEAM_COOLDOWN_MS,
  PRISM_LANCER_BEAM_COUNT,
  PRISM_LANCER_MAX_HP,
  PRISM_LANCER_MOVE_AMPLITUDE_X,
  PRISM_LANCER_MOVE_AMPLITUDE_Y,
  PRISM_LANCER_MOVE_PERIOD_MS,
  PRISM_LANCER_P3_BEAM_COOLDOWN_MS,
  PRISM_LANCER_P3_WALL_COOLDOWN_MS,
  PRISM_LANCER_P3_WALL_SPEED,
  PRISM_LANCER_WALL_ANGLE_STEP,
  PRISM_LANCER_WALL_COOLDOWN_MS,
  PRISM_LANCER_WALL_COUNT,
  PRISM_LANCER_WALL_SPEED,
} from '../../config/prismLancerConfig';
import type { AttackDefinition, BossDefinition } from './types';

const BEAM_VOLLEY: AttackDefinition = {
  pattern: 'beamVolley',
  params: { count: PRISM_LANCER_BEAM_COUNT, speed: 0, angleStep: 0 },
  volleys: 1,
  intervalMs: 0,
  cooldownMs: PRISM_LANCER_BEAM_COOLDOWN_MS,
};

const WALL_GAP: AttackDefinition = {
  pattern: 'wallGap',
  params: {
    count: PRISM_LANCER_WALL_COUNT,
    speed: PRISM_LANCER_WALL_SPEED,
    angleStep: PRISM_LANCER_WALL_ANGLE_STEP,
  },
  volleys: 1,
  intervalMs: 0,
  cooldownMs: PRISM_LANCER_WALL_COOLDOWN_MS,
};

const FAST_BEAM_VOLLEY: AttackDefinition = {
  pattern: 'beamVolley',
  params: { count: PRISM_LANCER_BEAM_COUNT, speed: 0, angleStep: 0 },
  volleys: 1,
  intervalMs: 0,
  cooldownMs: PRISM_LANCER_P3_BEAM_COOLDOWN_MS,
};

const FAST_WALL_GAP: AttackDefinition = {
  pattern: 'wallGap',
  params: {
    count: PRISM_LANCER_WALL_COUNT,
    speed: PRISM_LANCER_P3_WALL_SPEED,
    angleStep: PRISM_LANCER_WALL_ANGLE_STEP,
  },
  volleys: 1,
  intervalMs: 0,
  cooldownMs: PRISM_LANCER_P3_WALL_COOLDOWN_MS,
};

export const PRISM_LANCER: BossDefinition = {
  id: 'prism-lancer',
  name: 'Prism Lancer',
  maxHp: PRISM_LANCER_MAX_HP,
  telegraphMs: BOSS_TELEGRAPH_MS,
  movement: {
    amplitudeX: PRISM_LANCER_MOVE_AMPLITUDE_X,
    amplitudeY: PRISM_LANCER_MOVE_AMPLITUDE_Y,
    periodMs: PRISM_LANCER_MOVE_PERIOD_MS,
  },
  phases: [
    { hpThreshold: BOSS_PHASE_ONE_THRESHOLD, attacks: [BEAM_VOLLEY] },
    { hpThreshold: BOSS_PHASE_TWO_THRESHOLD, attacks: [WALL_GAP] },
    { hpThreshold: BOSS_PHASE_THREE_THRESHOLD, attacks: [FAST_BEAM_VOLLEY, FAST_WALL_GAP] },
  ],
};
