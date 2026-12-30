import {
  BOSS_PHASE_ONE_THRESHOLD,
  BOSS_PHASE_THREE_THRESHOLD,
  BOSS_PHASE_TWO_THRESHOLD,
  BOSS_TELEGRAPH_MS,
} from '../../config/bossConfig';
import {
  HIVE_MOTHER_DRONE_COOLDOWN_MS,
  HIVE_MOTHER_DRONE_COUNT,
  HIVE_MOTHER_DRONE_HP,
  HIVE_MOTHER_DRONE_SPEED,
  HIVE_MOTHER_FAST_DRONE_COOLDOWN_MS,
  HIVE_MOTHER_FAST_DRONE_COUNT,
  HIVE_MOTHER_FAST_DRONE_HP,
  HIVE_MOTHER_FAST_DRONE_SPEED,
  HIVE_MOTHER_MAX_HP,
  HIVE_MOTHER_MOVE_AMPLITUDE_X,
  HIVE_MOTHER_MOVE_AMPLITUDE_Y,
  HIVE_MOTHER_MOVE_PERIOD_MS,
  HIVE_MOTHER_RING_ANGLE_STEP,
  HIVE_MOTHER_RING_COOLDOWN_MS,
  HIVE_MOTHER_RING_COUNT,
  HIVE_MOTHER_RING_SPEED,
  HIVE_MOTHER_SPREAD_ANGLE_STEP,
  HIVE_MOTHER_SPREAD_COOLDOWN_MS,
  HIVE_MOTHER_SPREAD_COUNT,
  HIVE_MOTHER_SPREAD_SPEED,
} from '../../config/hiveMotherConfig';
import type { AttackDefinition, BossDefinition } from './types';

const DRONE_LINE: AttackDefinition = {
  pattern: 'droneLine',
  params: {
    count: HIVE_MOTHER_DRONE_COUNT,
    speed: HIVE_MOTHER_DRONE_SPEED,
    angleStep: 0,
    hp: HIVE_MOTHER_DRONE_HP,
  },
  volleys: 1,
  intervalMs: 0,
  cooldownMs: HIVE_MOTHER_DRONE_COOLDOWN_MS,
};

const SLOW_RING: AttackDefinition = {
  pattern: 'ring',
  params: {
    count: HIVE_MOTHER_RING_COUNT,
    speed: HIVE_MOTHER_RING_SPEED,
    angleStep: HIVE_MOTHER_RING_ANGLE_STEP,
  },
  volleys: 1,
  intervalMs: 0,
  cooldownMs: HIVE_MOTHER_RING_COOLDOWN_MS,
};

const FAST_DRONE_LINE: AttackDefinition = {
  pattern: 'droneLine',
  params: {
    count: HIVE_MOTHER_FAST_DRONE_COUNT,
    speed: HIVE_MOTHER_FAST_DRONE_SPEED,
    angleStep: 0,
    hp: HIVE_MOTHER_FAST_DRONE_HP,
  },
  volleys: 1,
  intervalMs: 0,
  cooldownMs: HIVE_MOTHER_FAST_DRONE_COOLDOWN_MS,
};

const SPREAD_SHOT: AttackDefinition = {
  pattern: 'aimedBurst',
  params: {
    count: HIVE_MOTHER_SPREAD_COUNT,
    speed: HIVE_MOTHER_SPREAD_SPEED,
    angleStep: HIVE_MOTHER_SPREAD_ANGLE_STEP,
  },
  volleys: 1,
  intervalMs: 0,
  cooldownMs: HIVE_MOTHER_SPREAD_COOLDOWN_MS,
};

export const HIVE_MOTHER: BossDefinition = {
  id: 'hive-mother',
  name: 'Hive Mother',
  maxHp: HIVE_MOTHER_MAX_HP,
  telegraphMs: BOSS_TELEGRAPH_MS,
  movement: {
    amplitudeX: HIVE_MOTHER_MOVE_AMPLITUDE_X,
    amplitudeY: HIVE_MOTHER_MOVE_AMPLITUDE_Y,
    periodMs: HIVE_MOTHER_MOVE_PERIOD_MS,
  },
  phases: [
    { hpThreshold: BOSS_PHASE_ONE_THRESHOLD, attacks: [DRONE_LINE] },
    { hpThreshold: BOSS_PHASE_TWO_THRESHOLD, attacks: [DRONE_LINE, SLOW_RING] },
    { hpThreshold: BOSS_PHASE_THREE_THRESHOLD, attacks: [FAST_DRONE_LINE, SPREAD_SHOT] },
  ],
};
