import { TUNING } from '../config/tuningConfig';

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
    x: new Float32Array(TUNING.patterns.maxBeamCount),
    activeMs: new Float32Array(TUNING.patterns.maxBeamCount),
  };
}

// Evenly spaced vertical columns that are armed during the attack telegraph.
export function armBeamWarnings(beams: BeamRuntime, beamCount: number): void {
  'worklet';
  const count = Math.max(0, Math.min(beamCount, TUNING.patterns.maxBeamCount));
  beams.count = count;
  beams.warning = count > 0 ? 1 : 0;
  for (let index = 0; index < TUNING.patterns.maxBeamCount; index += 1) {
    beams.activeMs[index] = 0;
    beams.x[index] = count > 0 ? (TUNING.world.width * (index + 1)) / (count + 1) : 0;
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
    beams.activeMs[index] = TUNING.patterns.beamDurationMs;
  }
}

export function clearBeams(beams: BeamRuntime): void {
  'worklet';
  beams.count = 0;
  beams.warning = 0;
  for (let index = 0; index < TUNING.patterns.maxBeamCount; index += 1) {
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
  const hitHalfWidth = TUNING.patterns.beamWidth / 2 + playerRadius;
  for (let index = 0; index < beams.count; index += 1) {
    if ((beams.activeMs[index] ?? 0) <= 0) continue;
    if (Math.abs(playerX - (beams.x[index] ?? 0)) <= hitHalfWidth) return true;
  }
  return false;
}
