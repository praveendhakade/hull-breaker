import { useCallback, type ReactNode } from 'react';
import {
  useWindowDimensions,
  type NativeSyntheticEvent,
  type NativeTouchEvent,
} from 'react-native';
import type { BossDefinition } from '../game/bosses';
import type { FightOptions } from '../game/state';
import { GameScreen } from './GameScreen';
import { movePlayerToTouch } from './movePlayerToTouch';
import { useGameSimulation, type FightEndHandler } from './useGameSimulation';

interface GameSessionProps {
  boss: BossDefinition;
  fight: FightOptions;
  onFightEnd: FightEndHandler;
  debugMenu?: ReactNode;
}

export function GameSession({ boss, fight, onFightEnd, debugMenu }: GameSessionProps) {
  const { width, height } = useWindowDimensions();
  const { state, targetPlayerX, targetPlayerY, displayedFps, displayedBulletCount } =
    useGameSimulation(boss, fight, onFightEnd);
  const onPlayerTouch = useCallback(
    (event: NativeSyntheticEvent<NativeTouchEvent>) =>
      movePlayerToTouch(event, { x: targetPlayerX, y: targetPlayerY }, { width, height }),
    [targetPlayerX, targetPlayerY, width, height],
  );

  return (
    <GameScreen
      state={state}
      bossId={boss.id}
      fps={displayedFps}
      bulletCount={displayedBulletCount}
      width={width}
      height={height}
      debugMenu={debugMenu}
      onPlayerTouch={onPlayerTouch}
    />
  );
}
