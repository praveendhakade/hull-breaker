import { describe, expect, it } from 'vitest';
import { BOSS_DEATH_BURST, BOSS_DEATH_SHAKE_MAGNITUDE } from '../config/juiceConfig';
import { DEFAULT_BOSS } from './bosses';
import { damageBoss } from './boss';
import { GAME_STATUS_RUNNING, GAME_STATUS_WON } from './gameStatus';
import { getFireIntervalMs } from './fireRate';
import { updatePlayer } from './player';
import { spawnBullet } from './pools';
import { createGameState } from './state';

describe('combat juice feedback', () => {
  it('increments boss hit feedback and starts a small shake on non-lethal damage', () => {
    const state = createGameState(DEFAULT_BOSS);
    damageBoss(state, 1);

    expect(state.status).toBe(GAME_STATUS_RUNNING);
    expect(state.bossHitVersion).toBe(1);
    expect(state.bossDefeatedVersion).toBe(0);
    expect(state.shakeRemainingMs).toBeGreaterThan(0);
    expect(state.particles.activeCount).toBe(0);
  });

  it('spawns a particle burst, big shake and clears enemy bullets on boss death', () => {
    const state = createGameState(DEFAULT_BOSS);
    spawnBullet(state.enemyBullets, 100, 100);

    damageBoss(state, DEFAULT_BOSS.maxHp);

    expect(state.status).toBe(GAME_STATUS_WON);
    expect(state.bossDefeatedVersion).toBe(1);
    expect(state.bossHitVersion).toBe(0);
    expect(state.particles.activeCount).toBe(BOSS_DEATH_BURST.count);
    expect(state.shakeMagnitude).toBe(BOSS_DEATH_SHAKE_MAGNITUDE);
    expect(state.enemyBullets.activeCount).toBe(0);
  });

  it('ignores non-positive damage', () => {
    const state = createGameState(DEFAULT_BOSS);
    damageBoss(state, 0);

    expect(state.boss.hp).toBe(DEFAULT_BOSS.maxHp);
    expect(state.bossHitVersion).toBe(0);
  });

  it('increments the player shot counter once per fired volley', () => {
    const state = createGameState(DEFAULT_BOSS);
    updatePlayer(state, getFireIntervalMs(0) + 1);

    expect(state.playerShotVersion).toBe(1);
  });
});
