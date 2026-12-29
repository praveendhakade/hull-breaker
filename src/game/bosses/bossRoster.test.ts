import { describe, expect, it } from 'vitest';
import {
  BOSS_PHASE_ONE_THRESHOLD,
  BOSS_PHASE_THREE_THRESHOLD,
  BOSS_PHASE_TWO_THRESHOLD,
  BOSS_TELEGRAPH_MS,
} from '../../config/bossConfig';
import { MAX_BEAM_COUNT } from '../../config/patternConfig';
import { PRISM_LANCER_BEAM_COUNT, PRISM_LANCER_MAX_HP } from '../../config/prismLancerConfig';
import { COIL_WARDEN_MAX_HP } from '../../config/coilWardenConfig';
import { SCRAPJAW_MAX_HP } from '../../config/scrapjawConfig';
import {
  BOSS_ROSTER,
  COIL_WARDEN,
  DEFAULT_BOSS,
  PRISM_LANCER,
  SCRAPJAW,
  getBossById,
} from './index';

function patternsByPhase(boss: typeof SCRAPJAW): string[][] {
  return boss.phases.map((phase) => phase.attacks.map((attack) => attack.pattern));
}

describe('boss roster', () => {
  it('lists the three M2 bosses in order and looks them up by id', () => {
    expect(BOSS_ROSTER).toEqual([SCRAPJAW, COIL_WARDEN, PRISM_LANCER]);
    expect(DEFAULT_BOSS).toBe(SCRAPJAW);
    expect(getBossById('coil-warden')).toBe(COIL_WARDEN);
    expect(getBossById('missing')).toBeUndefined();
    expect(new Set(BOSS_ROSTER.map((boss) => boss.id)).size).toBe(3);
  });

  it('gives every boss three hp-driven phases with attack patterns', () => {
    const thresholds = [
      BOSS_PHASE_ONE_THRESHOLD,
      BOSS_PHASE_TWO_THRESHOLD,
      BOSS_PHASE_THREE_THRESHOLD,
    ];
    for (const boss of BOSS_ROSTER) {
      expect(boss.maxHp).toBeGreaterThan(0);
      expect(boss.telegraphMs).toBe(BOSS_TELEGRAPH_MS);
      expect(boss.movement.periodMs).toBeGreaterThan(0);
      expect(boss.phases.map((phase) => phase.hpThreshold)).toEqual(thresholds);
      for (const phase of boss.phases) {
        expect(phase.attacks.length).toBeGreaterThan(0);
      }
    }
    expect([SCRAPJAW_MAX_HP, COIL_WARDEN_MAX_HP, PRISM_LANCER_MAX_HP]).toEqual([120, 150, 135]);
  });

  it('declares the Scrapjaw phase attacks', () => {
    expect(patternsByPhase(SCRAPJAW)).toEqual([['aimedBurst'], ['ring'], ['ring', 'aimedBurst']]);
    expect(SCRAPJAW.phases[0]?.attacks[0]?.params.count).toBe(3);
  });

  it('declares the Coil Warden phase attacks', () => {
    expect(patternsByPhase(COIL_WARDEN)).toEqual([
      ['spiral'],
      ['doubleSpiral'],
      ['spiral', 'sweepStream'],
    ]);
  });

  it('declares the Prism Lancer phase attacks with valid beam counts', () => {
    expect(patternsByPhase(PRISM_LANCER)).toEqual([
      ['beamVolley'],
      ['wallGap'],
      ['beamVolley', 'wallGap'],
    ]);
    expect(PRISM_LANCER_BEAM_COUNT).toBeLessThanOrEqual(MAX_BEAM_COUNT);
  });

  it('uses positive timings and single-volley setup where expected', () => {
    const attacks = BOSS_ROSTER.flatMap((boss) => boss.phases.flatMap((phase) => phase.attacks));
    for (const attack of attacks) {
      expect(attack.volleys).toBeGreaterThanOrEqual(1);
      expect(attack.cooldownMs).toBeGreaterThan(0);
      if (attack.volleys > 1) expect(attack.intervalMs).toBeGreaterThan(0);
      expect(attack.params.count).toBeGreaterThan(0);
    }
  });
});
