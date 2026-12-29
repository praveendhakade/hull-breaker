import { describe, expect, it } from 'vitest';
import { BOSS_X, BOSS_Y } from '../config/bossConfig';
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
    expect(boss.x).not.toBe(BOSS_X);
    expect(Math.abs(boss.x - BOSS_X)).toBeLessThanOrEqual(70);
    expect(Math.abs(boss.y - BOSS_Y)).toBeLessThanOrEqual(12);

    boss.x = 0;
    boss.y = 0;
    updateBossMovement(boss, MOVING_BOSS.movement, 3000);
    expect(boss.moveClockMs).toBe(0);
    expect(boss.x).toBeCloseTo(BOSS_X);
    expect(boss.y).toBeCloseTo(BOSS_Y);
  });

  it('reaches the full horizontal amplitude at a quarter period', () => {
    const boss = createBossRuntime(MOVING_BOSS);
    updateBossMovement(boss, MOVING_BOSS.movement, 1000);
    expect(boss.x).toBeCloseTo(BOSS_X + 70);
  });

  it('keeps a boss with zero period stationary', () => {
    const boss = createBossRuntime(STILL_BOSS);
    updateBossMovement(boss, STILL_BOSS.movement, 500);

    expect(boss.x).toBe(BOSS_X);
    expect(boss.y).toBe(BOSS_Y);
    expect(boss.moveClockMs).toBe(0);
  });
});
