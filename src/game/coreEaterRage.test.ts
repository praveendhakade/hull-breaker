import { describe, expect, it } from 'vitest';
import {
  BOSS_PHASE_PAUSE_MS,
  BOSS_PHASE_THREE_THRESHOLD,
  BOSS_TELEGRAPH_MS,
} from '../config/bossConfig';
import {
  CORE_EATER_RAGE_COOLDOWN_MULTIPLIER,
  CORE_EATER_RAGE_DURATION_MS,
  CORE_EATER_RAGE_TELEGRAPH_MULTIPLIER,
} from '../config/coreEaterConfig';
import { BEAM_DURATION_MS } from '../config/patternConfig';
import { CORE_EATER } from './bosses';
import { damageBoss, updateBoss } from './boss';
import { createGameState } from './state';

describe('Core Eater rage attack cycle', () => {
  it('gives the Core Eater a short, faster rage in the third phase', () => {
    const state = createGameState(CORE_EATER);
    const phaseThreeHp = Math.floor(CORE_EATER.maxHp * BOSS_PHASE_THREE_THRESHOLD);
    damageBoss(state, CORE_EATER.maxHp - phaseThreeHp);
    expect(state.boss.phaseIndex).toBe(2);
    expect(state.boss.rageRemainingMs).toBe(CORE_EATER_RAGE_DURATION_MS);

    updateBoss(state, BOSS_PHASE_PAUSE_MS);
    expect(state.boss.telegraphing).toBe(1);
    expect(state.boss.telegraphRemainingMs).toBeCloseTo(
      BOSS_TELEGRAPH_MS * CORE_EATER_RAGE_TELEGRAPH_MULTIPLIER,
    );
    expect(state.beams.warning).toBe(1);

    updateBoss(state, BOSS_TELEGRAPH_MS * CORE_EATER_RAGE_TELEGRAPH_MULTIPLIER);
    expect(state.beams.activeMs[0]).toBe(BEAM_DURATION_MS);
    expect(state.boss.cooldownMs).toBeCloseTo(
      state.bossDefinition.phases[2]?.attacks[0]?.cooldownMs
        ? state.bossDefinition.phases[2].attacks[0].cooldownMs * CORE_EATER_RAGE_COOLDOWN_MULTIPLIER
        : 0,
    );

    state.boss.rageRemainingMs = 0;
    updateBoss(state, state.boss.cooldownMs);
    expect(state.boss.rageRemainingMs).toBe(0);
    expect(state.boss.telegraphRemainingMs).toBe(BOSS_TELEGRAPH_MS);
  });
});
