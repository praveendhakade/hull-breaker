export type PatternKind =
  'ring' | 'spiral' | 'doubleSpiral' | 'aimedBurst' | 'sweepStream' | 'wallGap' | 'beamVolley';

export interface PatternParams {
  count: number;
  speed: number;
  angleStep: number;
}

export interface AttackDefinition {
  pattern: PatternKind;
  params: PatternParams;
  volleys: number;
  intervalMs: number;
  cooldownMs: number;
}

export interface BossPhase {
  hpThreshold: number;
  attacks: readonly AttackDefinition[];
}

export interface BossMovement {
  amplitudeX: number;
  amplitudeY: number;
  periodMs: number;
}

export interface BossDefinition {
  id: string;
  name: string;
  maxHp: number;
  telegraphMs: number;
  movement: BossMovement;
  phases: readonly BossPhase[];
}
