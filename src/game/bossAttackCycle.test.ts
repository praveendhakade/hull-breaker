import { describe, expect, it } from 'vitest';
import { BOSS_PHASE_PAUSE_MS, BOSS_TELEGRAPH_MS } from '../config/bossConfig';
import { BEAM_DURATION_MS } from '../config/patternConfig';
import { PRISM_LANCER_WALL_COOLDOWN_MS } from '../config/prismLancerConfig';
import { SCRAPJAW_P3_RING_COOLDOWN_MS, SCRAPJAW_RING_COUNT } from '../config/scrapjawConfig';
import { PRISM_LANCER, SCRAPJAW } from './bosses';
import type { BossDefinition } from './bosses';
import { damageBoss, updateBoss } from './boss';
import { createGameState } from './state';

const SPIRAL_BOSS: BossDefinition = {
  id: 'spiral',
  name: 'Spiral',
  maxHp: 100,
  telegraphMs: BOSS_TELEGRAPH_MS,
  movement: { amplitudeX: 0, amplitudeY: 0, periodMs: 1000 },
  phases: [
    {
      hpThreshold: 1,
      attacks: [
        {
          pattern: 'spiral',
          params: { count: 2, speed: 80, angleStep: 10 },
          volleys: 1,
          intervalMs: 0,
          cooldownMs: 100,
        },
      ],
    },
  ],
};

const VOLLEY_BOSS: BossDefinition = {
  id: 'volley',
  name: 'Volley',
  maxHp: 100,
  telegraphMs: BOSS_TELEGRAPH_MS,
  movement: { amplitudeX: 0, amplitudeY: 0, periodMs: 1000 },
  phases: [
    {
      hpThreshold: 1,
      attacks: [
        {
          pattern: 'spiral',
          params: { count: 2, speed: 80, angleStep: 10 },
          volleys: 3,
          intervalMs: 100,
          cooldownMs: 700,
        },
      ],
    },
  ],
};

describe('boss attack cycle', () => {
  it('fires each volley of a multi-volley attack before the cooldown', () => {
    const state = createGameState(VOLLEY_BOSS);
    updateBoss(state, BOSS_TELEGRAPH_MS);
    expect(state.enemyBullets.activeCount).toBe(2);
    expect(state.boss.volleysRemaining).toBe(2);

    updateBoss(state, 99);
    expect(state.enemyBullets.activeCount).toBe(2);
    updateBoss(state, 1);
    expect(state.enemyBullets.activeCount).toBe(4);
    expect(state.boss.volleysRemaining).toBe(1);

    updateBoss(state, 100);
    expect(state.enemyBullets.activeCount).toBe(6);
    expect(state.boss.volleysRemaining).toBe(0);
    expect(state.boss.cooldownMs).toBe(700);

    updateBoss(state, 699);
    expect(state.boss.telegraphing).toBe(0);
    updateBoss(state, 1);
    expect(state.boss.telegraphing).toBe(1);
  });

  it('shows beam warnings, activates beams, and expires them', () => {
    const state = createGameState(PRISM_LANCER);
    expect(state.beams.warning).toBe(1);
    expect(state.beams.activeMs[0]).toBe(0);

    updateBoss(state, BOSS_TELEGRAPH_MS - 1);
    expect(state.beams.warning).toBe(1);
    expect(state.beams.activeMs[0]).toBe(0);

    updateBoss(state, 1);
    expect(state.beams.warning).toBe(0);
    expect(state.beams.activeMs[0]).toBe(BEAM_DURATION_MS);

    updateBoss(state, BEAM_DURATION_MS);
    expect(state.beams.activeMs[0]).toBe(0);
  });

  it('moves the wall gap across successive walls', () => {
    const state = createGameState(PRISM_LANCER);
    damageBoss(state, 46);
    updateBoss(state, BOSS_PHASE_PAUSE_MS);
    updateBoss(state, BOSS_TELEGRAPH_MS);
    expect(state.boss.patternAngle).toBeCloseTo(Math.PI / 6);

    updateBoss(state, PRISM_LANCER_WALL_COOLDOWN_MS);
    expect(state.boss.telegraphing).toBe(1);
    expect(state.boss.patternAngle).toBeCloseTo(Math.PI / 6);

    updateBoss(state, BOSS_TELEGRAPH_MS);
    expect(state.boss.patternAngle).toBeCloseTo(Math.PI / 3);
  });

  it('resets the angle at the start of a new spiral attack', () => {
    const state = createGameState(SPIRAL_BOSS);
    updateBoss(state, BOSS_TELEGRAPH_MS);
    expect(state.boss.patternAngle).toBeCloseTo((10 * Math.PI) / 180);
    updateBoss(state, 100);
    expect(state.boss.telegraphing).toBe(1);
    expect(state.boss.patternAngle).toBe(0);
  });

  it('alternates both attacks in the third phase', () => {
    const state = createGameState(SCRAPJAW);
    damageBoss(state, 85);
    expect(state.boss.phaseIndex).toBe(2);

    updateBoss(state, BOSS_PHASE_PAUSE_MS);
    updateBoss(state, BOSS_TELEGRAPH_MS);
    expect(state.enemyBullets.activeCount).toBe(SCRAPJAW_RING_COUNT);

    updateBoss(state, SCRAPJAW_P3_RING_COOLDOWN_MS);
    expect(state.boss.attackIndex).toBe(1);
    expect(state.boss.telegraphing).toBe(1);

    updateBoss(state, BOSS_TELEGRAPH_MS);
    expect(state.enemyBullets.activeCount).toBe(SCRAPJAW_RING_COUNT + 3);
  });
});
