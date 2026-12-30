import { TUNING } from '../config/tuningConfig';
import { describe, expect, it } from 'vitest';
import { updateBulletPool } from './bullets';
import { createBulletPool, setBulletVelocity, spawnBullet } from './pools';

describe('bullet movement', () => {
  it('moves active bullets by velocity and time step', () => {
    const pool = createBulletPool(2);
    const slot = spawnBullet(pool, 100, 200);
    setBulletVelocity(pool, slot, 60, -120);

    updateBulletPool(pool, 0.5);

    expect(pool.x[slot]).toBeCloseTo(130);
    expect(pool.y[slot]).toBeCloseTo(140);
    expect(pool.activeCount).toBe(1);
  });

  it('deactivates bullets beyond every world edge margin', () => {
    const pool = createBulletPool(4);
    const left = spawnBullet(pool, 0, 100);
    const right = spawnBullet(pool, 0, 100);
    const top = spawnBullet(pool, 0, 100);
    const bottom = spawnBullet(pool, 0, 100);
    setBulletVelocity(pool, left, -100, 0);
    setBulletVelocity(pool, right, 100, 0);
    setBulletVelocity(pool, top, 0, -100);
    setBulletVelocity(pool, bottom, 0, 100);

    updateBulletPool(pool, (TUNING.world.width + TUNING.world.bulletOffscreenMargin * 2) / 100);
    updateBulletPool(pool, (TUNING.world.height + TUNING.world.bulletOffscreenMargin * 2) / 100);

    expect(pool.activeCount).toBe(0);
  });

  it('ignores inactive bullets', () => {
    const pool = createBulletPool(2);

    updateBulletPool(pool, 1);

    expect(pool.activeCount).toBe(0);
  });
});
