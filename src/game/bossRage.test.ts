import { TUNING } from '../config/tuningConfig';
import { describe, expect, it } from 'vitest';
import { CORE_EATER, SCRAPJAW } from './bosses';
import { damageBoss } from './boss';
import {
  getRageCooldownMs,
  getRageIntervalMs,
  getRageMovementStepMs,
  getRageTelegraphMs,
} from './bossRage';
import { createGameState } from './state';

describe('boss rage scaling', () => {
  it('leaves bosses without rage and inactive phases at normal speed', () => {
    const normal = createGameState(SCRAPJAW);
    expect(getRageTelegraphMs(normal)).toBe(TUNING.boss.telegraphMs);
    expect(getRageCooldownMs(normal, 800)).toBe(800);
    expect(getRageIntervalMs(normal, 100)).toBe(100);
    expect(getRageMovementStepMs(normal, 16)).toBe(16);

    const core = createGameState(CORE_EATER);
    expect(getRageTelegraphMs(core)).toBe(TUNING.boss.telegraphMs);
    expect(getRageCooldownMs(core, 800)).toBe(800);
    expect(getRageIntervalMs(core, 100)).toBe(100);
    expect(getRageMovementStepMs(core, 16)).toBe(16);
  });

  it('scales telegraph, cooldown, interval and movement speed while Core Eater rages', () => {
    const state = createGameState(CORE_EATER);
    const phaseThreeHp = Math.floor(CORE_EATER.maxHp * TUNING.boss.phaseThreeThreshold);
    damageBoss(state, CORE_EATER.maxHp - phaseThreeHp);

    expect(getRageTelegraphMs(state)).toBeCloseTo(
      TUNING.boss.telegraphMs * TUNING.bosses.coreEater.rage.telegraphMultiplier,
    );
    expect(getRageCooldownMs(state, 800)).toBeCloseTo(
      800 * TUNING.bosses.coreEater.rage.cooldownMultiplier,
    );
    expect(getRageIntervalMs(state, 100)).toBeCloseTo(
      100 * TUNING.bosses.coreEater.rage.cooldownMultiplier,
    );
    expect(getRageMovementStepMs(state, 16)).toBeCloseTo(
      16 * TUNING.bosses.coreEater.rage.movementMultiplier,
    );

    state.boss.rageRemainingMs = 0;
    expect(getRageTelegraphMs(state)).toBe(TUNING.boss.telegraphMs);
  });
});
