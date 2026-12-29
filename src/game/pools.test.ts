import { describe, expect, it } from 'vitest';
import { createBulletPool, MAX_BULLETS } from './pools';

describe('createBulletPool', () => {
  it('creates a fixed-size pool with no active bullets', () => {
    const pool = createBulletPool();

    expect(pool.x).toHaveLength(MAX_BULLETS);
    expect(pool.y).toHaveLength(MAX_BULLETS);
    expect(pool.velocityY).toHaveLength(MAX_BULLETS);
    expect(pool.active).toHaveLength(MAX_BULLETS);
    expect(pool.activeCount).toBe(0);
  });
});
