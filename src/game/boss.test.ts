import { describe, expect, it } from 'vitest';
import { TEST_BOSS_INTERVAL_MS, TEST_BOSS_TELEGRAPH_MS } from '../config/bossConfig';
import { TEST_BOSS } from './bosses';
import type { BossDefinition } from './bosses';
import { damageBoss, getBossPhaseIndex, updateBoss } from './boss';
import { GAME_STATUS_RUNNING, GAME_STATUS_WON } from './gameStatus';
import { spawnBullet } from './pools';
import { createGameState } from './state';

const SILENT_BOSS: BossDefinition = {
  id: 'silent',
  name: 'Silent',
  maxHp: 45,
  telegraphMs: 500,
  phases: [{ hpThreshold: 1, attacks: [] }],
};

describe('boss', () => {
  it('resolves hp thresholds into phase indices', () => {
    expect(getBossPhaseIndex(1, TEST_BOSS.phases)).toBe(0);
    expect(getBossPhaseIndex(0.66, TEST_BOSS.phases)).toBe(1);
    expect(getBossPhaseIndex(0.4, TEST_BOSS.phases)).toBe(1);
    expect(getBossPhaseIndex(0.33, TEST_BOSS.phases)).toBe(2);
  });

  it('waits for the telegraph before firing the first attack', () => {
    const state = createGameState(TEST_BOSS);

    updateBoss(state, 499);
    expect(state.enemyBullets.activeCount).toBe(0);
    expect(state.boss.telegraphing).toBe(1);

    updateBoss(state, 1);
    expect(state.enemyBullets.activeCount).toBe(3);
    expect(state.boss.telegraphing).toBe(0);
    expect(state.boss.cooldownMs).toBe(1100);
  });

  it('starts the next telegraph when the attack interval elapses', () => {
    const state = createGameState(TEST_BOSS);
    updateBoss(state, 500);
    const cooldownMs = TEST_BOSS_INTERVAL_MS - TEST_BOSS_TELEGRAPH_MS;

    updateBoss(state, cooldownMs - 1);
    expect(state.boss.telegraphing).toBe(0);
    updateBoss(state, 1);
    expect(state.boss.telegraphing).toBe(1);
    expect(state.boss.telegraphRemainingMs).toBe(TEST_BOSS_TELEGRAPH_MS);
  });

  it('clears enemy bullets on a phase change', () => {
    const state = createGameState(TEST_BOSS);
    spawnBullet(state.enemyBullets, 100, 100);
    damageBoss(state, 16);

    expect(state.boss.phaseIndex).toBe(1);
    expect(state.enemyBullets.activeCount).toBe(0);
    expect(state.boss.telegraphing).toBe(1);
  });

  it('wins when boss hp reaches zero', () => {
    const state = createGameState(TEST_BOSS);
    damageBoss(state, TEST_BOSS.maxHp);

    expect(state.boss.hp).toBe(0);
    expect(state.status).toBe(GAME_STATUS_WON);
    expect(state.resultVersion).toBe(1);
  });

  it('ignores damage when the run is already over', () => {
    const state = createGameState(SILENT_BOSS);
    state.status = GAME_STATUS_WON;
    damageBoss(state, 1);

    expect(state.boss.hp).toBe(SILENT_BOSS.maxHp);
    expect(state.status).not.toBe(GAME_STATUS_RUNNING);
  });
});
