import { describe, expect, it } from 'vitest';
import { BOSS_PHASE_FLASH_MS, BOSS_PHASE_PAUSE_MS, BOSS_TELEGRAPH_MS } from '../config/bossConfig';
import { PRISM_LANCER_BEAM_COUNT } from '../config/prismLancerConfig';
import { SCRAPJAW_BURST_COOLDOWN_MS } from '../config/scrapjawConfig';
import { HIVE_MOTHER, PRISM_LANCER, SCRAPJAW } from './bosses';
import type { BossDefinition } from './bosses';
import { damageBoss, getBossPhaseIndex, updateBoss } from './boss';
import { spawnDrone } from './drones';
import { GAME_STATUS_RUNNING, GAME_STATUS_WON } from './gameStatus';
import { spawnBullet } from './pools';
import { createGameState } from './state';

const SILENT_BOSS: BossDefinition = {
  id: 'silent',
  name: 'Silent',
  maxHp: 45,
  telegraphMs: BOSS_TELEGRAPH_MS,
  movement: { amplitudeX: 0, amplitudeY: 0, periodMs: 1000 },
  phases: [{ hpThreshold: 1, attacks: [] }],
};

describe('boss', () => {
  it('resolves hp thresholds into phase indices', () => {
    expect(getBossPhaseIndex(1, SCRAPJAW.phases)).toBe(0);
    expect(getBossPhaseIndex(0.66, SCRAPJAW.phases)).toBe(1);
    expect(getBossPhaseIndex(0.4, SCRAPJAW.phases)).toBe(1);
    expect(getBossPhaseIndex(0.33, SCRAPJAW.phases)).toBe(2);
  });

  it('waits for the telegraph before firing the first attack', () => {
    const state = createGameState(SCRAPJAW);

    updateBoss(state, BOSS_TELEGRAPH_MS - 1);
    expect(state.enemyBullets.activeCount).toBe(0);
    expect(state.boss.telegraphing).toBe(1);

    updateBoss(state, 1);
    expect(state.enemyBullets.activeCount).toBe(3);
    expect(state.boss.telegraphing).toBe(0);
    expect(state.boss.cooldownMs).toBe(SCRAPJAW_BURST_COOLDOWN_MS);
  });

  it('starts the next telegraph when the attack cooldown elapses', () => {
    const state = createGameState(SCRAPJAW);
    updateBoss(state, BOSS_TELEGRAPH_MS);

    updateBoss(state, SCRAPJAW_BURST_COOLDOWN_MS - 1);
    expect(state.boss.telegraphing).toBe(0);
    updateBoss(state, 1);
    expect(state.boss.telegraphing).toBe(1);
    expect(state.boss.telegraphRemainingMs).toBe(BOSS_TELEGRAPH_MS);
  });

  it('pauses after a phase change, flashes, and clears bullets and beams', () => {
    const state = createGameState(PRISM_LANCER);
    expect(state.beams.count).toBe(PRISM_LANCER_BEAM_COUNT);
    expect(state.beams.warning).toBe(1);
    spawnBullet(state.enemyBullets, 100, 100);
    spawnDrone(state.drones, 80, 200, 2);

    // 135 -> 89 hp is 65.9%, just under the 66% phase threshold.
    damageBoss(state, 46);

    expect(state.boss.phaseIndex).toBe(1);
    expect(state.enemyBullets.activeCount).toBe(0);
    expect(state.drones.activeCount).toBe(0);
    expect(state.beams.count).toBe(0);
    expect(state.beams.warning).toBe(0);
    expect(state.boss.pauseRemainingMs).toBe(BOSS_PHASE_PAUSE_MS);
    expect(state.boss.flashRemainingMs).toBe(BOSS_PHASE_FLASH_MS);
    expect(state.boss.telegraphing).toBe(0);

    updateBoss(state, 100);
    expect(state.boss.pauseRemainingMs).toBe(BOSS_PHASE_PAUSE_MS - 100);
    expect(state.boss.flashRemainingMs).toBe(BOSS_PHASE_FLASH_MS - 100);
    expect(state.boss.telegraphing).toBe(0);
    expect(state.enemyBullets.activeCount).toBe(0);

    updateBoss(state, BOSS_PHASE_PAUSE_MS - 100);
    expect(state.boss.pauseRemainingMs).toBe(0);
    expect(state.boss.flashRemainingMs).toBe(0);
    expect(state.boss.telegraphing).toBe(1);
    expect(state.boss.telegraphRemainingMs).toBe(BOSS_TELEGRAPH_MS);

    updateBoss(state, BOSS_TELEGRAPH_MS);
    expect(state.enemyBullets.activeCount).toBeGreaterThan(0);
  });

  it('wins when boss hp reaches zero and clears beams and drones', () => {
    const state = createGameState(PRISM_LANCER);
    spawnDrone(state.drones, 80, 200, 2);
    damageBoss(state, PRISM_LANCER.maxHp);

    expect(state.boss.hp).toBe(0);
    expect(state.status).toBe(GAME_STATUS_WON);
    expect(state.resultVersion).toBe(1);
    expect(state.beams.count).toBe(0);
    expect(state.drones.activeCount).toBe(0);
  });

  it('spawns Hive Mother drones after the telegraph and respects the pool cap', () => {
    const state = createGameState(HIVE_MOTHER);
    updateBoss(state, BOSS_TELEGRAPH_MS);
    expect(state.drones.activeCount).toBe(3);
    expect(state.drones.hp[0]).toBe(2);

    for (let cycle = 0; cycle < 4; cycle += 1) {
      updateBoss(state, 1100);
      updateBoss(state, BOSS_TELEGRAPH_MS);
    }
    expect(state.drones.activeCount).toBe(12);
  });

  it('ignores damage when the run is already over', () => {
    const state = createGameState(SILENT_BOSS);
    state.status = GAME_STATUS_WON;
    damageBoss(state, 1);

    expect(state.boss.hp).toBe(SILENT_BOSS.maxHp);
    expect(state.status).not.toBe(GAME_STATUS_RUNNING);
  });
});
