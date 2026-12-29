import {
  BOSS_PHASE_ONE_THRESHOLD,
  BOSS_PHASE_THREE_THRESHOLD,
  BOSS_PHASE_TWO_THRESHOLD,
  BOSS_TELEGRAPH_MS,
} from '../../config/bossConfig';
import {
  SCRAPJAW_BURST_ANGLE_STEP,
  SCRAPJAW_BURST_COOLDOWN_MS,
  SCRAPJAW_BURST_COUNT,
  SCRAPJAW_BURST_SPEED,
  SCRAPJAW_MAX_HP,
  SCRAPJAW_MOVE_AMPLITUDE_X,
  SCRAPJAW_MOVE_AMPLITUDE_Y,
  SCRAPJAW_MOVE_PERIOD_MS,
  SCRAPJAW_P3_BURST_COOLDOWN_MS,
  SCRAPJAW_P3_BURST_SPEED,
  SCRAPJAW_P3_RING_COOLDOWN_MS,
  SCRAPJAW_P3_RING_SPEED,
  SCRAPJAW_RING_ANGLE_STEP,
  SCRAPJAW_RING_COOLDOWN_MS,
  SCRAPJAW_RING_COUNT,
  SCRAPJAW_RING_SPEED,
} from '../../config/scrapjawConfig';
import type { AttackDefinition, BossDefinition } from './types';

const AIMED_BURST: AttackDefinition = {
  pattern: 'aimedBurst',
  params: {
    count: SCRAPJAW_BURST_COUNT,
    speed: SCRAPJAW_BURST_SPEED,
    angleStep: SCRAPJAW_BURST_ANGLE_STEP,
  },
  volleys: 1,
  intervalMs: 0,
  cooldownMs: SCRAPJAW_BURST_COOLDOWN_MS,
};

const SLOW_RING: AttackDefinition = {
  pattern: 'ring',
  params: {
    count: SCRAPJAW_RING_COUNT,
    speed: SCRAPJAW_RING_SPEED,
    angleStep: SCRAPJAW_RING_ANGLE_STEP,
  },
  volleys: 1,
  intervalMs: 0,
  cooldownMs: SCRAPJAW_RING_COOLDOWN_MS,
};

const FAST_RING: AttackDefinition = {
  pattern: 'ring',
  params: {
    count: SCRAPJAW_RING_COUNT,
    speed: SCRAPJAW_P3_RING_SPEED,
    angleStep: SCRAPJAW_RING_ANGLE_STEP,
  },
  volleys: 1,
  intervalMs: 0,
  cooldownMs: SCRAPJAW_P3_RING_COOLDOWN_MS,
};

const FAST_BURST: AttackDefinition = {
  pattern: 'aimedBurst',
  params: {
    count: SCRAPJAW_BURST_COUNT,
    speed: SCRAPJAW_P3_BURST_SPEED,
    angleStep: SCRAPJAW_BURST_ANGLE_STEP,
  },
  volleys: 1,
  intervalMs: 0,
  cooldownMs: SCRAPJAW_P3_BURST_COOLDOWN_MS,
};

export const SCRAPJAW: BossDefinition = {
  id: 'scrapjaw',
  name: 'Scrapjaw',
  maxHp: SCRAPJAW_MAX_HP,
  telegraphMs: BOSS_TELEGRAPH_MS,
  movement: {
    amplitudeX: SCRAPJAW_MOVE_AMPLITUDE_X,
    amplitudeY: SCRAPJAW_MOVE_AMPLITUDE_Y,
    periodMs: SCRAPJAW_MOVE_PERIOD_MS,
  },
  phases: [
    { hpThreshold: BOSS_PHASE_ONE_THRESHOLD, attacks: [AIMED_BURST] },
    { hpThreshold: BOSS_PHASE_TWO_THRESHOLD, attacks: [SLOW_RING] },
    { hpThreshold: BOSS_PHASE_THREE_THRESHOLD, attacks: [FAST_RING, FAST_BURST] },
  ],
};
