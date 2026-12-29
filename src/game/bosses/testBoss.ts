import {
  TEST_BOSS_BURST_ANGLE_STEP,
  TEST_BOSS_BURST_COUNT,
  TEST_BOSS_BURST_SPEED,
  TEST_BOSS_INTERVAL_MS,
  TEST_BOSS_MAX_HP,
  TEST_BOSS_PHASE_THREE_THRESHOLD,
  TEST_BOSS_PHASE_TWO_THRESHOLD,
  TEST_BOSS_TELEGRAPH_MS,
} from '../../config/bossConfig';
import type { AttackDefinition, BossDefinition } from './types';

const TEST_ATTACK: AttackDefinition = {
  pattern: 'aimedBurst',
  params: {
    count: TEST_BOSS_BURST_COUNT,
    speed: TEST_BOSS_BURST_SPEED,
    angleStep: TEST_BOSS_BURST_ANGLE_STEP,
    intervalMs: TEST_BOSS_INTERVAL_MS,
  },
};

export const TEST_BOSS: BossDefinition = {
  id: 'test-boss',
  name: 'Scrapjaw',
  maxHp: TEST_BOSS_MAX_HP,
  telegraphMs: TEST_BOSS_TELEGRAPH_MS,
  phases: [
    { hpThreshold: 1, attacks: [TEST_ATTACK] },
    { hpThreshold: TEST_BOSS_PHASE_TWO_THRESHOLD, attacks: [TEST_ATTACK] },
    { hpThreshold: TEST_BOSS_PHASE_THREE_THRESHOLD, attacks: [TEST_ATTACK] },
  ],
};
