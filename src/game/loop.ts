import { TUNING } from '../config/tuningConfig';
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
  state.runTimeMs += TUNING.frame.fixedStepMs;
  state.playerCircle.x = state.playerX;
  state.playerCircle.y = state.playerY;
  updatePlayer(state, TUNING.frame.fixedStepMs);
  updateBoss(state, TUNING.frame.fixedStepMs);
  state.bossCircle.x = state.boss.x;
  state.bossCircle.y = state.boss.y;
  updateBulletPool(state.playerBullets, stepSeconds);
  updateBulletPool(state.enemyBullets, stepSeconds);
  updateDrones(state.drones, stepSeconds);
  resolveCombat(state);
  updateEffects(state, TUNING.frame.fixedStepMs);
}

function updateFps(state: GameState): void {
  'worklet';
  state.framesForFps += 1;
  state.elapsedForFpsMs += state.observedFrameDeltaMs;
  if (state.elapsedForFpsMs < TUNING.frame.fpsWindowMs) return;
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
  state.frameDeltaMs = Math.min(frameDeltaMs, TUNING.frame.maxFrameGapMs);
  state.observedFrameDeltaMs = frameDeltaMs;
  if (state.status !== GAME_STATUS_RUNNING) return;
  state.playerX = playerTargetX;
  state.playerY = playerTargetY;
}

export function advanceFixedStep(state: GameState): GameState {
  'worklet';
  const frameMs = Math.min(state.frameDeltaMs, TUNING.frame.maxFrameGapMs);
  state.accumulatorMs += frameMs;
  const stepSeconds = TUNING.frame.fixedStepMs / 1000;
  while (state.accumulatorMs >= TUNING.frame.fixedStepMs) {
    state.accumulatorMs -= TUNING.frame.fixedStepMs;
    if (state.status === GAME_STATUS_RUNNING) {
      stepGame(state, stepSeconds);
    } else {
      // Keep death particles and shake animating after the fight has ended.
      updateEffects(state, TUNING.frame.fixedStepMs);
    }
  }
  updateFps(state);
  return state;
}
