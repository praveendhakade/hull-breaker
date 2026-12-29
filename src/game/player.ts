import {
  PLAYER_BULLET_SPAWN_OFFSET,
  PLAYER_BULLET_SPEED,
  PLAYER_FIRE_INTERVAL_MS,
  PLAYER_INVULNERABILITY_MS,
} from '../config/playerConfig';
import { GAME_STATUS_LOST, GAME_STATUS_RUNNING } from './gameStatus';
import { setBulletVelocity, spawnBullet } from './pools';
import type { GameState } from './state';

function spawnPlayerBullet(state: GameState): void {
  'worklet';
  const slot = spawnBullet(
    state.playerBullets,
    state.playerX,
    state.playerY - PLAYER_BULLET_SPAWN_OFFSET,
  );
  setBulletVelocity(state.playerBullets, slot, 0, -PLAYER_BULLET_SPEED);
}

export function updatePlayer(state: GameState, stepMs: number): void {
  'worklet';
  if (state.playerInvulnerableMs > 0) {
    state.playerInvulnerableMs = Math.max(0, state.playerInvulnerableMs - stepMs);
  }
  state.playerFireTimerMs -= stepMs;
  if (state.playerFireTimerMs > 0) return;
  spawnPlayerBullet(state);
  state.playerFireTimerMs += PLAYER_FIRE_INTERVAL_MS;
}

export function damagePlayer(state: GameState): void {
  'worklet';
  if (state.status !== GAME_STATUS_RUNNING || state.playerInvulnerableMs > 0) return;
  state.playerHp = Math.max(0, state.playerHp - 1);
  state.playerInvulnerableMs = PLAYER_INVULNERABILITY_MS;
  state.playerHitVersion += 1;
  if (state.playerHp <= 0) {
    state.status = GAME_STATUS_LOST;
    state.resultVersion += 1;
  }
}
