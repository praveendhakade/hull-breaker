import { useCallback } from 'react';
import { useWindowDimensions } from 'react-native';
import type { NativeSyntheticEvent, NativeTouchEvent } from 'react-native';
import { GameScreen } from './src/screens/GameScreen';
import { movePlayerToTouch } from './src/screens/movePlayerToTouch';
import { useGameSimulation } from './src/screens/useGameSimulation';

export default function App() {
  const { width, height } = useWindowDimensions();
  const { state, targetPlayerX, targetPlayerY, displayedFps, displayedBulletCount } =
    useGameSimulation();
  const onPlayerTouch = useCallback(
    (event: NativeSyntheticEvent<NativeTouchEvent>) =>
      movePlayerToTouch(event, { x: targetPlayerX, y: targetPlayerY }, { width, height }),
    [targetPlayerX, targetPlayerY, width, height],
  );

  return (
    <GameScreen
      state={state}
      fps={displayedFps}
      bulletCount={displayedBulletCount}
      width={width}
      height={height}
      onPlayerTouch={onPlayerTouch}
    />
  );
}
