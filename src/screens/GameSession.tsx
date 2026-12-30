import { useCallback, type ReactNode } from 'react';
import type { BossDefinition } from '../game/bosses';
import type { FightOptions } from '../game/state';
import { GameScreen } from './GameScreen';
import { movePlayerToTouch } from './movePlayerToTouch';
import { useGameSimulation, type FightEndHandler } from './useGameSimulation';

interface GameSessionProps {
  boss: BossDefinition;
  fight: FightOptions;
  paused: boolean;
  onPause: () => void;
  onFightEnd: FightEndHandler;
  debugMenu?: ReactNode;
}

export function GameSession({
  boss,
  fight,
  paused,
  onPause,
  onFightEnd,
  debugMenu,
}: GameSessionProps) {
  const { state, targetPlayerX, targetPlayerY, displayedFps, displayedBulletCount } =
    useGameSimulation(boss, fight, paused, onFightEnd);
  const handleTouchWorld = useCallback(
    (worldX: number, worldY: number) =>
      movePlayerToTouch(worldX, worldY, { x: targetPlayerX, y: targetPlayerY }),
    [targetPlayerX, targetPlayerY],
  );

  return (
    <GameScreen
      state={state}
      bossId={boss.id}
      fps={displayedFps}
      bulletCount={displayedBulletCount}
      onPause={onPause}
      onTouchWorld={handleTouchWorld}
      debugMenu={debugMenu}
    />
  );
}
