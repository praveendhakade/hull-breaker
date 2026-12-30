import type { GameState } from './state';

function isRageActive(state: GameState): boolean {
  'worklet';
  return state.bossDefinition.rage !== undefined && state.boss.rageRemainingMs > 0;
}

export function getRageTelegraphMs(state: GameState): number {
  'worklet';
  const rage = state.bossDefinition.rage;
  if (!rage || !isRageActive(state)) return state.bossDefinition.telegraphMs;
  return state.bossDefinition.telegraphMs * rage.telegraphMultiplier;
}

export function getRageCooldownMs(state: GameState, baseMs: number): number {
  'worklet';
  const rage = state.bossDefinition.rage;
  if (!rage || !isRageActive(state)) return baseMs;
  return baseMs * rage.cooldownMultiplier;
}

export function getRageIntervalMs(state: GameState, baseMs: number): number {
  'worklet';
  const rage = state.bossDefinition.rage;
  if (!rage || !isRageActive(state)) return baseMs;
  return baseMs * rage.cooldownMultiplier;
}

export function getRageMovementStepMs(state: GameState, stepMs: number): number {
  'worklet';
  const rage = state.bossDefinition.rage;
  if (!rage || !isRageActive(state)) return stepMs;
  return stepMs * rage.movementMultiplier;
}
