import type { NativeSyntheticEvent, NativeTouchEvent } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';
import { WORLD_HEIGHT, WORLD_WIDTH } from '../game/state';

export function movePlayerToTouch(
  event: NativeSyntheticEvent<NativeTouchEvent>,
  targets: { x: SharedValue<number>; y: SharedValue<number> },
  viewport: { width: number; height: number },
) {
  const x = (event.nativeEvent.locationX * WORLD_WIDTH) / viewport.width;
  const y = ((event.nativeEvent.locationY - 26) * WORLD_HEIGHT) / viewport.height;
  targets.x.set(Math.max(18, Math.min(WORLD_WIDTH - 18, x)));
  targets.y.set(Math.max(25, Math.min(WORLD_HEIGHT - 24, y)));
}
