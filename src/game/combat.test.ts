import { describe, expect, it } from 'vitest';
import { BOSS_TELEGRAPH_MS } from '../config/bossConfig';
import { WORLD_WIDTH } from '../config/gameConfig';
import { PLAYER_MAX_HP } from '../config/playerConfig';
import { HIVE_MOTHER, PRISM_LANCER } from './bosses';
import { activateBeams, armBeamWarnings } from './bossBeams';
import { updateBoss } from './boss';
import { resolveCombat } from './combat';
import { spawnDrone } from './drones';
import { spawnBullet } from './pools';
import { createGameState } from './state';

describe('combat beams', () => {
  it('damages the player when an active beam covers them', () => {
    const state = createGameState(PRISM_LANCER);
    state.playerX = WORLD_WIDTH / 2;
    updateBoss(state, BOSS_TELEGRAPH_MS);

    resolveCombat(state);

    expect(state.playerHp).toBe(PLAYER_MAX_HP - 1);
    expect(state.playerInvulnerableMs).toBeGreaterThan(0);
  });

  it('ignores beams while the player is invulnerable or between columns', () => {
    const state = createGameState(PRISM_LANCER);
    armBeamWarnings(state.beams, 3);
    activateBeams(state.beams);
    state.playerX = WORLD_WIDTH / 2 - 45;

    resolveCombat(state);
    expect(state.playerHp).toBe(PLAYER_MAX_HP);

    state.playerX = WORLD_WIDTH / 2;
    state.playerInvulnerableMs = 500;
    resolveCombat(state);
    expect(state.playerHp).toBe(PLAYER_MAX_HP);
  });
});

describe('combat drones', () => {
  it('destroys a drone after one or two player bullet hits', () => {
    const state = createGameState(HIVE_MOTHER);
    const droneSlot = spawnDrone(state.drones, 100, 200, 2);

    spawnBullet(state.playerBullets, 100, 200);
    resolveCombat(state);
    expect(state.drones.active[droneSlot]).toBe(1);
    expect(state.drones.hp[droneSlot]).toBe(1);
    expect(state.playerBullets.activeCount).toBe(0);

    spawnBullet(state.playerBullets, 100, 200);
    resolveCombat(state);
    expect(state.drones.active[droneSlot]).toBe(0);
    expect(state.drones.activeCount).toBe(0);
    expect(state.boss.hp).toBe(HIVE_MOTHER.maxHp);
  });

  it('damages the player on drone contact and removes the drone', () => {
    const state = createGameState(HIVE_MOTHER);
    spawnDrone(state.drones, state.playerX, state.playerY, 2);

    resolveCombat(state);

    expect(state.playerHp).toBe(PLAYER_MAX_HP - 1);
    expect(state.drones.activeCount).toBe(0);
    expect(state.playerInvulnerableMs).toBeGreaterThan(0);
  });

  it('lets a shield absorb drone contact damage', () => {
    const state = createGameState(HIVE_MOTHER, {
      upgrades: { rapidFire: 0, twinShot: 0, shield: 1 },
    });
    spawnDrone(state.drones, state.playerX, state.playerY, 2);

    resolveCombat(state);

    expect(state.playerHp).toBe(PLAYER_MAX_HP);
    expect(state.shieldCharges).toBe(0);
    expect(state.drones.activeCount).toBe(0);
  });
});
