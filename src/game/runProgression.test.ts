import { describe, expect, it } from 'vitest';
import { PLAYER_MAX_HP } from '../config/playerConfig';
import { BOSS_ROSTER } from './bosses';
import { GAME_STATUS_LOST, GAME_STATUS_WON } from './gameStatus';
import { createRunFlowState, resolveFightEnd, resolveUpgradeChoice } from './runProgression';

describe('run progression', () => {
  it('starts at the requested boss with full hp, no upgrades and zero time', () => {
    const start = createRunFlowState(2);

    expect(start.progress.bossIndex).toBe(2);
    expect(start.progress.playerHp).toBe(PLAYER_MAX_HP);
    expect(start.progress.runTimeMs).toBe(0);
    expect(start.phase).toBe('fight');
    expect(start.offer).toEqual([]);
    expect(createRunFlowState(-5).progress.bossIndex).toBe(0);
    expect(createRunFlowState(99).progress.bossIndex).toBe(BOSS_ROSTER.length - 1);
  });

  it('ends the run on a loss and carries the final hp and fight time', () => {
    const state = resolveFightEnd(createRunFlowState(1), GAME_STATUS_LOST, 0, 4200);

    expect(state.phase).toBe('defeat');
    expect(state.progress.playerHp).toBe(0);
    expect(state.progress.runTimeMs).toBe(4200);
    expect(state.progress.bossIndex).toBe(1);
  });

  it('offers three upgrades after a non-final boss win', () => {
    const state = resolveFightEnd(createRunFlowState(0), GAME_STATUS_WON, 2, 1500);

    expect(state.phase).toBe('upgrade');
    expect(state.progress.playerHp).toBe(2);
    expect(state.progress.runTimeMs).toBe(1500);
    expect(state.offer).toHaveLength(3);
    expect(new Set(state.offer).size).toBe(3);
  });

  it('applies the chosen upgrade and advances to the next boss without changing time', () => {
    const won = resolveFightEnd(createRunFlowState(0), GAME_STATUS_WON, 1, 1500);
    const pick = won.offer[0];
    if (!pick) throw new Error('Missing upgrade choice');
    const next = resolveUpgradeChoice(won, 'heal');

    expect(next.phase).toBe('fight');
    expect(next.offer).toEqual([]);
    expect(next.progress.bossIndex).toBe(1);
    expect(next.progress.playerHp).toBe(2);
    expect(next.progress.runTimeMs).toBe(1500);
    expect(next.progress.upgrades).toEqual(won.progress.upgrades);
    expect(pick).toBeDefined();
  });

  it('completes the run after the fifth boss with no upgrade offer', () => {
    const lastBoss = BOSS_ROSTER.length - 1;
    const state = resolveFightEnd(createRunFlowState(lastBoss), GAME_STATUS_WON, 2, 9000);

    expect(state.phase).toBe('complete');
    expect(state.offer).toEqual([]);
    expect(state.progress.bossIndex).toBe(lastBoss);
    expect(state.progress.runTimeMs).toBe(9000);
  });

  it('walks boss, upgrade, boss through all five bosses', () => {
    let state = createRunFlowState(0);
    let upgradesChosen = 0;

    for (let index = 0; index < BOSS_ROSTER.length; index += 1) {
      expect(state.progress.bossIndex).toBe(index);
      expect(state.phase).toBe('fight');
      state = resolveFightEnd(state, GAME_STATUS_WON, 2, 1000 * (index + 1));
      if (index === BOSS_ROSTER.length - 1) {
        expect(state.phase).toBe('complete');
        break;
      }
      expect(state.phase).toBe('upgrade');
      const pick = state.offer[0];
      if (!pick) throw new Error('Missing upgrade choice');
      state = resolveUpgradeChoice(state, pick);
      upgradesChosen += 1;
    }

    expect(upgradesChosen).toBe(BOSS_ROSTER.length - 1);
    expect(state.phase).toBe('complete');
    expect(state.progress.runTimeMs).toBe(5000);
  });
});
