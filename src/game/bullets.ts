import { TUNING } from '../config/tuningConfig';
import { deactivateBullet } from './pools';
import type { BulletPool } from './pools';

function isOffscreen(x: number, y: number): boolean {
  'worklet';
  return (
    x < -TUNING.world.bulletOffscreenMargin ||
    x > TUNING.world.width + TUNING.world.bulletOffscreenMargin ||
    y < -TUNING.world.bulletOffscreenMargin ||
    y > TUNING.world.height + TUNING.world.bulletOffscreenMargin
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
