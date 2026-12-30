import * as CFG from '../../config/coreEaterConfig';
import type { AttackDefinition, PatternKind } from './types';

interface AttackSpec {
  pattern: PatternKind;
  count: number;
  speed: number;
  angleStep: number;
  cooldownMs: number;
  volleys?: number;
  intervalMs?: number;
  hp?: number;
}

function makeAttack(spec: AttackSpec): AttackDefinition {
  return {
    pattern: spec.pattern,
    params: {
      count: spec.count,
      speed: spec.speed,
      angleStep: spec.angleStep,
      hp: spec.hp,
    },
    volleys: spec.volleys ?? 1,
    intervalMs: spec.intervalMs ?? 0,
    cooldownMs: spec.cooldownMs,
  };
}

export const CORE_EATER_PHASE_ONE_ATTACKS: readonly AttackDefinition[] = [
  makeAttack({
    pattern: 'ring',
    count: CFG.CORE_EATER_RING_COUNT,
    speed: CFG.CORE_EATER_RING_SPEED,
    angleStep: CFG.CORE_EATER_RING_ANGLE_STEP,
    cooldownMs: CFG.CORE_EATER_RING_COOLDOWN_MS,
  }),
  makeAttack({
    pattern: 'spiral',
    count: CFG.CORE_EATER_SPIRAL_COUNT,
    speed: CFG.CORE_EATER_SPIRAL_SPEED,
    angleStep: CFG.CORE_EATER_SPIRAL_ANGLE_STEP,
    volleys: CFG.CORE_EATER_SPIRAL_VOLLEYS,
    intervalMs: CFG.CORE_EATER_SPIRAL_INTERVAL_MS,
    cooldownMs: CFG.CORE_EATER_SPIRAL_COOLDOWN_MS,
  }),
  makeAttack({
    pattern: 'aimedBurst',
    count: CFG.CORE_EATER_BURST_COUNT,
    speed: CFG.CORE_EATER_BURST_SPEED,
    angleStep: CFG.CORE_EATER_BURST_ANGLE_STEP,
    cooldownMs: CFG.CORE_EATER_BURST_COOLDOWN_MS,
  }),
];

export const CORE_EATER_PHASE_TWO_ATTACKS: readonly AttackDefinition[] = [
  makeAttack({
    pattern: 'doubleSpiral',
    count: CFG.CORE_EATER_DOUBLE_COUNT,
    speed: CFG.CORE_EATER_DOUBLE_SPEED,
    angleStep: CFG.CORE_EATER_DOUBLE_ANGLE_STEP,
    volleys: CFG.CORE_EATER_DOUBLE_VOLLEYS,
    intervalMs: CFG.CORE_EATER_DOUBLE_INTERVAL_MS,
    cooldownMs: CFG.CORE_EATER_DOUBLE_COOLDOWN_MS,
  }),
  makeAttack({
    pattern: 'sweepStream',
    count: CFG.CORE_EATER_SWEEP_COUNT,
    speed: CFG.CORE_EATER_SWEEP_SPEED,
    angleStep: CFG.CORE_EATER_SWEEP_ANGLE_STEP,
    volleys: CFG.CORE_EATER_SWEEP_VOLLEYS,
    intervalMs: CFG.CORE_EATER_SWEEP_INTERVAL_MS,
    cooldownMs: CFG.CORE_EATER_SWEEP_COOLDOWN_MS,
  }),
  makeAttack({
    pattern: 'wallGap',
    count: CFG.CORE_EATER_WALL_COUNT,
    speed: CFG.CORE_EATER_WALL_SPEED,
    angleStep: CFG.CORE_EATER_WALL_ANGLE_STEP,
    cooldownMs: CFG.CORE_EATER_WALL_COOLDOWN_MS,
  }),
  makeAttack({
    pattern: 'droneLine',
    count: CFG.CORE_EATER_DRONE_COUNT,
    speed: CFG.CORE_EATER_DRONE_SPEED,
    angleStep: 0,
    hp: CFG.CORE_EATER_DRONE_HP,
    cooldownMs: CFG.CORE_EATER_DRONE_COOLDOWN_MS,
  }),
];

export const CORE_EATER_PHASE_THREE_ATTACKS: readonly AttackDefinition[] = [
  makeAttack({
    pattern: 'beamVolley',
    count: CFG.CORE_EATER_BEAM_COUNT,
    speed: 0,
    angleStep: 0,
    cooldownMs: CFG.CORE_EATER_BEAM_COOLDOWN_MS,
  }),
  makeAttack({
    pattern: 'aimedBurst',
    count: CFG.CORE_EATER_RAGE_BURST_COUNT,
    speed: CFG.CORE_EATER_RAGE_BURST_SPEED,
    angleStep: CFG.CORE_EATER_RAGE_BURST_ANGLE_STEP,
    cooldownMs: CFG.CORE_EATER_RAGE_BURST_COOLDOWN_MS,
  }),
  makeAttack({
    pattern: 'droneLine',
    count: CFG.CORE_EATER_RAGE_DRONE_COUNT,
    speed: CFG.CORE_EATER_RAGE_DRONE_SPEED,
    angleStep: 0,
    hp: CFG.CORE_EATER_RAGE_DRONE_HP,
    cooldownMs: CFG.CORE_EATER_RAGE_DRONE_COOLDOWN_MS,
  }),
];
