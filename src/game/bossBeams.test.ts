import { TUNING } from '../config/tuningConfig';
import { describe, expect, it } from 'vitest';
import {
  activateBeams,
  armBeamWarnings,
  clearBeams,
  createBeamRuntime,
  isBeamHittingPlayer,
  updateBeams,
} from './bossBeams';

describe('boss beams', () => {
  it('arms warning columns at evenly spaced positions', () => {
    const beams = createBeamRuntime();
    armBeamWarnings(beams, 3);

    expect(beams.count).toBe(3);
    expect(beams.warning).toBe(1);
    expect(beams.x[0]).toBeCloseTo(TUNING.world.width / 4);
    expect(beams.x[1]).toBeCloseTo(TUNING.world.width / 2);
    expect(beams.x[2]).toBeCloseTo((TUNING.world.width * 3) / 4);
    expect(beams.activeMs[0]).toBe(0);
  });

  it('clamps the column count to the beam pool size', () => {
    const beams = createBeamRuntime();
    armBeamWarnings(beams, TUNING.patterns.maxBeamCount + 2);
    expect(beams.count).toBe(TUNING.patterns.maxBeamCount);
  });

  it('activates beams, ticks them down, and clears them', () => {
    const beams = createBeamRuntime();
    armBeamWarnings(beams, 3);
    activateBeams(beams);

    expect(beams.warning).toBe(0);
    expect(beams.activeMs[0]).toBe(TUNING.patterns.beamDurationMs);

    updateBeams(beams, TUNING.patterns.beamDurationMs / 2);
    expect(beams.activeMs[0]).toBeCloseTo(TUNING.patterns.beamDurationMs / 2);

    updateBeams(beams, TUNING.patterns.beamDurationMs);
    expect(beams.activeMs[0]).toBe(0);

    clearBeams(beams);
    expect(beams.count).toBe(0);
    expect(beams.warning).toBe(0);
  });

  it('only hits the player while a beam column is active', () => {
    const beams = createBeamRuntime();
    const centerX = TUNING.world.width / 2;
    const hitRadius = 4;
    const edgeX = centerX + TUNING.patterns.beamWidth / 2 + hitRadius;
    armBeamWarnings(beams, 3);

    expect(isBeamHittingPlayer(beams, centerX, hitRadius)).toBe(false);
    activateBeams(beams);
    expect(isBeamHittingPlayer(beams, centerX, hitRadius)).toBe(true);
    expect(isBeamHittingPlayer(beams, edgeX, hitRadius)).toBe(true);
    expect(isBeamHittingPlayer(beams, edgeX + 0.1, hitRadius)).toBe(false);
    expect(isBeamHittingPlayer(beams, TUNING.world.width / 2 - 45, hitRadius)).toBe(false);

    updateBeams(beams, TUNING.patterns.beamDurationMs);
    expect(isBeamHittingPlayer(beams, centerX, hitRadius)).toBe(false);
  });
});
