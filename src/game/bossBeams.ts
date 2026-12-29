import { WORLD_WIDTH } from '../config/gameConfig';
import { BEAM_DURATION_MS, BEAM_WIDTH, MAX_BEAM_COUNT } from '../config/patternConfig';

export interface BeamRuntime {
  count: number;
  warning: number;
  x: Float32Array;
  activeMs: Float32Array;
}

export function createBeamRuntime(): BeamRuntime {
  return {
    count: 0,
    warning: 0,
    x: new Float32Array(MAX_BEAM_COUNT),
    activeMs: new Float32Array(MAX_BEAM_COUNT),
  };
}

// Evenly spaced vertical columns that are armed during the attack telegraph.
export function armBeamWarnings(beams: BeamRuntime, beamCount: number): void {
  'worklet';
  const count = Math.max(0, Math.min(beamCount, MAX_BEAM_COUNT));
  beams.count = count;
  beams.warning = count > 0 ? 1 : 0;
  for (let index = 0; index < MAX_BEAM_COUNT; index += 1) {
    beams.activeMs[index] = 0;
    beams.x[index] = count > 0 ? (WORLD_WIDTH * (index + 1)) / (count + 1) : 0;
  }
}

export function clearBeamWarnings(beams: BeamRuntime): void {
  'worklet';
  beams.warning = 0;
}

export function activateBeams(beams: BeamRuntime): void {
  'worklet';
  beams.warning = 0;
  for (let index = 0; index < beams.count; index += 1) {
    beams.activeMs[index] = BEAM_DURATION_MS;
  }
}

export function clearBeams(beams: BeamRuntime): void {
  'worklet';
  beams.count = 0;
  beams.warning = 0;
  for (let index = 0; index < MAX_BEAM_COUNT; index += 1) {
    beams.activeMs[index] = 0;
  }
}

export function updateBeams(beams: BeamRuntime, stepMs: number): void {
  'worklet';
  for (let index = 0; index < beams.count; index += 1) {
    const remaining = (beams.activeMs[index] ?? 0) - stepMs;
    beams.activeMs[index] = remaining > 0 ? remaining : 0;
  }
}

export function isBeamHittingPlayer(
  beams: BeamRuntime,
  playerX: number,
  playerRadius: number,
): boolean {
  'worklet';
  const hitHalfWidth = BEAM_WIDTH / 2 + playerRadius;
  for (let index = 0; index < beams.count; index += 1) {
    if ((beams.activeMs[index] ?? 0) <= 0) continue;
    if (Math.abs(playerX - (beams.x[index] ?? 0)) <= hitHalfWidth) return true;
  }
  return false;
}
