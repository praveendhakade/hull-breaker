import { describe, expect, it } from 'vitest';
import {
  BOSS_DEATH_SHAKE_DURATION_MS,
  BOSS_DEATH_SHAKE_MAGNITUDE,
  BOSS_HIT_SHAKE_DURATION_MS,
  BOSS_HIT_SHAKE_MAGNITUDE,
} from '../config/juiceConfig';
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

    expect(state.shakeMagnitude).toBe(BOSS_HIT_SHAKE_MAGNITUDE);
    expect(state.shakeRemainingMs).toBe(BOSS_HIT_SHAKE_DURATION_MS);

    updateScreenShake(state, BOSS_HIT_SHAKE_DURATION_MS / 2);
    expect(state.shakeRemainingMs).toBeCloseTo(BOSS_HIT_SHAKE_DURATION_MS / 2);
    expect(state.shakeX !== 0 || state.shakeY !== 0).toBe(true);

    updateScreenShake(state, BOSS_HIT_SHAKE_DURATION_MS);
    expect(state.shakeRemainingMs).toBe(0);
    expect(state.shakeX).toBe(0);
    expect(state.shakeY).toBe(0);
  });

  it('upgrades to the larger death shake and ignores later small hits', () => {
    const state = createGameState(DEFAULT_BOSS);
    triggerBossHitShake(state);
    triggerBossDeathShake(state);

    expect(state.shakeMagnitude).toBe(BOSS_DEATH_SHAKE_MAGNITUDE);
    expect(state.shakeRemainingMs).toBe(BOSS_DEATH_SHAKE_DURATION_MS);

    triggerBossHitShake(state);
    expect(state.shakeMagnitude).toBe(BOSS_DEATH_SHAKE_MAGNITUDE);
    expect(state.shakeRemainingMs).toBe(BOSS_DEATH_SHAKE_DURATION_MS);
  });
});
