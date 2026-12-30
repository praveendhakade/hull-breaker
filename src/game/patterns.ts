import { DRONE_DEFAULT_HP, DRONE_SPAWN_OFFSET_Y } from '../config/droneConfig';
import { WORLD_WIDTH } from '../config/gameConfig';
import { SWEEP_ARC_DEGREES, WALL_BULLET_MARGIN, WALL_GAP_WIDTH } from '../config/patternConfig';
import type { PatternParams } from './bosses/types';
import { setDroneVelocity, spawnDrone, type DronePool } from './drones';
import { setBulletVelocity, spawnBullet } from './pools';
import type { BulletPool } from './pools';

interface PatternState {
  boss: { x: number; y: number; patternAngle: number };
  playerX: number;
  playerY: number;
  enemyBullets: BulletPool;
  drones: DronePool;
}

const DEGREES_TO_RADIANS = Math.PI / 180;
const FULL_CIRCLE_RADIANS = Math.PI * 2;
const DOWN_ANGLE = Math.PI / 2;
const SWEEP_HALF_ARC_RADIANS = (SWEEP_ARC_DEGREES * DEGREES_TO_RADIANS) / 2;

function wrapAngle(angle: number): number {
  'worklet';
  const wrapped = angle % FULL_CIRCLE_RADIANS;
  return wrapped < 0 ? wrapped + FULL_CIRCLE_RADIANS : wrapped;
}

function emitFromBoss(state: PatternState, angle: number, speed: number): void {
  'worklet';
  const slot = spawnBullet(state.enemyBullets, state.boss.x, state.boss.y);
  setBulletVelocity(state.enemyBullets, slot, Math.cos(angle) * speed, Math.sin(angle) * speed);
}

// Ring: count bullets in a fan spaced by angleStep degrees.
export function fireRing(state: PatternState, params: PatternParams): void {
  'worklet';
  if (params.count <= 0) return;
  const angleStep = params.angleStep * DEGREES_TO_RADIANS;
  for (let index = 0; index < params.count; index += 1) {
    emitFromBoss(state, index * angleStep, params.speed);
  }
}

// Spiral: count arms; the base angle advances by angleStep degrees per volley.
export function fireSpiral(state: PatternState, params: PatternParams): void {
  'worklet';
  if (params.count <= 0) return;
  const armStep = FULL_CIRCLE_RADIANS / params.count;
  const baseAngle = state.boss.patternAngle;
  for (let index = 0; index < params.count; index += 1) {
    emitFromBoss(state, baseAngle + index * armStep, params.speed);
  }
  state.boss.patternAngle = wrapAngle(baseAngle + params.angleStep * DEGREES_TO_RADIANS);
}

// Double spiral: one spiral turns forward and a mirrored spiral turns backward.
export function fireDoubleSpiral(state: PatternState, params: PatternParams): void {
  'worklet';
  if (params.count <= 0) return;
  const armStep = FULL_CIRCLE_RADIANS / params.count;
  const baseAngle = state.boss.patternAngle;
  for (let index = 0; index < params.count; index += 1) {
    emitFromBoss(state, baseAngle + index * armStep, params.speed);
    emitFromBoss(state, -baseAngle + index * armStep, params.speed);
  }
  state.boss.patternAngle = wrapAngle(baseAngle + params.angleStep * DEGREES_TO_RADIANS);
}

// Aimed burst: count bullets centered on the player, spaced by angleStep degrees.
export function fireAimedBurst(state: PatternState, params: PatternParams): void {
  'worklet';
  if (params.count <= 0) return;
  const aimAngle = Math.atan2(state.playerY - state.boss.y, state.playerX - state.boss.x);
  const angleStep = params.angleStep * DEGREES_TO_RADIANS;
  const centerOffset = (params.count - 1) / 2;
  for (let index = 0; index < params.count; index += 1) {
    const angle = aimAngle + (index - centerOffset) * angleStep;
    emitFromBoss(state, angle, params.speed);
  }
}

// Sweep stream: a fan that walks across the sweep arc by angleStep degrees per volley.
export function fireSweepStream(state: PatternState, params: PatternParams): void {
  'worklet';
  if (params.count <= 0) return;
  const angleStep = params.angleStep * DEGREES_TO_RADIANS;
  const centerAngle = DOWN_ANGLE + state.boss.patternAngle - SWEEP_HALF_ARC_RADIANS;
  const centerOffset = (params.count - 1) / 2;
  for (let index = 0; index < params.count; index += 1) {
    emitFromBoss(state, centerAngle + (index - centerOffset) * angleStep, params.speed);
  }
  state.boss.patternAngle = wrapAngle(state.boss.patternAngle + angleStep);
}

// Drone line: releases drones into evenly spaced lanes that descend straight down.
export function fireDroneLine(state: PatternState, params: PatternParams): void {
  'worklet';
  if (params.count <= 0) return;
  const hp = params.hp ?? DRONE_DEFAULT_HP;
  for (let index = 0; index < params.count; index += 1) {
    const x = (WORLD_WIDTH * (index + 1)) / (params.count + 1);
    const slot = spawnDrone(state.drones, x, state.boss.y + DRONE_SPAWN_OFFSET_Y, hp);
    if (slot < 0) break;
    setDroneVelocity(state.drones, slot, 0, params.speed);
  }
}

// Wall: count columns across the field with a gap that slides using patternAngle.
export function fireWallWithGap(state: PatternState, params: PatternParams): void {
  'worklet';
  if (params.count <= 0) return;
  const usableWidth = WORLD_WIDTH - WALL_BULLET_MARGIN * 2;
  const spacing = params.count > 1 ? usableWidth / (params.count - 1) : 0;
  const gapTravel = WORLD_WIDTH / 2 - WALL_BULLET_MARGIN;
  const gapCenter = WORLD_WIDTH / 2 + Math.sin(state.boss.patternAngle) * gapTravel;
  const gapHalf = WALL_GAP_WIDTH / 2;
  for (let index = 0; index < params.count; index += 1) {
    const x = params.count > 1 ? WALL_BULLET_MARGIN + index * spacing : WORLD_WIDTH / 2;
    if (Math.abs(x - gapCenter) < gapHalf) continue;
    const slot = spawnBullet(state.enemyBullets, x, state.boss.y);
    setBulletVelocity(state.enemyBullets, slot, 0, params.speed);
  }
  state.boss.patternAngle = wrapAngle(
    state.boss.patternAngle + params.angleStep * DEGREES_TO_RADIANS,
  );
}
