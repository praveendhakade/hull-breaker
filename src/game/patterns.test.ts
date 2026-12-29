import { describe, expect, it } from 'vitest';
import { TEST_BOSS } from './bosses';
import { fireAimedBurst, fireRing, fireSpiral, fireSweepStream, fireWallWithGap } from './patterns';
import { createGameState } from './state';

describe('pattern emitters', () => {
  it('ring spawns count bullets spaced by angleStep', () => {
    const state = createGameState(TEST_BOSS);
    state.boss.x = 180;
    state.boss.y = 100;
    fireRing(state, { count: 4, speed: 100, angleStep: 90, intervalMs: 1000 });

    expect(state.enemyBullets.activeCount).toBe(4);
    expect(state.enemyBullets.velocityX[0]).toBeCloseTo(100);
    expect(state.enemyBullets.velocityY[0]).toBeCloseTo(0);
    expect(state.enemyBullets.velocityX[1]).toBeCloseTo(0);
    expect(state.enemyBullets.velocityY[1]).toBeCloseTo(100);
  });

  it('spiral emits arms and advances its angle', () => {
    const state = createGameState(TEST_BOSS);
    fireSpiral(state, { count: 2, speed: 80, angleStep: 90, intervalMs: 500 });

    expect(state.enemyBullets.activeCount).toBe(2);
    expect(state.boss.patternAngle).toBeCloseTo(Math.PI / 2);
    expect(state.enemyBullets.velocityX[0]).toBeCloseTo(80);
    expect(state.enemyBullets.velocityX[1]).toBeCloseTo(-80);
  });

  it('aimed burst points at the player with the requested spread', () => {
    const state = createGameState(TEST_BOSS);
    state.boss.x = 180;
    state.boss.y = 100;
    state.playerX = 180;
    state.playerY = 400;
    fireAimedBurst(state, { count: 3, speed: 100, angleStep: 10, intervalMs: 1000 });

    expect(state.enemyBullets.activeCount).toBe(3);
    expect(state.enemyBullets.velocityX[1]).toBeCloseTo(0);
    expect(state.enemyBullets.velocityY[1]).toBeCloseTo(100);
    expect(state.enemyBullets.velocityX[0]).toBeGreaterThan(0);
    expect(state.enemyBullets.velocityX[2]).toBeLessThan(0);
  });

  it('sweep stream fires a fan and advances its sweep angle', () => {
    const state = createGameState(TEST_BOSS);
    fireSweepStream(state, { count: 3, speed: 90, angleStep: 15, intervalMs: 600 });

    expect(state.enemyBullets.activeCount).toBe(3);
    expect(state.boss.patternAngle).toBeCloseTo(Math.PI / 12);
    expect(state.enemyBullets.velocityY[1]).toBeGreaterThan(89);
  });

  it('wall with moving gap skips the gap column', () => {
    const state = createGameState(TEST_BOSS);
    state.boss.patternAngle = 0;
    fireWallWithGap(state, { count: 5, speed: 80, angleStep: 30, intervalMs: 1000 });

    expect(state.enemyBullets.activeCount).toBe(4);
    expect(state.enemyBullets.velocityY[0]).toBeCloseTo(80);
    expect(state.enemyBullets.velocityX[0]).toBeCloseTo(0);
    expect(state.boss.patternAngle).toBeCloseTo(Math.PI / 6);
  });
});
