import {
  BOSS_DEATH_SHAKE_DURATION_MS,
  BOSS_DEATH_SHAKE_MAGNITUDE,
  BOSS_HIT_SHAKE_DURATION_MS,
  BOSS_HIT_SHAKE_MAGNITUDE,
  SHAKE_FREQUENCY,
  SHAKE_Y_FREQUENCY_SCALE,
} from '../config/juiceConfig';
import type { GameState } from './state';

// Worklet helpers must appear before callers so UI-runtime closures can resolve them.
function triggerShake(state: GameState, magnitude: number, durationMs: number): void {
  'worklet';
  if (state.shakeRemainingMs > 0 && magnitude < state.shakeMagnitude) return;
  state.shakeMagnitude = magnitude;
  state.shakeDurationMs = durationMs;
  state.shakeRemainingMs = durationMs;
}

export function triggerBossHitShake(state: GameState): void {
  'worklet';
  triggerShake(state, BOSS_HIT_SHAKE_MAGNITUDE, BOSS_HIT_SHAKE_DURATION_MS);
}

export function triggerBossDeathShake(state: GameState): void {
  'worklet';
  triggerShake(state, BOSS_DEATH_SHAKE_MAGNITUDE, BOSS_DEATH_SHAKE_DURATION_MS);
}

export function updateScreenShake(state: GameState, stepMs: number): void {
  'worklet';
  if (state.shakeRemainingMs <= 0) {
    state.shakeX = 0;
    state.shakeY = 0;
    return;
  }
  const remaining = Math.max(0, state.shakeRemainingMs - stepMs);
  state.shakeRemainingMs = remaining;
  if (remaining === 0 || state.shakeDurationMs <= 0) {
    state.shakeX = 0;
    state.shakeY = 0;
    return;
  }
  const progress = remaining / state.shakeDurationMs;
  const phase = remaining * SHAKE_FREQUENCY;
  state.shakeX = Math.sin(phase) * state.shakeMagnitude * progress;
  state.shakeY = Math.cos(phase * SHAKE_Y_FREQUENCY_SCALE) * state.shakeMagnitude * progress;
}
