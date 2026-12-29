import { Circle } from '@shopify/react-native-skia';
import { useDerivedValue, type SharedValue } from 'react-native-reanimated';
import type { GameState } from '../game/state';

const BULLET_RADIUS = 3;
const BULLET_COLOR = '#FF4D8D';
const OFFSCREEN_POSITION = -100;

export function BulletSprite({ state, index }: { state: SharedValue<GameState>; index: number }) {
  const x = useDerivedValue(() => state.value.bullets.x[index] ?? OFFSCREEN_POSITION);
  const y = useDerivedValue(() => state.value.bullets.y[index] ?? OFFSCREEN_POSITION);
  return <Circle cx={x} cy={y} r={BULLET_RADIUS} color={BULLET_COLOR} />;
}
