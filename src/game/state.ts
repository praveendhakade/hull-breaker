import { createBulletPool, spawnDebugBullets } from './pools';
import type { BulletPool } from './pools';

export const WORLD_WIDTH = 360;
export const WORLD_HEIGHT = 640;

export interface GameState {
  playerX: number;
  playerY: number;
  accumulatorMs: number;
  frameDeltaMs: number;
  observedFrameDeltaMs: number;
  elapsedForFpsMs: number;
  framesForFps: number;
  fps: number;
  statsVersion: number;
  bullets: BulletPool;
}

export function createInitialState(): GameState {
  const state: GameState = {
    playerX: WORLD_WIDTH / 2,
    playerY: WORLD_HEIGHT - 78,
    accumulatorMs: 0,
    frameDeltaMs: 0,
    observedFrameDeltaMs: 0,
    elapsedForFpsMs: 0,
    framesForFps: 0,
    fps: 0,
    statsVersion: 0,
    bullets: createBulletPool(),
  };
  spawnDebugBullets(state.bullets);
  return state;
}
