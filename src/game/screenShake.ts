import { TUNING } from '../config/tuningConfig';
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
  triggerShake(state, TUNING.juice.bossHitShakeMagnitude, TUNING.juice.bossHitShakeDurationMs);
}

export function triggerBossDeathShake(state: GameState): void {
  'worklet';
  triggerShake(state, TUNING.juice.bossDeathShakeMagnitude, TUNING.juice.bossDeathShakeDurationMs);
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
  const phase = remaining * TUNING.juice.shakeFrequency;
  state.shakeX = Math.sin(phase) * state.shakeMagnitude * progress;
  state.shakeY =
    Math.cos(phase * TUNING.juice.shakeYFrequencyScale) * state.shakeMagnitude * progress;
}
