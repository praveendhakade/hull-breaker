import { TUNING } from '../config/tuningConfig';

const TAU = Math.PI * 2;

export interface ParticleBurst {
  readonly count: number;
  readonly speed: number;
  readonly lifeMs: number;
  readonly sizeMin: number;
  readonly sizeMax: number;
}

export interface ParticlePool {
  capacity: number;
  x: Float32Array;
  y: Float32Array;
  velocityX: Float32Array;
  velocityY: Float32Array;
  lifeMs: Float32Array;
  maxLifeMs: Float32Array;
  size: Float32Array;
  active: Uint8Array;
  activeCount: number;
  nextSlot: number;
}

export function createParticlePool(): ParticlePool {
  return {
    capacity: TUNING.juice.maxParticles,
    x: new Float32Array(TUNING.juice.maxParticles),
    y: new Float32Array(TUNING.juice.maxParticles),
    velocityX: new Float32Array(TUNING.juice.maxParticles),
    velocityY: new Float32Array(TUNING.juice.maxParticles),
    lifeMs: new Float32Array(TUNING.juice.maxParticles),
    maxLifeMs: new Float32Array(TUNING.juice.maxParticles),
    size: new Float32Array(TUNING.juice.maxParticles),
    active: new Uint8Array(TUNING.juice.maxParticles),
    activeCount: 0,
    nextSlot: 0,
  };
}

// Fixed ring of slots; bursts overwrite the oldest slot once all 100 are occupied.
export function spawnParticleBurst(
  pool: ParticlePool,
  x: number,
  y: number,
  burst: ParticleBurst,
): void {
  'worklet';
  const count = Math.min(burst.count, pool.capacity);
  for (let index = 0; index < count; index += 1) {
    const slot = pool.nextSlot;
    pool.nextSlot = (slot + 1) % pool.capacity;
    if (pool.active[slot] === 0) pool.activeCount += 1;
    const fraction = count > 1 ? index / count : 0;
    const angle = fraction * TAU;
    const speedScale = index % 3 === 0 ? 1 : 0.68;
    const lifeScale = 0.75 + (index % 4) * 0.1;
    const sizeFraction = (index % 5) / 4;
    pool.x[slot] = x;
    pool.y[slot] = y;
    pool.velocityX[slot] = Math.cos(angle) * burst.speed * speedScale;
    pool.velocityY[slot] = Math.sin(angle) * burst.speed * speedScale;
    pool.lifeMs[slot] = burst.lifeMs * lifeScale;
    pool.maxLifeMs[slot] = burst.lifeMs * lifeScale;
    pool.size[slot] = burst.sizeMin + (burst.sizeMax - burst.sizeMin) * sizeFraction;
    pool.active[slot] = 1;
  }
}

export function updateParticles(pool: ParticlePool, stepMs: number): void {
  'worklet';
  const stepSeconds = stepMs / 1000;
  for (let index = 0; index < pool.capacity; index += 1) {
    if (pool.active[index] !== 1) continue;
    const remaining = (pool.lifeMs[index] ?? 0) - stepMs;
    if (remaining <= 0) {
      pool.active[index] = 0;
      pool.lifeMs[index] = 0;
      pool.activeCount -= 1;
      continue;
    }
    pool.lifeMs[index] = remaining;
    pool.x[index] = (pool.x[index] ?? 0) + (pool.velocityX[index] ?? 0) * stepSeconds;
    pool.y[index] = (pool.y[index] ?? 0) + (pool.velocityY[index] ?? 0) * stepSeconds;
  }
}
