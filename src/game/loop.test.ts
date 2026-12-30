import { describe, expect, it } from 'vitest';
import { BOSS_TELEGRAPH_MS } from '../config/bossConfig';
import { BOSS_DEATH_SHAKE_DURATION_MS } from '../config/juiceConfig';
import { FIXED_STEP_MS, MAX_FRAME_GAP_MS } from '../config/gameConfig';
import { damageBoss } from './boss';
import type { BossDefinition } from './bosses';
import { GAME_STATUS_LOST, GAME_STATUS_RUNNING, GAME_STATUS_WON } from './gameStatus';
import { advanceFixedStep, prepareFrame } from './loop';
import { spawnBullet } from './pools';
import { createGameState } from './state';

const PASSIVE_BOSS: BossDefinition = {
  id: 'passive',
  name: 'Passive',
  maxHp: 1,
  telegraphMs: BOSS_TELEGRAPH_MS,
  movement: { amplitudeX: 0, amplitudeY: 0, periodMs: 1000 },
  phases: [{ hpThreshold: 1, attacks: [] }],
};

const ENDURANCE_BOSS: BossDefinition = {
  id: 'endurance',
  name: 'Endurance',
  maxHp: 10000,
  telegraphMs: BOSS_TELEGRAPH_MS,
  movement: { amplitudeX: 0, amplitudeY: 0, periodMs: 1000 },
  phases: [{ hpThreshold: 1, attacks: [] }],
};

function runFrames(state: ReturnType<typeof createGameState>, frames: number): void {
  for (let index = 0; index < frames; index += 1) {
    state.frameDeltaMs = FIXED_STEP_MS;
    state.observedFrameDeltaMs = FIXED_STEP_MS;
    advanceFixedStep(state);
  }
}

describe('game loop', () => {
  it('clamps frame delta and only applies touch targets while running', () => {
    const state = createGameState(PASSIVE_BOSS);

    prepareFrame(state, 500, 50, 200);
    expect(state.frameDeltaMs).toBe(MAX_FRAME_GAP_MS);
    expect(state.observedFrameDeltaMs).toBe(500);
    expect(state.playerX).toBe(50);
    expect(state.playerY).toBe(200);

    state.status = GAME_STATUS_LOST;
    prepareFrame(state, 16, 90, 300);
    expect(state.frameDeltaMs).toBe(16);
    expect(state.playerX).toBe(50);
    expect(state.playerY).toBe(200);
  });

  it('counts active fight time', () => {
    const state = createGameState(ENDURANCE_BOSS);
    runFrames(state, 60);

    expect(state.status).toBe(GAME_STATUS_RUNNING);
    expect(state.runTimeMs).toBeGreaterThan(900);
    expect(state.runTimeMs).toBeLessThan(1100);
  });

  it('continues accumulated fight time from previous bosses', () => {
    const state = createGameState(ENDURANCE_BOSS, { elapsedRunTimeMs: 5000 });
    runFrames(state, 60);

    expect(state.runTimeMs).toBeGreaterThan(5900);
    expect(state.runTimeMs).toBeLessThan(6100);
  });

  it('detects a win and stops simulating', () => {
    const state = createGameState(PASSIVE_BOSS);
    runFrames(state, 300);

    expect(state.status).toBe(GAME_STATUS_WON);
    expect(state.resultVersion).toBe(1);
    const frozenTime = state.runTimeMs;
    runFrames(state, 30);
    expect(state.runTimeMs).toBe(frozenTime);
  });

  it('keeps death effects animating without counting fight time after a win', () => {
    const state = createGameState(PASSIVE_BOSS);
    damageBoss(state, PASSIVE_BOSS.maxHp);
    const frozenTime = state.runTimeMs;
    const spawnedParticles = state.particles.activeCount;

    runFrames(state, 10);

    expect(state.runTimeMs).toBe(frozenTime);
    expect(state.shakeRemainingMs).toBeLessThan(BOSS_DEATH_SHAKE_DURATION_MS);
    expect(state.particles.activeCount).toBe(spawnedParticles);

    runFrames(state, 60);
    expect(state.shakeRemainingMs).toBe(0);
    expect(state.particles.activeCount).toBe(0);
  });

  it('detects a loss and stops simulating', () => {
    const state = createGameState(ENDURANCE_BOSS);
    state.playerHp = 1;
    spawnBullet(state.enemyBullets, state.playerX, state.playerY);
    runFrames(state, 1);

    expect(state.status).toBe(GAME_STATUS_LOST);
    expect(state.resultVersion).toBe(1);
    const frozenTime = state.runTimeMs;
    runFrames(state, 30);
    expect(state.runTimeMs).toBe(frozenTime);
  });
});
