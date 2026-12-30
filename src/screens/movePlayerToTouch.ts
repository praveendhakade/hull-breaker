import type { SharedValue } from 'react-native-reanimated';
import {
  PLAYER_MAX_X,
  PLAYER_MAX_Y,
  PLAYER_MIN_X,
  PLAYER_MIN_Y,
  TOUCH_Y_OFFSET,
} from '../config/playerConfig';

export function movePlayerToTouch(
  worldX: number,
  worldY: number,
  targets: { x: SharedValue<number>; y: SharedValue<number> },
): void {
  const x = Math.max(PLAYER_MIN_X, Math.min(PLAYER_MAX_X, worldX));
  const y = Math.max(PLAYER_MIN_Y, Math.min(PLAYER_MAX_Y, worldY - TOUCH_Y_OFFSET));
  targets.x.set(x);
  targets.y.set(y);
}
