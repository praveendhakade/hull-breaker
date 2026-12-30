import { setFlagsFromString } from 'node:v8';
import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';
import { TUNING } from '../config/tuningConfig';
import { BOSS_ROSTER, DEFAULT_BOSS } from './bosses';
import type { BossDefinition } from './bosses';
import { spawnDrone } from './drones';
import { GAME_STATUS_RUNNING, GAME_STATUS_WON } from './gameStatus';
import { advanceFixedStep } from './loop';
import { spawnParticleBurst } from './particles';
import { MAX_BULLETS, MAX_ENEMY_BULLETS, MAX_PLAYER_BULLETS, spawnBullet } from './pools';
import { createGameState } from './state';
import {
  applyUpgrade,
  createEmptyUpgrades,
  getUpgradeChoices,
  type PlayerUpgrades,
} from './upgrades';

const RUN_COUNT = 10;
const MAX_FRAMES_PER_FIGHT = 60 * 180;
const INVULNERABLE_MS = 1_000_000_000;
const MAX_HEAP_GROWTH_BYTES = 4 * 1024 * 1024;

interface StressStats {
  runsCompleted: number;
  framesSimulated: number;
  maxBullets: number;
  maxParticles: number;
  maxDrones: number;
}

setFlagsFromString('--expose_gc');
const collectGarbage = runInNewContext('gc') as () => void;

function createStats(): StressStats {
  return {
    runsCompleted: 0,
    framesSimulated: 0,
    maxBullets: 0,
    maxParticles: 0,
    maxDrones: 0,
  };
}

function sequenceRng(): () => number {
  let value = 0;
  return () => {
    value = (value + 37) % 100;
    return value / 100;
  };
}

function recordFramePeaks(state: ReturnType<typeof createGameState>, stats: StressStats): void {
  const bullets = state.playerBullets.activeCount + state.enemyBullets.activeCount;
  stats.maxBullets = Math.max(stats.maxBullets, bullets);
  stats.maxParticles = Math.max(stats.maxParticles, state.particles.activeCount);
  stats.maxDrones = Math.max(stats.maxDrones, state.drones.activeCount);
}

function simulateFight(
  boss: BossDefinition,
  upgrades: PlayerUpgrades,
  elapsedRunTimeMs: number,
  stats: StressStats,
): ReturnType<typeof createGameState> {
  const state = createGameState(boss, {
    playerHp: TUNING.player.maxHp,
    upgrades,
    elapsedRunTimeMs,
  });
  // Keep runs focused on sustained firing, patterns and pool pressure rather than dodging.
  state.playerInvulnerableMs = INVULNERABLE_MS;
  for (let frame = 0; frame < MAX_FRAMES_PER_FIGHT; frame += 1) {
    if (state.status !== GAME_STATUS_RUNNING) break;
    state.frameDeltaMs = TUNING.frame.fixedStepMs;
    state.observedFrameDeltaMs = TUNING.frame.fixedStepMs;
    advanceFixedStep(state);
    stats.framesSimulated += 1;
    recordFramePeaks(state, stats);
  }
  return state;
}

function simulateRun(stats: StressStats): void {
  let upgrades = createEmptyUpgrades();
  let elapsedRunTimeMs = 0;
  const rng = sequenceRng();

  for (let index = 0; index < BOSS_ROSTER.length; index += 1) {
    const boss = BOSS_ROSTER[index];
    if (!boss) throw new Error('Missing boss in roster');
    const state = simulateFight(boss, upgrades, elapsedRunTimeMs, stats);
    if (state.status !== GAME_STATUS_WON) throw new Error(`Run stalled on boss ${boss.id}`);
    expect(state.playerBullets.capacity + state.enemyBullets.capacity).toBe(MAX_BULLETS);
    expect(state.particles.capacity).toBe(TUNING.juice.maxParticles);
    elapsedRunTimeMs = state.runTimeMs;

    if (index === BOSS_ROSTER.length - 1) break;
    const offer = getUpgradeChoices(upgrades, rng);
    const pick = offer[0];
    if (!pick) throw new Error('Missing upgrade choice');
    upgrades = applyUpgrade(upgrades, state.playerHp, pick).upgrades;
  }

  stats.runsCompleted += 1;
}

describe('run stress limits', () => {
  it('completes 10 consecutive runs while keeping bullet, particle and drone caps', () => {
    const stats = createStats();
    for (let run = 0; run < RUN_COUNT; run += 1) simulateRun(stats);

    expect(stats.runsCompleted).toBe(RUN_COUNT);
    expect(stats.framesSimulated).toBeGreaterThan(0);
    expect(stats.maxBullets).toBeLessThanOrEqual(MAX_BULLETS);
    expect(stats.maxParticles).toBeLessThanOrEqual(TUNING.juice.maxParticles);
    expect(stats.maxDrones).toBeLessThanOrEqual(TUNING.drones.max);
    expect(stats.maxBullets).toBeGreaterThan(0);
    expect(stats.maxParticles).toBeGreaterThan(0);
  }, 30_000);

  it('caps bullets at 300, particles at 100 and drones at 12 under overload', () => {
    const state = createGameState(DEFAULT_BOSS);
    for (let index = 0; index < MAX_PLAYER_BULLETS + 50; index += 1) {
      spawnBullet(state.playerBullets, 0, 0);
    }
    for (let index = 0; index < MAX_ENEMY_BULLETS + 50; index += 1) {
      spawnBullet(state.enemyBullets, 0, 0);
    }
    for (let burst = 0; burst < 4; burst += 1) {
      spawnParticleBurst(state.particles, 0, 0, TUNING.juice.deathBurst);
    }
    for (let index = 0; index < TUNING.drones.max + 5; index += 1) {
      spawnDrone(state.drones, 0, 0, 2);
    }

    expect(state.playerBullets.activeCount).toBe(MAX_PLAYER_BULLETS);
    expect(state.enemyBullets.activeCount).toBe(MAX_ENEMY_BULLETS);
    expect(state.playerBullets.activeCount + state.enemyBullets.activeCount).toBe(MAX_BULLETS);
    expect(state.particles.activeCount).toBe(TUNING.juice.maxParticles);
    expect(state.drones.activeCount).toBe(TUNING.drones.max);
  });

  it('does not grow retained heap after a warm-up run across 10 more runs', () => {
    const warmupStats = createStats();
    simulateRun(warmupStats);
    collectGarbage();
    const baselineBytes = process.memoryUsage().heapUsed;

    const stats = createStats();
    for (let run = 0; run < RUN_COUNT; run += 1) simulateRun(stats);
    collectGarbage();
    const finalBytes = process.memoryUsage().heapUsed;

    expect(stats.runsCompleted).toBe(RUN_COUNT);
    expect(finalBytes - baselineBytes).toBeLessThan(MAX_HEAP_GROWTH_BYTES);
  }, 30_000);
});
