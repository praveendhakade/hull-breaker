import { WORLD_HEIGHT, WORLD_WIDTH } from '../config/gameConfig';

export interface PlayfieldLayout {
  containerWidth: number;
  containerHeight: number;
  scale: number;
  viewWidth: number;
  viewHeight: number;
  offsetX: number;
  offsetY: number;
}

export function computePlayfieldLayout(
  containerWidth: number,
  containerHeight: number,
): PlayfieldLayout {
  const safeWidth = Math.max(1, containerWidth);
  const safeHeight = Math.max(1, containerHeight);
  const scale = Math.min(safeWidth / WORLD_WIDTH, safeHeight / WORLD_HEIGHT);
  const viewWidth = WORLD_WIDTH * scale;
  const viewHeight = WORLD_HEIGHT * scale;
  return {
    containerWidth: safeWidth,
    containerHeight: safeHeight,
    scale,
    viewWidth,
    viewHeight,
    offsetX: (safeWidth - viewWidth) / 2,
    offsetY: (safeHeight - viewHeight) / 2,
  };
}

export function mapTouchToWorld(
  touchX: number,
  touchY: number,
  layout: PlayfieldLayout,
): { x: number; y: number } {
  return {
    x: (touchX - layout.offsetX) / layout.scale,
    y: (touchY - layout.offsetY) / layout.scale,
  };
}
