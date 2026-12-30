export const MAX_BULLETS = 300;
export const MAX_PLAYER_BULLETS = 100;
export const MAX_ENEMY_BULLETS = MAX_BULLETS - MAX_PLAYER_BULLETS;
export const INACTIVE_POSITION = -100;

export interface BulletPool {
  capacity: number;
  x: Float32Array;
  y: Float32Array;
  velocityX: Float32Array;
  velocityY: Float32Array;
  active: Uint8Array;
  activeCount: number;
  nextSlot: number;
}

export function createBulletPool(capacity: number): BulletPool {
  const x = new Float32Array(capacity);
  const y = new Float32Array(capacity);
  x.fill(INACTIVE_POSITION);
  y.fill(INACTIVE_POSITION);
  return {
    capacity,
    x,
    y,
    velocityX: new Float32Array(capacity),
    velocityY: new Float32Array(capacity),
    active: new Uint8Array(capacity),
    activeCount: 0,
    nextSlot: 0,
  };
}

// Reuse fixed slots; a full pool replaces the next slot instead of allocating.
export function spawnBullet(pool: BulletPool, x: number, y: number): number {
  'worklet';
  const slot = pool.nextSlot;
  pool.nextSlot = (slot + 1) % pool.capacity;
  if (pool.active[slot] === 0) pool.activeCount += 1;
  pool.x[slot] = x;
  pool.y[slot] = y;
  pool.velocityX[slot] = 0;
  pool.velocityY[slot] = 0;
  pool.active[slot] = 1;
  return slot;
}

export function setBulletVelocity(
  pool: BulletPool,
  slot: number,
  velocityX: number,
  velocityY: number,
): void {
  'worklet';
  pool.velocityX[slot] = velocityX;
  pool.velocityY[slot] = velocityY;
}

export function deactivateBullet(pool: BulletPool, slot: number): void {
  'worklet';
  if (pool.active[slot] === 0) return;
  pool.active[slot] = 0;
  pool.activeCount -= 1;
  pool.x[slot] = INACTIVE_POSITION;
  pool.y[slot] = INACTIVE_POSITION;
  pool.velocityX[slot] = 0;
  pool.velocityY[slot] = 0;
}

export function clearActiveBullets(pool: BulletPool): void {
  'worklet';
  for (let index = 0; index < pool.capacity; index += 1) {
    if (pool.active[index] === 1) deactivateBullet(pool, index);
  }
}
