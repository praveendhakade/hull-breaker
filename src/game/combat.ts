import { DRONE_RADIUS } from '../config/droneConfig';
import { ENEMY_BULLET_RADIUS } from '../config/patternConfig';
import {
  PLAYER_BULLET_DAMAGE,
  PLAYER_BULLET_RADIUS,
  PLAYER_HIT_RADIUS,
} from '../config/playerConfig';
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
  const radiusSum = radius + DRONE_RADIUS;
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
    const droneSlot = findDroneHit(state, x, y, PLAYER_BULLET_RADIUS);
    if (droneSlot >= 0) {
      deactivateBullet(pool, index);
      hitDrone(state.drones, droneSlot, PLAYER_BULLET_DAMAGE);
      continue;
    }
    if (!circlesOverlap(state.bossCircle, x, y, PLAYER_BULLET_RADIUS)) continue;
    deactivateBullet(pool, index);
    damageBoss(state, PLAYER_BULLET_DAMAGE);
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
    if (!circlesOverlap(state.playerCircle, x, y, ENEMY_BULLET_RADIUS)) continue;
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
    if (!circlesOverlap(state.playerCircle, x, y, DRONE_RADIUS)) continue;
    deactivateDrone(drones, index);
    damagePlayer(state);
    return;
  }
}

function resolveBossBeams(state: GameState): void {
  'worklet';
  if (state.playerInvulnerableMs > 0) return;
  if (!isBeamHittingPlayer(state.beams, state.playerX, PLAYER_HIT_RADIUS)) return;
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
