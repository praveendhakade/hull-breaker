import { describe, expect, it } from 'vitest';
import { FIXED_STEP_MS } from '../config/gameConfig';
import { PLAYER_MAX_HP } from '../config/playerConfig';
import { BOSS_ROSTER } from './bosses';
import type { BossDefinition } from './bosses';
import { GAME_STATUS_RUNNING, GAME_STATUS_WON } from './gameStatus';
import { advanceFixedStep } from './loop';
import { createGameState } from './state';
import {
  applyUpgrade,
  createEmptyUpgrades,
  getUpgradeChoices,
  type PlayerUpgrades,
  type UpgradeId,
} from './upgrades';

const MAX_FRAMES_PER_FIGHT = 60 * 180;
const INVULNERABLE_MS = 1_000_000_000;

function sequenceRng(): () => number {
  let value = 0;
  return () => {
    value = (value + 37) % 100;
    return value / 100;
  };
}

function simulateFight(
  boss: BossDefinition,
  upgrades: PlayerUpgrades,
  elapsedRunTimeMs: number,
): ReturnType<typeof createGameState> {
  const state = createGameState(boss, {
    playerHp: PLAYER_MAX_HP,
    upgrades,
    elapsedRunTimeMs,
  });
  // Keep the smoke test focused on boss completion rather than dodging.
  state.playerInvulnerableMs = INVULNERABLE_MS;
  for (let frame = 0; frame < MAX_FRAMES_PER_FIGHT; frame += 1) {
    if (state.status !== GAME_STATUS_RUNNING) break;
    state.frameDeltaMs = FIXED_STEP_MS;
    state.observedFrameDeltaMs = FIXED_STEP_MS;
    advanceFixedStep(state);
  }
  return state;
}

describe('full run flow', () => {
  it('clears all five bosses and applies one upgrade after each of the first four', () => {
    let upgrades = createEmptyUpgrades();
    let elapsedRunTimeMs = 0;
    const picks: UpgradeId[] = [];
    const rng = sequenceRng();

    for (let index = 0; index < BOSS_ROSTER.length; index += 1) {
      const boss = BOSS_ROSTER[index];
      if (!boss) throw new Error('Missing boss in roster');
      const state = simulateFight(boss, upgrades, elapsedRunTimeMs);

      expect(state.status).toBe(GAME_STATUS_WON);
      expect(state.runTimeMs).toBeGreaterThan(elapsedRunTimeMs);
      elapsedRunTimeMs = state.runTimeMs;

      if (index === BOSS_ROSTER.length - 1) break;
      const offer = getUpgradeChoices(upgrades, rng);
      expect(offer).toHaveLength(3);
      expect(new Set(offer).size).toBe(3);
      const pick = offer[0];
      if (!pick) throw new Error('Missing upgrade choice');
      picks.push(pick);
      const result = applyUpgrade(upgrades, state.playerHp, pick);
      upgrades = result.upgrades;
    }

    expect(picks).toHaveLength(BOSS_ROSTER.length - 1);
    expect(elapsedRunTimeMs).toBeGreaterThan(0);
  });
});
