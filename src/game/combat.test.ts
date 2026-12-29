import { describe, expect, it } from 'vitest';
import { BOSS_TELEGRAPH_MS } from '../config/bossConfig';
import { WORLD_WIDTH } from '../config/gameConfig';
import { PLAYER_MAX_HP } from '../config/playerConfig';
import { PRISM_LANCER } from './bosses';
import { activateBeams, armBeamWarnings } from './bossBeams';
import { updateBoss } from './boss';
import { resolveCombat } from './combat';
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
