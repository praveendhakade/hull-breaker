import { TUNING } from '../config/tuningConfig';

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
  const scale = Math.min(safeWidth / TUNING.world.width, safeHeight / TUNING.world.height);
  const viewWidth = TUNING.world.width * scale;
  const viewHeight = TUNING.world.height * scale;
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
