import { TUNING } from '../config/tuningConfig';
import type { SharedValue } from 'react-native-reanimated';

export function movePlayerToTouch(
  worldX: number,
  worldY: number,
  targets: { x: SharedValue<number>; y: SharedValue<number> },
): void {
  const x = Math.max(TUNING.player.minX, Math.min(TUNING.player.maxX, worldX));
  const y = Math.max(
    TUNING.player.minY,
    Math.min(TUNING.player.maxY, worldY - TUNING.player.touchYOffset),
  );
  targets.x.set(x);
  targets.y.set(y);
}
