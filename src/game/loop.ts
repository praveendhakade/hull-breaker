import { WORLD_HEIGHT } from './state';
import type { GameState } from './state';
import { MAX_BULLETS } from './pools';

export const FIXED_STEP_MS = 1000 / 60;
export const MAX_FRAME_GAP_MS = 50;

// Fixed-step worklet: the pool is preallocated and this path creates no objects.
export function advanceFixedStep(state: GameState): GameState {
  'worklet';
  const frameMs = Math.min(state.frameDeltaMs, MAX_FRAME_GAP_MS);
  state.accumulatorMs += frameMs;
  while (state.accumulatorMs >= FIXED_STEP_MS) {
    state.accumulatorMs -= FIXED_STEP_MS;
    for (let index = 0; index < MAX_BULLETS; index += 1) {
      if ((state.bullets.active[index] ?? 0) === 0) continue;
      const currentY = state.bullets.y[index] ?? -16;
      const velocityY = state.bullets.velocityY[index] ?? 0;
      const nextY = currentY + velocityY * (FIXED_STEP_MS / 1000);
      state.bullets.y[index] = nextY > WORLD_HEIGHT + 16 ? -16 : nextY;
    }
  }

  state.framesForFps += 1;
  state.elapsedForFpsMs += state.observedFrameDeltaMs;
  if (state.elapsedForFpsMs >= 1000) {
    state.fps = Math.round((state.framesForFps * 1000) / state.elapsedForFpsMs);
    state.framesForFps = 0;
    state.elapsedForFpsMs = 0;
    state.statsVersion += 1;
  }
  return state;
}
