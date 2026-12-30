import { FIXED_STEP_MS, FPS_WINDOW_MS, MAX_FRAME_GAP_MS } from '../config/gameConfig';
import { updateBoss } from './boss';
import { updateBulletPool } from './bullets';
import { resolveCombat } from './combat';
import { updateDrones } from './drones';
import { GAME_STATUS_RUNNING } from './gameStatus';
import { updateParticles } from './particles';
import { updatePlayer } from './player';
import { updateScreenShake } from './screenShake';
import type { GameState } from './state';

function updateEffects(state: GameState, stepMs: number): void {
  'worklet';
  updateScreenShake(state, stepMs);
  updateParticles(state.particles, stepMs);
}

function stepGame(state: GameState, stepSeconds: number): void {
  'worklet';
  state.runTimeMs += FIXED_STEP_MS;
  state.playerCircle.x = state.playerX;
  state.playerCircle.y = state.playerY;
  updatePlayer(state, FIXED_STEP_MS);
  updateBoss(state, FIXED_STEP_MS);
  state.bossCircle.x = state.boss.x;
  state.bossCircle.y = state.boss.y;
  updateBulletPool(state.playerBullets, stepSeconds);
  updateBulletPool(state.enemyBullets, stepSeconds);
  updateDrones(state.drones, stepSeconds);
  resolveCombat(state);
  updateEffects(state, FIXED_STEP_MS);
}

function updateFps(state: GameState): void {
  'worklet';
  state.framesForFps += 1;
  state.elapsedForFpsMs += state.observedFrameDeltaMs;
  if (state.elapsedForFpsMs < FPS_WINDOW_MS) return;
  state.fps = Math.round((state.framesForFps * 1000) / state.elapsedForFpsMs);
  state.framesForFps = 0;
  state.elapsedForFpsMs = 0;
  state.statsVersion += 1;
}

export function prepareFrame(
  state: GameState,
  frameDeltaMs: number,
  playerTargetX: number,
  playerTargetY: number,
): void {
  'worklet';
  state.frameDeltaMs = Math.min(frameDeltaMs, MAX_FRAME_GAP_MS);
  state.observedFrameDeltaMs = frameDeltaMs;
  if (state.status !== GAME_STATUS_RUNNING) return;
  state.playerX = playerTargetX;
  state.playerY = playerTargetY;
}

export function advanceFixedStep(state: GameState): GameState {
  'worklet';
  const frameMs = Math.min(state.frameDeltaMs, MAX_FRAME_GAP_MS);
  state.accumulatorMs += frameMs;
  const stepSeconds = FIXED_STEP_MS / 1000;
  while (state.accumulatorMs >= FIXED_STEP_MS) {
    state.accumulatorMs -= FIXED_STEP_MS;
    if (state.status === GAME_STATUS_RUNNING) {
      stepGame(state, stepSeconds);
    } else {
      // Keep death particles and shake animating after the fight has ended.
      updateEffects(state, FIXED_STEP_MS);
    }
  }
  updateFps(state);
  return state;
}
