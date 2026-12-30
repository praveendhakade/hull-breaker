import { TUNING } from '../config/tuningConfig';
import { describe, expect, it } from 'vitest';
import { CORE_EATER } from './bosses';
import { damageBoss, updateBoss } from './boss';
import { createGameState } from './state';

describe('Core Eater rage attack cycle', () => {
  it('gives the Core Eater a short, faster rage in the third phase', () => {
    const state = createGameState(CORE_EATER);
    const phaseThreeHp = Math.floor(CORE_EATER.maxHp * TUNING.boss.phaseThreeThreshold);
    damageBoss(state, CORE_EATER.maxHp - phaseThreeHp);
    expect(state.boss.phaseIndex).toBe(2);
    expect(state.boss.rageRemainingMs).toBe(TUNING.bosses.coreEater.rage.durationMs);

    updateBoss(state, TUNING.boss.phasePauseMs);
    expect(state.boss.telegraphing).toBe(1);
    expect(state.boss.telegraphRemainingMs).toBeCloseTo(
      TUNING.boss.telegraphMs * TUNING.bosses.coreEater.rage.telegraphMultiplier,
    );
    expect(state.beams.warning).toBe(1);

    updateBoss(state, TUNING.boss.telegraphMs * TUNING.bosses.coreEater.rage.telegraphMultiplier);
    expect(state.beams.activeMs[0]).toBe(TUNING.patterns.beamDurationMs);
    expect(state.boss.cooldownMs).toBeCloseTo(
      state.bossDefinition.phases[2]?.attacks[0]?.cooldownMs
        ? state.bossDefinition.phases[2].attacks[0].cooldownMs *
            TUNING.bosses.coreEater.rage.cooldownMultiplier
        : 0,
    );

    state.boss.rageRemainingMs = 0;
    updateBoss(state, state.boss.cooldownMs);
    expect(state.boss.rageRemainingMs).toBe(0);
    expect(state.boss.telegraphRemainingMs).toBe(TUNING.boss.telegraphMs);
  });
});
