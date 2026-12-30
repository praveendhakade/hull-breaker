import { describe, expect, it } from 'vitest';
import { BOSS_PHASE_THREE_THRESHOLD, BOSS_TELEGRAPH_MS } from '../config/bossConfig';
import {
  CORE_EATER_RAGE_COOLDOWN_MULTIPLIER,
  CORE_EATER_RAGE_MOVEMENT_MULTIPLIER,
  CORE_EATER_RAGE_TELEGRAPH_MULTIPLIER,
} from '../config/coreEaterConfig';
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
    expect(getRageTelegraphMs(normal)).toBe(BOSS_TELEGRAPH_MS);
    expect(getRageCooldownMs(normal, 800)).toBe(800);
    expect(getRageIntervalMs(normal, 100)).toBe(100);
    expect(getRageMovementStepMs(normal, 16)).toBe(16);

    const core = createGameState(CORE_EATER);
    expect(getRageTelegraphMs(core)).toBe(BOSS_TELEGRAPH_MS);
    expect(getRageCooldownMs(core, 800)).toBe(800);
    expect(getRageIntervalMs(core, 100)).toBe(100);
    expect(getRageMovementStepMs(core, 16)).toBe(16);
  });

  it('scales telegraph, cooldown, interval and movement speed while Core Eater rages', () => {
    const state = createGameState(CORE_EATER);
    const phaseThreeHp = Math.floor(CORE_EATER.maxHp * BOSS_PHASE_THREE_THRESHOLD);
    damageBoss(state, CORE_EATER.maxHp - phaseThreeHp);

    expect(getRageTelegraphMs(state)).toBeCloseTo(
      BOSS_TELEGRAPH_MS * CORE_EATER_RAGE_TELEGRAPH_MULTIPLIER,
    );
    expect(getRageCooldownMs(state, 800)).toBeCloseTo(800 * CORE_EATER_RAGE_COOLDOWN_MULTIPLIER);
    expect(getRageIntervalMs(state, 100)).toBeCloseTo(100 * CORE_EATER_RAGE_COOLDOWN_MULTIPLIER);
    expect(getRageMovementStepMs(state, 16)).toBeCloseTo(16 * CORE_EATER_RAGE_MOVEMENT_MULTIPLIER);

    state.boss.rageRemainingMs = 0;
    expect(getRageTelegraphMs(state)).toBe(BOSS_TELEGRAPH_MS);
  });
});
