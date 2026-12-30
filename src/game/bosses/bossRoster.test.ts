import { describe, expect, it } from 'vitest';
import {
  BOSS_PHASE_ONE_THRESHOLD,
  BOSS_PHASE_THREE_THRESHOLD,
  BOSS_PHASE_TWO_THRESHOLD,
  BOSS_TELEGRAPH_MS,
} from '../../config/bossConfig';
import {
  CORE_EATER_RAGE_DURATION_MS,
  CORE_EATER_RAGE_PHASE_INDEX,
} from '../../config/coreEaterConfig';
import { HIVE_MOTHER_MAX_HP } from '../../config/hiveMotherConfig';
import { MAX_BEAM_COUNT } from '../../config/patternConfig';
import { PRISM_LANCER_BEAM_COUNT, PRISM_LANCER_MAX_HP } from '../../config/prismLancerConfig';
import { COIL_WARDEN_MAX_HP } from '../../config/coilWardenConfig';
import { SCRAPJAW_MAX_HP } from '../../config/scrapjawConfig';
import {
  BOSS_ROSTER,
  COIL_WARDEN,
  CORE_EATER,
  DEFAULT_BOSS,
  HIVE_MOTHER,
  PRISM_LANCER,
  SCRAPJAW,
  getBossById,
} from './index';

function patternsByPhase(boss: typeof SCRAPJAW): string[][] {
  return boss.phases.map((phase) => phase.attacks.map((attack) => attack.pattern));
}

describe('boss roster', () => {
  it('lists all five bosses in order and looks them up by id', () => {
    expect(BOSS_ROSTER).toEqual([SCRAPJAW, COIL_WARDEN, PRISM_LANCER, HIVE_MOTHER, CORE_EATER]);
    expect(DEFAULT_BOSS).toBe(SCRAPJAW);
    expect(getBossById('coil-warden')).toBe(COIL_WARDEN);
    expect(getBossById('hive-mother')).toBe(HIVE_MOTHER);
    expect(getBossById('core-eater')).toBe(CORE_EATER);
    expect(getBossById('missing')).toBeUndefined();
    expect(new Set(BOSS_ROSTER.map((boss) => boss.id)).size).toBe(5);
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
    expect([
      SCRAPJAW_MAX_HP,
      COIL_WARDEN_MAX_HP,
      PRISM_LANCER_MAX_HP,
      HIVE_MOTHER_MAX_HP,
      CORE_EATER.maxHp,
    ]).toEqual([120, 150, 135, 150, 190]);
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

  it('declares the Hive Mother drone and ring phases', () => {
    expect(patternsByPhase(HIVE_MOTHER)).toEqual([
      ['droneLine'],
      ['droneLine', 'ring'],
      ['droneLine', 'aimedBurst'],
    ]);
    expect(HIVE_MOTHER.phases[0]?.attacks[0]?.params.hp).toBe(2);
    expect(HIVE_MOTHER.phases[2]?.attacks[0]?.params.hp).toBe(1);
  });

  it('declares the Core Eater mixed phases and rage', () => {
    expect(patternsByPhase(CORE_EATER)).toEqual([
      ['ring', 'spiral', 'aimedBurst'],
      ['doubleSpiral', 'sweepStream', 'wallGap', 'droneLine'],
      ['beamVolley', 'aimedBurst', 'droneLine'],
    ]);
    expect(CORE_EATER.rage?.phaseIndex).toBe(CORE_EATER_RAGE_PHASE_INDEX);
    expect(CORE_EATER.rage?.durationMs).toBe(CORE_EATER_RAGE_DURATION_MS);
    expect(CORE_EATER.rage?.telegraphMultiplier).toBeLessThan(1);
    expect(CORE_EATER.rage?.cooldownMultiplier).toBeLessThan(1);
    expect(CORE_EATER.rage?.movementMultiplier).toBeGreaterThan(1);
    for (const boss of [SCRAPJAW, COIL_WARDEN, PRISM_LANCER, HIVE_MOTHER]) {
      expect(boss.rage).toBeUndefined();
    }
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
