import { TUNING } from '../config/tuningConfig';
import { describe, expect, it } from 'vitest';
import { DEFAULT_BOSS } from './bosses';
import { getFireIntervalMs } from './fireRate';
import { createGameState } from './state';

describe('game state fight options', () => {
  it('carries hp, upgrades and elapsed fight time into a new fight', () => {
    const upgrades = { rapidFire: 1, twinShot: 1, shield: 2 };
    const state = createGameState(DEFAULT_BOSS, {
      playerHp: TUNING.player.maxHp - 1,
      upgrades,
      elapsedRunTimeMs: 12345,
    });

    expect(state.playerHp).toBe(TUNING.player.maxHp - 1);
    expect(state.runTimeMs).toBe(12345);
    expect(state.upgrades).toBe(upgrades);
    expect(state.shieldCharges).toBe(2);
    expect(state.playerFireTimerMs).toBeCloseTo(getFireIntervalMs(1));
  });

  it('defaults to a full hp, unupgraded run at zero time', () => {
    const state = createGameState(DEFAULT_BOSS);

    expect(state.playerHp).toBe(TUNING.player.maxHp);
    expect(state.runTimeMs).toBe(0);
    expect(state.shieldCharges).toBe(0);
    expect(state.upgrades).toEqual({ rapidFire: 0, twinShot: 0, shield: 0 });
    expect(state.drones.activeCount).toBe(0);
    expect(state.particles.activeCount).toBe(0);
    expect(state.playerShotVersion).toBe(0);
    expect(state.bossHitVersion).toBe(0);
    expect(state.bossDefeatedVersion).toBe(0);
    expect(state.shakeX).toBe(0);
  });
});
