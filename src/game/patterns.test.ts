import { TUNING } from '../config/tuningConfig';
import { describe, expect, it } from 'vitest';
import { SCRAPJAW } from './bosses';
import {
  fireAimedBurst,
  fireDoubleSpiral,
  fireDroneLine,
  fireRing,
  fireSpiral,
  fireSweepStream,
  fireWallWithGap,
} from './patterns';
import { createGameState } from './state';

const DEGREES_TO_RADIANS = Math.PI / 180;

describe('pattern emitters', () => {
  it('ring spawns count bullets spaced by angleStep', () => {
    const state = createGameState(SCRAPJAW);
    state.boss.x = 180;
    state.boss.y = 100;
    fireRing(state, { count: 4, speed: 100, angleStep: 90 });

    expect(state.enemyBullets.activeCount).toBe(4);
    expect(state.enemyBullets.velocityX[0]).toBeCloseTo(100);
    expect(state.enemyBullets.velocityY[0]).toBeCloseTo(0);
    expect(state.enemyBullets.velocityX[1]).toBeCloseTo(0);
    expect(state.enemyBullets.velocityY[1]).toBeCloseTo(100);
  });

  it('spiral emits arms and advances its angle', () => {
    const state = createGameState(SCRAPJAW);
    fireSpiral(state, { count: 2, speed: 80, angleStep: 90 });

    expect(state.enemyBullets.activeCount).toBe(2);
    expect(state.boss.patternAngle).toBeCloseTo(Math.PI / 2);
    expect(state.enemyBullets.velocityX[0]).toBeCloseTo(80);
    expect(state.enemyBullets.velocityX[1]).toBeCloseTo(-80);
  });

  it('double spiral turns one spiral forward and the other backward', () => {
    const state = createGameState(SCRAPJAW);
    fireDoubleSpiral(state, { count: 2, speed: 80, angleStep: 30 });
    fireDoubleSpiral(state, { count: 2, speed: 80, angleStep: 30 });

    expect(state.enemyBullets.activeCount).toBe(8);
    expect(state.boss.patternAngle).toBeCloseTo((60 * Math.PI) / 180);
    // Second volley: forward arms at +30 and +210 degrees, mirrored at -30 and +150.
    expect(state.enemyBullets.velocityX[4]).toBeCloseTo(80 * Math.cos(Math.PI / 6));
    expect(state.enemyBullets.velocityY[4]).toBeCloseTo(40);
    expect(state.enemyBullets.velocityX[5]).toBeCloseTo(80 * Math.cos(Math.PI / 6));
    expect(state.enemyBullets.velocityY[5]).toBeCloseTo(-40);
    expect(state.enemyBullets.velocityX[6]).toBeCloseTo(-80 * Math.cos(Math.PI / 6));
    expect(state.enemyBullets.velocityY[6]).toBeCloseTo(-40);
    expect(state.enemyBullets.velocityX[7]).toBeCloseTo(-80 * Math.cos(Math.PI / 6));
    expect(state.enemyBullets.velocityY[7]).toBeCloseTo(40);
  });

  it('aimed burst points at the player with the requested spread', () => {
    const state = createGameState(SCRAPJAW);
    state.boss.x = 180;
    state.boss.y = 100;
    state.playerX = 180;
    state.playerY = 400;
    fireAimedBurst(state, { count: 3, speed: 100, angleStep: 10 });

    expect(state.enemyBullets.activeCount).toBe(3);
    expect(state.enemyBullets.velocityX[1]).toBeCloseTo(0);
    expect(state.enemyBullets.velocityY[1]).toBeCloseTo(100);
    expect(state.enemyBullets.velocityX[0]).toBeGreaterThan(0);
    expect(state.enemyBullets.velocityX[2]).toBeLessThan(0);
  });

  it('sweep stream starts at the sweep arc edge and walks by angleStep', () => {
    const state = createGameState(SCRAPJAW);
    fireSweepStream(state, { count: 3, speed: 90, angleStep: 15 });

    const startAngle = (90 - TUNING.patterns.sweepArcDegrees / 2) * DEGREES_TO_RADIANS;
    expect(state.enemyBullets.activeCount).toBe(3);
    expect(state.boss.patternAngle).toBeCloseTo(Math.PI / 12);
    expect(state.enemyBullets.velocityX[1]).toBeCloseTo(90 * Math.cos(startAngle));
    expect(state.enemyBullets.velocityY[1]).toBeCloseTo(90 * Math.sin(startAngle));
  });

  it('drone line spawns drones in evenly spaced descending lanes', () => {
    const state = createGameState(SCRAPJAW);
    state.boss.y = 100;
    fireDroneLine(state, { count: 3, speed: 70, angleStep: 0, hp: 2 });

    expect(state.drones.activeCount).toBe(3);
    expect(state.drones.x[0]).toBeCloseTo(90);
    expect(state.drones.x[1]).toBeCloseTo(180);
    expect(state.drones.x[2]).toBeCloseTo(270);
    expect(state.drones.y[0]).toBeCloseTo(100 + 28);
    expect(state.drones.velocityY[0]).toBe(70);
    expect(state.drones.hp[0]).toBe(2);
  });

  it('drone line stops spawning at the twelve-drone pool cap', () => {
    const state = createGameState(SCRAPJAW);
    fireDroneLine(state, { count: 15, speed: 70, angleStep: 0, hp: 2 });

    expect(state.drones.activeCount).toBe(12);
  });

  it('wall with moving gap skips the gap column', () => {
    const state = createGameState(SCRAPJAW);
    state.boss.patternAngle = 0;
    fireWallWithGap(state, { count: 5, speed: 80, angleStep: 30 });

    expect(state.enemyBullets.activeCount).toBe(4);
    expect(state.enemyBullets.velocityY[0]).toBeCloseTo(80);
    expect(state.enemyBullets.velocityX[0]).toBeCloseTo(0);
    expect(state.boss.patternAngle).toBeCloseTo(Math.PI / 6);
  });
});
