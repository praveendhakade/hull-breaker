import { TUNING } from '../config/tuningConfig';
import { describe, expect, it } from 'vitest';
import {
  createParticlePool,
  spawnParticleBurst,
  updateParticles,
  type ParticleBurst,
} from './particles';

const TEST_BURST: ParticleBurst = {
  count: 36,
  speed: 100,
  lifeMs: 500,
  sizeMin: 2,
  sizeMax: 4,
};

describe('particle pool', () => {
  it('creates a fixed pool of 100 inactive slots', () => {
    const pool = createParticlePool();

    expect(pool.capacity).toBe(TUNING.juice.maxParticles);
    expect(pool.activeCount).toBe(0);
    expect(pool.active).toHaveLength(TUNING.juice.maxParticles);
  });

  it('spawns a deterministic burst from the origin point', () => {
    const pool = createParticlePool();

    spawnParticleBurst(pool, 12, 34, TEST_BURST);

    expect(pool.activeCount).toBe(36);
    expect(pool.x[0]).toBe(12);
    expect(pool.y[0]).toBe(34);
    expect(pool.lifeMs[0]).toBeCloseTo(500 * 0.75);
    expect(pool.size[0]).toBe(2);
    expect(pool.size[4]).toBeCloseTo(4);
  });

  it('moves particles and deactivates them when life expires', () => {
    const pool = createParticlePool();
    spawnParticleBurst(pool, 10, 20, { ...TEST_BURST, count: 1, lifeMs: 500 });

    updateParticles(pool, 300);
    expect(pool.activeCount).toBe(1);
    expect(pool.x[0]).toBeCloseTo(10 + 100 * 0.3);
    expect(pool.lifeMs[0]).toBeCloseTo(75);

    updateParticles(pool, 100);
    expect(pool.activeCount).toBe(0);
    expect(pool.active[0]).toBe(0);
  });

  it('never exceeds the 100 particle cap and reuses old slots', () => {
    const pool = createParticlePool();

    spawnParticleBurst(pool, 0, 0, { ...TEST_BURST, count: 150 });
    expect(pool.activeCount).toBe(TUNING.juice.maxParticles);

    spawnParticleBurst(pool, 0, 0, { ...TEST_BURST, count: 20 });
    expect(pool.activeCount).toBe(TUNING.juice.maxParticles);
  });
});
