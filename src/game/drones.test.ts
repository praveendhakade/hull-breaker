import { TUNING } from '../config/tuningConfig';
import { describe, expect, it } from 'vitest';
import {
  clearDrones,
  createDronePool,
  hitDrone,
  setDroneVelocity,
  spawnDrone,
  updateDrones,
} from './drones';

describe('drone pool', () => {
  it('caps active drones at the pool size', () => {
    const pool = createDronePool();
    for (let index = 0; index < TUNING.drones.max; index += 1) {
      expect(spawnDrone(pool, index * 10, 100, 2)).toBeGreaterThanOrEqual(0);
    }
    expect(pool.activeCount).toBe(TUNING.drones.max);

    expect(spawnDrone(pool, 10, 100, 2)).toBe(-1);
    expect(pool.activeCount).toBe(TUNING.drones.max);
  });

  it('takes two hits for a two-hp drone and deactivates it on the killing hit', () => {
    const pool = createDronePool();
    const slot = spawnDrone(pool, 100, 100, 2);

    expect(hitDrone(pool, slot, 1)).toBe(false);
    expect(pool.active[slot]).toBe(1);
    expect(pool.hp[slot]).toBe(1);

    expect(hitDrone(pool, slot, 1)).toBe(true);
    expect(pool.active[slot]).toBe(0);
    expect(pool.activeCount).toBe(0);
    expect(hitDrone(pool, slot, 1)).toBe(false);
  });

  it('moves drones by velocity and removes them past the bottom edge', () => {
    const pool = createDronePool();
    const slot = spawnDrone(pool, 100, 200, 2);
    setDroneVelocity(pool, slot, 0, 60);

    updateDrones(pool, 1);
    expect(pool.y[slot]).toBe(260);
    expect(pool.activeCount).toBe(1);

    updateDrones(pool, (TUNING.world.height + TUNING.drones.offscreenMargin - 260 + 1) / 60);
    expect(pool.active[slot]).toBe(0);
    expect(pool.activeCount).toBe(0);
  });

  it('clears every active drone', () => {
    const pool = createDronePool();
    spawnDrone(pool, 100, 200, 2);
    spawnDrone(pool, 140, 200, 1);

    clearDrones(pool);

    expect(pool.activeCount).toBe(0);
    for (let index = 0; index < TUNING.drones.max; index += 1) {
      expect(pool.active[index]).toBe(0);
    }
  });
});
