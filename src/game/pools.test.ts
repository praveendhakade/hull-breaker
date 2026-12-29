import { describe, expect, it } from 'vitest';
import {
  clearActiveBullets,
  createBulletPool,
  deactivateBullet,
  INACTIVE_POSITION,
  MAX_BULLETS,
  MAX_ENEMY_BULLETS,
  MAX_PLAYER_BULLETS,
  setBulletVelocity,
  spawnBullet,
} from './pools';

describe('bullet pools', () => {
  it('keeps the combined pool capacity at the 300 bullet limit', () => {
    expect(MAX_PLAYER_BULLETS + MAX_ENEMY_BULLETS).toBe(MAX_BULLETS);
  });

  it('creates a fixed-size pool with inactive bullets', () => {
    const pool = createBulletPool(MAX_BULLETS);

    expect(pool.x).toHaveLength(MAX_BULLETS);
    expect(pool.y).toHaveLength(MAX_BULLETS);
    expect(pool.velocityX).toHaveLength(MAX_BULLETS);
    expect(pool.velocityY).toHaveLength(MAX_BULLETS);
    expect(pool.active).toHaveLength(MAX_BULLETS);
    expect(pool.activeCount).toBe(0);
  });

  it('spawns, sets velocity, and deactivates a bullet', () => {
    const pool = createBulletPool(4);
    const slot = spawnBullet(pool, 10, 20);
    setBulletVelocity(pool, slot, 3, -4);

    expect(pool.activeCount).toBe(1);
    expect(pool.x[slot]).toBe(10);
    expect(pool.y[slot]).toBe(20);
    expect(pool.velocityX[slot]).toBe(3);
    expect(pool.velocityY[slot]).toBe(-4);

    deactivateBullet(pool, slot);
    expect(pool.activeCount).toBe(0);
    expect(pool.active[slot]).toBe(0);
    expect(pool.x[slot]).toBe(INACTIVE_POSITION);
  });

  it('reuses slots when the pool is full', () => {
    const pool = createBulletPool(2);
    spawnBullet(pool, 1, 1);
    spawnBullet(pool, 2, 2);
    spawnBullet(pool, 3, 3);

    expect(pool.activeCount).toBe(2);
    expect(pool.x).toHaveLength(2);
  });

  it('clears every active bullet', () => {
    const pool = createBulletPool(3);
    spawnBullet(pool, 1, 1);
    spawnBullet(pool, 2, 2);
    clearActiveBullets(pool);

    expect(pool.activeCount).toBe(0);
    expect(Array.from(pool.active)).toEqual([0, 0, 0]);
  });
});
