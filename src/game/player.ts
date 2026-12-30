import {
  PLAYER_BULLET_SPAWN_OFFSET,
  PLAYER_BULLET_SPEED,
  PLAYER_INVULNERABILITY_MS,
} from '../config/playerConfig';
import { TWIN_SHOT_SPACING } from '../config/upgradeConfig';
import { getFireIntervalMs } from './fireRate';
import { GAME_STATUS_LOST, GAME_STATUS_RUNNING } from './gameStatus';
import { setBulletVelocity, spawnBullet } from './pools';
import type { GameState } from './state';

function spawnPlayerBullet(state: GameState, offsetX: number): void {
  'worklet';
  const slot = spawnBullet(
    state.playerBullets,
    state.playerX + offsetX,
    state.playerY - PLAYER_BULLET_SPAWN_OFFSET,
  );
  setBulletVelocity(state.playerBullets, slot, 0, -PLAYER_BULLET_SPEED);
}

function firePlayerVolley(state: GameState): void {
  'worklet';
  spawnPlayerBullet(state, 0);
  const wings = state.upgrades.twinShot;
  for (let wing = 1; wing <= wings; wing += 1) {
    const offset = wing * TWIN_SHOT_SPACING;
    spawnPlayerBullet(state, -offset);
    spawnPlayerBullet(state, offset);
  }
  state.playerShotVersion += 1;
}

export function updatePlayer(state: GameState, stepMs: number): void {
  'worklet';
  if (state.playerInvulnerableMs > 0) {
    state.playerInvulnerableMs = Math.max(0, state.playerInvulnerableMs - stepMs);
  }
  state.playerFireTimerMs -= stepMs;
  if (state.playerFireTimerMs > 0) return;
  firePlayerVolley(state);
  state.playerFireTimerMs += getFireIntervalMs(state.upgrades.rapidFire);
}

export function damagePlayer(state: GameState): void {
  'worklet';
  if (state.status !== GAME_STATUS_RUNNING || state.playerInvulnerableMs > 0) return;
  state.playerInvulnerableMs = PLAYER_INVULNERABILITY_MS;
  state.playerHitVersion += 1;
  if (state.shieldCharges > 0) {
    state.shieldCharges -= 1;
    return;
  }
  state.playerHp = Math.max(0, state.playerHp - 1);
  if (state.playerHp <= 0) {
    state.status = GAME_STATUS_LOST;
    state.resultVersion += 1;
  }
}
