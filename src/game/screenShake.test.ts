import { TUNING } from '../config/tuningConfig';
import { describe, expect, it } from 'vitest';
import { DEFAULT_BOSS } from './bosses';
import { triggerBossDeathShake, triggerBossHitShake, updateScreenShake } from './screenShake';
import { createGameState } from './state';

describe('screen shake', () => {
  it('starts idle with no offset', () => {
    const state = createGameState(DEFAULT_BOSS);

    expect(state.shakeRemainingMs).toBe(0);
    expect(state.shakeX).toBe(0);
    expect(state.shakeY).toBe(0);
  });

  it('applies a small decaying shake on boss hit', () => {
    const state = createGameState(DEFAULT_BOSS);
    triggerBossHitShake(state);

    expect(state.shakeMagnitude).toBe(TUNING.juice.bossHitShakeMagnitude);
    expect(state.shakeRemainingMs).toBe(TUNING.juice.bossHitShakeDurationMs);

    updateScreenShake(state, TUNING.juice.bossHitShakeDurationMs / 2);
    expect(state.shakeRemainingMs).toBeCloseTo(TUNING.juice.bossHitShakeDurationMs / 2);
    expect(state.shakeX !== 0 || state.shakeY !== 0).toBe(true);

    updateScreenShake(state, TUNING.juice.bossHitShakeDurationMs);
    expect(state.shakeRemainingMs).toBe(0);
    expect(state.shakeX).toBe(0);
    expect(state.shakeY).toBe(0);
  });

  it('upgrades to the larger death shake and ignores later small hits', () => {
    const state = createGameState(DEFAULT_BOSS);
    triggerBossHitShake(state);
    triggerBossDeathShake(state);

    expect(state.shakeMagnitude).toBe(TUNING.juice.bossDeathShakeMagnitude);
    expect(state.shakeRemainingMs).toBe(TUNING.juice.bossDeathShakeDurationMs);

    triggerBossHitShake(state);
    expect(state.shakeMagnitude).toBe(TUNING.juice.bossDeathShakeMagnitude);
    expect(state.shakeRemainingMs).toBe(TUNING.juice.bossDeathShakeDurationMs);
  });
});
