import { BULLET_OFFSCREEN_MARGIN, WORLD_HEIGHT, WORLD_WIDTH } from '../config/gameConfig';
import { deactivateBullet } from './pools';
import type { BulletPool } from './pools';

function isOffscreen(x: number, y: number): boolean {
  'worklet';
  return (
    x < -BULLET_OFFSCREEN_MARGIN ||
    x > WORLD_WIDTH + BULLET_OFFSCREEN_MARGIN ||
    y < -BULLET_OFFSCREEN_MARGIN ||
    y > WORLD_HEIGHT + BULLET_OFFSCREEN_MARGIN
  );
}

export function updateBulletPool(pool: BulletPool, stepSeconds: number): void {
  'worklet';
  for (let index = 0; index < pool.capacity; index += 1) {
    if (pool.active[index] !== 1) continue;
    const x = (pool.x[index] ?? 0) + (pool.velocityX[index] ?? 0) * stepSeconds;
    const y = (pool.y[index] ?? 0) + (pool.velocityY[index] ?? 0) * stepSeconds;
    pool.x[index] = x;
    pool.y[index] = y;
    if (isOffscreen(x, y)) deactivateBullet(pool, index);
  }
}
