import { TUNING } from '../config/tuningConfig';
import { isBeamHittingPlayer } from './bossBeams';
import { damageBoss } from './boss';
import { circlesOverlap } from './collision';
import { deactivateDrone, hitDrone } from './drones';
import { GAME_STATUS_RUNNING } from './gameStatus';
import { damagePlayer } from './player';
import { deactivateBullet } from './pools';
import type { GameState } from './state';

function findDroneHit(state: GameState, x: number, y: number, radius: number): number {
  'worklet';
  const drones = state.drones;
  const radiusSum = radius + TUNING.drones.radius;
  const maxDistanceSq = radiusSum * radiusSum;
  for (let index = 0; index < drones.capacity; index += 1) {
    if (drones.active[index] !== 1) continue;
    const deltaX = (drones.x[index] ?? 0) - x;
    const deltaY = (drones.y[index] ?? 0) - y;
    if (deltaX * deltaX + deltaY * deltaY <= maxDistanceSq) return index;
  }
  return -1;
}

function resolvePlayerBullets(state: GameState): void {
  'worklet';
  const pool = state.playerBullets;
  for (let index = 0; index < pool.capacity; index += 1) {
    if (pool.active[index] !== 1) continue;
    const x = pool.x[index] ?? 0;
    const y = pool.y[index] ?? 0;
    const droneSlot = findDroneHit(state, x, y, TUNING.player.bulletRadius);
    if (droneSlot >= 0) {
      deactivateBullet(pool, index);
      hitDrone(state.drones, droneSlot, TUNING.player.bulletDamage);
      continue;
    }
    if (!circlesOverlap(state.bossCircle, x, y, TUNING.player.bulletRadius)) continue;
    deactivateBullet(pool, index);
    damageBoss(state, TUNING.player.bulletDamage);
    if (state.status !== GAME_STATUS_RUNNING) return;
  }
}

function resolveEnemyBullets(state: GameState): void {
  'worklet';
  if (state.playerInvulnerableMs > 0) return;
  const pool = state.enemyBullets;
  for (let index = 0; index < pool.capacity; index += 1) {
    if (pool.active[index] !== 1) continue;
    const x = pool.x[index] ?? 0;
    const y = pool.y[index] ?? 0;
    if (!circlesOverlap(state.playerCircle, x, y, TUNING.patterns.enemyBulletRadius)) continue;
    deactivateBullet(pool, index);
    damagePlayer(state);
    return;
  }
}

function resolveDrones(state: GameState): void {
  'worklet';
  if (state.playerInvulnerableMs > 0) return;
  const drones = state.drones;
  for (let index = 0; index < drones.capacity; index += 1) {
    if (drones.active[index] !== 1) continue;
    const x = drones.x[index] ?? 0;
    const y = drones.y[index] ?? 0;
    if (!circlesOverlap(state.playerCircle, x, y, TUNING.drones.radius)) continue;
    deactivateDrone(drones, index);
    damagePlayer(state);
    return;
  }
}

function resolveBossBeams(state: GameState): void {
  'worklet';
  if (state.playerInvulnerableMs > 0) return;
  if (!isBeamHittingPlayer(state.beams, state.playerX, TUNING.player.hitRadius)) return;
  damagePlayer(state);
}

export function resolveCombat(state: GameState): void {
  'worklet';
  resolvePlayerBullets(state);
  if (state.status !== GAME_STATUS_RUNNING) return;
  resolveEnemyBullets(state);
  if (state.status !== GAME_STATUS_RUNNING) return;
  resolveDrones(state);
  if (state.status !== GAME_STATUS_RUNNING) return;
  resolveBossBeams(state);
}
