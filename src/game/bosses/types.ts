export type PatternKind = 'ring' | 'spiral' | 'aimedBurst' | 'sweepStream' | 'wallGap';

export interface PatternParams {
  count: number;
  speed: number;
  angleStep: number;
  intervalMs: number;
}

export interface AttackDefinition {
  pattern: PatternKind;
  params: PatternParams;
}

export interface BossPhase {
  hpThreshold: number;
  attacks: readonly AttackDefinition[];
}

export interface BossDefinition {
  id: string;
  name: string;
  maxHp: number;
  telegraphMs: number;
  phases: readonly BossPhase[];
}
