export const MAX_BULLETS = 300;
export const DEBUG_BULLETS = 200;

export interface BulletPool {
  x: Float32Array;
  y: Float32Array;
  velocityY: Float32Array;
  active: Uint8Array;
  activeCount: number;
  nextSlot: number;
}

export function createBulletPool(): BulletPool {
  const x = new Float32Array(MAX_BULLETS);
  const y = new Float32Array(MAX_BULLETS);
  x.fill(-100);
  y.fill(-100);
  return {
    x,
    y,
    velocityY: new Float32Array(MAX_BULLETS),
    active: new Uint8Array(MAX_BULLETS),
    activeCount: 0,
    nextSlot: 0,
  };
}

// Reuse fixed slots; a full pool replaces the next slot instead of allocating.
export function spawnBullet(pool: BulletPool, x: number, y: number, velocityY: number): void {
  "worklet";
  const slot = pool.nextSlot;
  pool.nextSlot = (slot + 1) % MAX_BULLETS;
  if (pool.active[slot] === 0) pool.activeCount += 1;
  pool.x[slot] = x;
  pool.y[slot] = y;
  pool.velocityY[slot] = velocityY;
  pool.active[slot] = 1;
}

export function spawnDebugBullets(pool: BulletPool): void {
  "worklet";
  for (let index = 0; index < DEBUG_BULLETS; index += 1) {
    const x = 12 + ((index * 47) % 336);
    const y = -20 + ((index * 83) % 660);
    spawnBullet(pool, x, y, 85 + (index % 4) * 12);
  }
}
