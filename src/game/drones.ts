import { TUNING } from '../config/tuningConfig';

export interface DronePool {
  capacity: number;
  x: Float32Array;
  y: Float32Array;
  velocityX: Float32Array;
  velocityY: Float32Array;
  hp: Uint8Array;
  active: Uint8Array;
  activeCount: number;
  nextSlot: number;
}

export function createDronePool(): DronePool {
  return {
    capacity: TUNING.drones.max,
    x: new Float32Array(TUNING.drones.max),
    y: new Float32Array(TUNING.drones.max),
    velocityX: new Float32Array(TUNING.drones.max),
    velocityY: new Float32Array(TUNING.drones.max),
    hp: new Uint8Array(TUNING.drones.max),
    active: new Uint8Array(TUNING.drones.max),
    activeCount: 0,
    nextSlot: 0,
  };
}

// Spawns only while a slot is free; returns -1 when all 12 drone slots are in use.
export function spawnDrone(pool: DronePool, x: number, y: number, hp: number): number {
  'worklet';
  if (pool.activeCount >= pool.capacity) return -1;
  const slot = pool.nextSlot;
  pool.nextSlot = (slot + 1) % pool.capacity;
  pool.x[slot] = x;
  pool.y[slot] = y;
  pool.velocityX[slot] = 0;
  pool.velocityY[slot] = 0;
  pool.hp[slot] = Math.max(1, Math.ceil(hp));
  pool.active[slot] = 1;
  pool.activeCount += 1;
  return slot;
}

export function setDroneVelocity(
  pool: DronePool,
  slot: number,
  velocityX: number,
  velocityY: number,
): void {
  'worklet';
  pool.velocityX[slot] = velocityX;
  pool.velocityY[slot] = velocityY;
}

export function deactivateDrone(pool: DronePool, slot: number): void {
  'worklet';
  if (pool.active[slot] === 0) return;
  pool.active[slot] = 0;
  pool.activeCount -= 1;
  pool.hp[slot] = 0;
}

export function hitDrone(pool: DronePool, slot: number, damage: number): boolean {
  'worklet';
  if (pool.active[slot] !== 1) return false;
  const remaining = (pool.hp[slot] ?? 0) - damage;
  if (remaining > 0) {
    pool.hp[slot] = remaining;
    return false;
  }
  deactivateDrone(pool, slot);
  return true;
}

function isDroneOffscreen(x: number, y: number): boolean {
  'worklet';
  const outsideX =
    x < -TUNING.drones.offscreenMargin || x > TUNING.world.width + TUNING.drones.offscreenMargin;
  const outsideY =
    y < -TUNING.drones.offscreenMargin || y > TUNING.world.height + TUNING.drones.offscreenMargin;
  return outsideX || outsideY;
}

export function updateDrones(pool: DronePool, stepSeconds: number): void {
  'worklet';
  for (let index = 0; index < pool.capacity; index += 1) {
    if (pool.active[index] !== 1) continue;
    const x = (pool.x[index] ?? 0) + (pool.velocityX[index] ?? 0) * stepSeconds;
    const y = (pool.y[index] ?? 0) + (pool.velocityY[index] ?? 0) * stepSeconds;
    pool.x[index] = x;
    pool.y[index] = y;
    if (isDroneOffscreen(x, y)) deactivateDrone(pool, index);
  }
}

export function clearDrones(pool: DronePool): void {
  'worklet';
  for (let index = 0; index < pool.capacity; index += 1) {
    if (pool.active[index] === 1) deactivateDrone(pool, index);
  }
}
