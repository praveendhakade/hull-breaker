import { describe, expect, it } from 'vitest';
import { FIXED_STEP_MS } from '../config/gameConfig';
import {
  PLAYER_BULLET_SPEED,
  PLAYER_INVULNERABILITY_MS,
  PLAYER_MAX_HP,
} from '../config/playerConfig';
import { TWIN_SHOT_SPACING } from '../config/upgradeConfig';
import { DEFAULT_BOSS } from './bosses';
import { getFireIntervalMs } from './fireRate';
import { GAME_STATUS_LOST } from './gameStatus';
import { damagePlayer, updatePlayer } from './player';
import { createGameState } from './state';

const RAPID_ONLY = { rapidFire: 1, twinShot: 0, shield: 0 };
const TWIN_ONLY = { rapidFire: 0, twinShot: 1, shield: 0 };
const SHIELD_ONLY = { rapidFire: 0, twinShot: 0, shield: 1 };

describe('player', () => {
  it('auto-fires at six shots per second from the player pool', () => {
    const state = createGameState(DEFAULT_BOSS);
    for (let index = 0; index < 60; index += 1) updatePlayer(state, FIXED_STEP_MS);

    expect(state.playerBullets.activeCount).toBe(6);
    expect(state.playerBullets.velocityY[0]).toBe(-PLAYER_BULLET_SPEED);
  });

  it('increases fire rate by 25% per Rapid Fire level', () => {
    const state = createGameState(DEFAULT_BOSS, { upgrades: RAPID_ONLY });
    for (let index = 0; index < 60; index += 1) updatePlayer(state, FIXED_STEP_MS);

    expect(getFireIntervalMs(1)).toBeLessThan(getFireIntervalMs(0));
    expect(getFireIntervalMs(2)).toBeLessThan(getFireIntervalMs(1));
    expect(state.playerBullets.activeCount).toBeGreaterThan(6);
  });

  it('adds two side bullets per Twin Shot level', () => {
    const state = createGameState(DEFAULT_BOSS, { upgrades: TWIN_ONLY });
    updatePlayer(state, getFireIntervalMs(0));

    expect(state.playerBullets.activeCount).toBe(3);
    expect(state.playerBullets.x[0]).toBe(state.playerX);
    expect(state.playerBullets.x[1]).toBeCloseTo(state.playerX - TWIN_SHOT_SPACING);
    expect(state.playerBullets.x[2]).toBeCloseTo(state.playerX + TWIN_SHOT_SPACING);
    for (let index = 0; index < 3; index += 1) {
      expect(state.playerBullets.velocityY[index]).toBe(-PLAYER_BULLET_SPEED);
    }
  });

  it('absorbs one hit with a shield charge before losing hp', () => {
    const state = createGameState(DEFAULT_BOSS, { upgrades: SHIELD_ONLY });
    damagePlayer(state);

    expect(state.playerHp).toBe(PLAYER_MAX_HP);
    expect(state.shieldCharges).toBe(0);
    expect(state.playerInvulnerableMs).toBe(PLAYER_INVULNERABILITY_MS);
    expect(state.playerHitVersion).toBe(1);

    state.playerInvulnerableMs = 0;
    damagePlayer(state);
    expect(state.playerHp).toBe(PLAYER_MAX_HP - 1);
  });

  it('grants invulnerability after a hit and ignores damage while blinking', () => {
    const state = createGameState(DEFAULT_BOSS);
    damagePlayer(state);

    expect(state.playerHp).toBe(PLAYER_MAX_HP - 1);
    expect(state.playerInvulnerableMs).toBe(PLAYER_INVULNERABILITY_MS);
    expect(state.playerHitVersion).toBe(1);

    damagePlayer(state);
    expect(state.playerHp).toBe(PLAYER_MAX_HP - 1);

    updatePlayer(state, PLAYER_INVULNERABILITY_MS);
    expect(state.playerInvulnerableMs).toBe(0);
    damagePlayer(state);
    expect(state.playerHp).toBe(PLAYER_MAX_HP - 2);
  });

  it('ends the run when hp reaches zero', () => {
    const state = createGameState(DEFAULT_BOSS);
    for (let index = 0; index < PLAYER_MAX_HP; index += 1) {
      state.playerInvulnerableMs = 0;
      damagePlayer(state);
    }

    expect(state.playerHp).toBe(0);
    expect(state.status).toBe(GAME_STATUS_LOST);
    expect(state.resultVersion).toBe(1);
    expect(state.playerHitVersion).toBe(PLAYER_MAX_HP);
  });

  it('does not take damage after the run has ended', () => {
    const state = createGameState(DEFAULT_BOSS);
    state.status = GAME_STATUS_LOST;
    damagePlayer(state);

    expect(state.playerHp).toBe(PLAYER_MAX_HP);
    expect(state.resultVersion).toBe(0);
  });
});
