import type { BossDefinition } from '../game/bosses';
import type { FightOptions } from '../game/state';
import { useGameLoop } from './useGameLoop';
import { useGameResultTimer, type FightEndHandler } from './useGameResultTimer';

export type { FightEndHandler } from './useGameResultTimer';

export function useGameSimulation(
  bossDefinition: BossDefinition,
  options: FightOptions,
  paused: boolean,
  onRunEnd: FightEndHandler,
) {
  const loop = useGameLoop(bossDefinition, options, paused);
  useGameResultTimer(loop.state, loop.frameCallbackRef, onRunEnd);

  return {
    state: loop.state,
    targetPlayerX: loop.targetPlayerX,
    targetPlayerY: loop.targetPlayerY,
    displayedFps: loop.displayedFps,
    displayedBulletCount: loop.displayedBulletCount,
  };
}
