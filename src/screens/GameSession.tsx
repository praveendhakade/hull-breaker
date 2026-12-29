import { useCallback, useState, type ReactNode } from 'react';
import {
  useWindowDimensions,
  type NativeSyntheticEvent,
  type NativeTouchEvent,
} from 'react-native';
import type { BossDefinition } from '../game/bosses';
import { GAME_STATUS_RUNNING, type GameStatus } from '../game/gameStatus';
import { GameScreen } from './GameScreen';
import { movePlayerToTouch } from './movePlayerToTouch';
import { useGameSimulation } from './useGameSimulation';

export function GameSession({ boss, debugMenu }: { boss: BossDefinition; debugMenu?: ReactNode }) {
  const { width, height } = useWindowDimensions();
  const [outcome, setOutcome] = useState<GameStatus>(GAME_STATUS_RUNNING);
  const handleRunEnd = useCallback((status: GameStatus) => setOutcome(status), []);
  const { state, targetPlayerX, targetPlayerY, displayedFps, displayedBulletCount } =
    useGameSimulation(boss, handleRunEnd);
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
      outcome={outcome}
      debugMenu={debugMenu}
      onPlayerTouch={onPlayerTouch}
    />
  );
}
