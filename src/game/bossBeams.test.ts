import { describe, expect, it } from 'vitest';
import { WORLD_WIDTH } from '../config/gameConfig';
import { BEAM_DURATION_MS, BEAM_WIDTH, MAX_BEAM_COUNT } from '../config/patternConfig';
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
    expect(beams.x[0]).toBeCloseTo(WORLD_WIDTH / 4);
    expect(beams.x[1]).toBeCloseTo(WORLD_WIDTH / 2);
    expect(beams.x[2]).toBeCloseTo((WORLD_WIDTH * 3) / 4);
    expect(beams.activeMs[0]).toBe(0);
  });

  it('clamps the column count to the beam pool size', () => {
    const beams = createBeamRuntime();
    armBeamWarnings(beams, MAX_BEAM_COUNT + 2);
    expect(beams.count).toBe(MAX_BEAM_COUNT);
  });

  it('activates beams, ticks them down, and clears them', () => {
    const beams = createBeamRuntime();
    armBeamWarnings(beams, 3);
    activateBeams(beams);

    expect(beams.warning).toBe(0);
    expect(beams.activeMs[0]).toBe(BEAM_DURATION_MS);

    updateBeams(beams, BEAM_DURATION_MS / 2);
    expect(beams.activeMs[0]).toBeCloseTo(BEAM_DURATION_MS / 2);

    updateBeams(beams, BEAM_DURATION_MS);
    expect(beams.activeMs[0]).toBe(0);

    clearBeams(beams);
    expect(beams.count).toBe(0);
    expect(beams.warning).toBe(0);
  });

  it('only hits the player while a beam column is active', () => {
    const beams = createBeamRuntime();
    const centerX = WORLD_WIDTH / 2;
    const hitRadius = 4;
    const edgeX = centerX + BEAM_WIDTH / 2 + hitRadius;
    armBeamWarnings(beams, 3);

    expect(isBeamHittingPlayer(beams, centerX, hitRadius)).toBe(false);
    activateBeams(beams);
    expect(isBeamHittingPlayer(beams, centerX, hitRadius)).toBe(true);
    expect(isBeamHittingPlayer(beams, edgeX, hitRadius)).toBe(true);
    expect(isBeamHittingPlayer(beams, edgeX + 0.1, hitRadius)).toBe(false);
    expect(isBeamHittingPlayer(beams, WORLD_WIDTH / 2 - 45, hitRadius)).toBe(false);

    updateBeams(beams, BEAM_DURATION_MS);
    expect(isBeamHittingPlayer(beams, centerX, hitRadius)).toBe(false);
  });
});
