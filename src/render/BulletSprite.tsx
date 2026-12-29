import { Circle } from '@shopify/react-native-skia';
import { useDerivedValue, type SharedValue } from 'react-native-reanimated';
import { INACTIVE_POSITION } from '../game/pools';
import type { GameState } from '../game/state';

interface BulletSpriteProps {
  state: SharedValue<GameState>;
  poolKey: 'playerBullets' | 'enemyBullets';
  index: number;
  radius: number;
  color: string;
}

export function BulletSprite({ state, poolKey, index, radius, color }: BulletSpriteProps) {
  const x = useDerivedValue(() => state.value[poolKey].x[index] ?? INACTIVE_POSITION);
  const y = useDerivedValue(() => state.value[poolKey].y[index] ?? INACTIVE_POSITION);
  return <Circle cx={x} cy={y} r={radius} color={color} />;
}
