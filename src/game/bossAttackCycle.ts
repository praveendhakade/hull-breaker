import { emitAttackPattern, fireAttackVolley, getCurrentAttack } from './bossAttacks';
import { armBeamWarnings, clearBeamWarnings } from './bossBeams';
import { getRageCooldownMs, getRageIntervalMs, getRageTelegraphMs } from './bossRage';
import type { PatternKind } from './bosses/types';
import type { GameState } from './state';

function resetsPatternAngle(pattern: PatternKind): boolean {
  'worklet';
  return pattern === 'spiral' || pattern === 'doubleSpiral' || pattern === 'sweepStream';
}

export function startTelegraph(state: GameState): void {
  'worklet';
  const boss = state.boss;
  const attack = getCurrentAttack(state);
  clearBeamWarnings(state.beams);
  if (!attack) {
    boss.telegraphing = 0;
    boss.telegraphRemainingMs = 0;
    boss.cooldownMs = 0;
    return;
  }
  // Spiral and sweep attacks start fresh; the wall gap angle must persist between walls.
  if (resetsPatternAngle(attack.pattern)) boss.patternAngle = 0;
  if (attack.pattern === 'beamVolley') armBeamWarnings(state.beams, attack.params.count);
  boss.telegraphing = 1;
  boss.telegraphRemainingMs = getRageTelegraphMs(state);
}

function stepPhasePause(state: GameState, stepMs: number): boolean {
  'worklet';
  const boss = state.boss;
  if (boss.pauseRemainingMs <= 0) return false;
  boss.pauseRemainingMs = Math.max(0, boss.pauseRemainingMs - stepMs);
  if (boss.pauseRemainingMs === 0) startTelegraph(state);
  return true;
}

function stepTelegraph(state: GameState, stepMs: number): boolean {
  'worklet';
  const boss = state.boss;
  if (boss.telegraphing !== 1) return false;
  boss.telegraphRemainingMs -= stepMs;
  if (boss.telegraphRemainingMs > 0) return true;
  boss.telegraphing = 0;
  boss.telegraphRemainingMs = 0;
  const attack = getCurrentAttack(state);
  if (attack) fireAttackVolley(state, attack);
  return true;
}

function stepVolley(state: GameState, stepMs: number): boolean {
  'worklet';
  const boss = state.boss;
  if (boss.volleysRemaining <= 0) return false;
  boss.volleyTimerMs -= stepMs;
  if (boss.volleyTimerMs > 0) return true;
  const attack = getCurrentAttack(state);
  boss.volleysRemaining -= 1;
  if (!attack) return true;
  emitAttackPattern(state, attack);
  if (boss.volleysRemaining > 0) boss.volleyTimerMs = getRageIntervalMs(state, attack.intervalMs);
  else boss.cooldownMs = getRageCooldownMs(state, attack.cooldownMs);
  return true;
}

function stepCooldown(state: GameState, stepMs: number): void {
  'worklet';
  const boss = state.boss;
  boss.cooldownMs -= stepMs;
  if (boss.cooldownMs > 0) return;
  boss.cooldownMs = 0;
  const phase = state.bossDefinition.phases[boss.phaseIndex];
  const attackCount = phase ? phase.attacks.length : 0;
  if (attackCount === 0) return;
  boss.attackIndex = (boss.attackIndex + 1) % attackCount;
  startTelegraph(state);
}

export function updateBossAttackCycle(state: GameState, stepMs: number): void {
  'worklet';
  if (stepPhasePause(state, stepMs)) return;
  if (stepTelegraph(state, stepMs)) return;
  if (stepVolley(state, stepMs)) return;
  stepCooldown(state, stepMs);
}
