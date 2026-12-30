import { TUNING } from '../config/tuningConfig';
import { describe, expect, it } from 'vitest';
import type { BossDefinition } from './bosses';
import { updateBossMovement } from './bossMovement';
import { createBossRuntime } from './bossRuntime';

const MOVING_BOSS: BossDefinition = {
  id: 'moving',
  name: 'Moving',
  maxHp: 100,
  telegraphMs: 500,
  movement: { amplitudeX: 70, amplitudeY: 12, periodMs: 4000 },
  phases: [{ hpThreshold: 1, attacks: [] }],
};

const STILL_BOSS: BossDefinition = {
  id: 'still',
  name: 'Still',
  maxHp: 100,
  telegraphMs: 500,
  movement: { amplitudeX: 70, amplitudeY: 12, periodMs: 0 },
  phases: [{ hpThreshold: 1, attacks: [] }],
};

describe('boss movement', () => {
  it('sways within its configured amplitude and returns to the origin each period', () => {
    const boss = createBossRuntime(MOVING_BOSS);
    updateBossMovement(boss, MOVING_BOSS.movement, 1000);

    expect(boss.moveClockMs).toBe(1000);
    expect(boss.x).not.toBe(TUNING.boss.x);
    expect(Math.abs(boss.x - TUNING.boss.x)).toBeLessThanOrEqual(70);
    expect(Math.abs(boss.y - TUNING.boss.y)).toBeLessThanOrEqual(12);

    boss.x = 0;
    boss.y = 0;
    updateBossMovement(boss, MOVING_BOSS.movement, 3000);
    expect(boss.moveClockMs).toBe(0);
    expect(boss.x).toBeCloseTo(TUNING.boss.x);
    expect(boss.y).toBeCloseTo(TUNING.boss.y);
  });

  it('reaches the full horizontal amplitude at a quarter period', () => {
    const boss = createBossRuntime(MOVING_BOSS);
    updateBossMovement(boss, MOVING_BOSS.movement, 1000);
    expect(boss.x).toBeCloseTo(TUNING.boss.x + 70);
  });

  it('keeps a boss with zero period stationary', () => {
    const boss = createBossRuntime(STILL_BOSS);
    updateBossMovement(boss, STILL_BOSS.movement, 500);

    expect(boss.x).toBe(TUNING.boss.x);
    expect(boss.y).toBe(TUNING.boss.y);
    expect(boss.moveClockMs).toBe(0);
  });
});
