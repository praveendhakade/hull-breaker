import { TUNING } from '../config/tuningConfig';
import { armBeamWarnings, createBeamRuntime, type BeamRuntime } from './bossBeams';
import { createBossRuntime, type BossRuntime } from './bossRuntime';
import type { BossDefinition } from './bosses';
import type { Circle } from './collision';
import { createDronePool, type DronePool } from './drones';
import { getFireIntervalMs } from './fireRate';
import { GAME_STATUS_RUNNING, type GameStatus } from './gameStatus';
import { createParticlePool, type ParticlePool } from './particles';
import { createBulletPool, MAX_ENEMY_BULLETS, MAX_PLAYER_BULLETS } from './pools';
import { createEmptyUpgrades, type PlayerUpgrades } from './upgrades';

export interface FightOptions {
  playerHp?: number;
  upgrades?: PlayerUpgrades;
  elapsedRunTimeMs?: number;
}

export interface GameState {
  status: GameStatus;
  resultVersion: number;
  runTimeMs: number;
  playerX: number;
  playerY: number;
  playerHp: number;
  playerInvulnerableMs: number;
  playerHitVersion: number;
  playerShotVersion: number;
  bossHitVersion: number;
  bossDefeatedVersion: number;
  playerFireTimerMs: number;
  playerCircle: Circle;
  upgrades: PlayerUpgrades;
  shieldCharges: number;
  bossDefinition: BossDefinition;
  boss: BossRuntime;
  beams: BeamRuntime;
  bossCircle: Circle;
  playerBullets: ReturnType<typeof createBulletPool>;
  enemyBullets: ReturnType<typeof createBulletPool>;
  drones: DronePool;
  particles: ParticlePool;
  shakeRemainingMs: number;
  shakeDurationMs: number;
  shakeMagnitude: number;
  shakeX: number;
  shakeY: number;
  accumulatorMs: number;
  frameDeltaMs: number;
  observedFrameDeltaMs: number;
  elapsedForFpsMs: number;
  framesForFps: number;
  fps: number;
  statsVersion: number;
}

function createInitialBeams(bossDefinition: BossDefinition): BeamRuntime {
  const beams = createBeamRuntime();
  const firstAttack = bossDefinition.phases[0]?.attacks[0];
  if (firstAttack?.pattern === 'beamVolley') {
    armBeamWarnings(beams, firstAttack.params.count);
  }
  return beams;
}

export function createGameState(
  bossDefinition: BossDefinition,
  options: FightOptions = {},
): GameState {
  const upgrades = options.upgrades ?? createEmptyUpgrades();
  const boss = createBossRuntime(bossDefinition);
  const beams = createInitialBeams(bossDefinition);
  return {
    status: GAME_STATUS_RUNNING,
    resultVersion: 0,
    runTimeMs: options.elapsedRunTimeMs ?? 0,
    playerX: TUNING.player.startX,
    playerY: TUNING.player.startY,
    playerHp: options.playerHp ?? TUNING.player.maxHp,
    playerInvulnerableMs: 0,
    playerHitVersion: 0,
    playerShotVersion: 0,
    bossHitVersion: 0,
    bossDefeatedVersion: 0,
    playerFireTimerMs: getFireIntervalMs(upgrades.rapidFire),
    playerCircle: {
      x: TUNING.player.startX,
      y: TUNING.player.startY,
      radius: TUNING.player.hitRadius,
    },
    upgrades,
    shieldCharges: upgrades.shield,
    bossDefinition,
    boss,
    beams,
    bossCircle: { x: boss.x, y: boss.y, radius: TUNING.boss.radius },
    playerBullets: createBulletPool(MAX_PLAYER_BULLETS),
    enemyBullets: createBulletPool(MAX_ENEMY_BULLETS),
    drones: createDronePool(),
    particles: createParticlePool(),
    shakeRemainingMs: 0,
    shakeDurationMs: 0,
    shakeMagnitude: 0,
    shakeX: 0,
    shakeY: 0,
    accumulatorMs: 0,
    frameDeltaMs: 0,
    observedFrameDeltaMs: 0,
    elapsedForFpsMs: 0,
    framesForFps: 0,
    fps: 0,
    statsVersion: 0,
  };
}
