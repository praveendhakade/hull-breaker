import type { NativeSyntheticEvent, NativeTouchEvent } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';
import { WORLD_HEIGHT, WORLD_WIDTH } from '../config/gameConfig';
import {
  PLAYER_MAX_X,
  PLAYER_MAX_Y,
  PLAYER_MIN_X,
  PLAYER_MIN_Y,
  TOUCH_Y_OFFSET,
} from '../config/playerConfig';

export function movePlayerToTouch(
  event: NativeSyntheticEvent<NativeTouchEvent>,
  targets: { x: SharedValue<number>; y: SharedValue<number> },
  viewport: { width: number; height: number },
) {
  const x = (event.nativeEvent.locationX * WORLD_WIDTH) / viewport.width;
  const y = ((event.nativeEvent.locationY - TOUCH_Y_OFFSET) * WORLD_HEIGHT) / viewport.height;
  targets.x.set(Math.max(PLAYER_MIN_X, Math.min(PLAYER_MAX_X, x)));
  targets.y.set(Math.max(PLAYER_MIN_Y, Math.min(PLAYER_MAX_Y, y)));
}
