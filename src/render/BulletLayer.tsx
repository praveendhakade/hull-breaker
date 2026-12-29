import type { SharedValue } from 'react-native-reanimated';
import type { GameState } from '../game/state';
import { BulletSprite } from './BulletSprite';

interface BulletLayerProps {
  state: SharedValue<GameState>;
  poolKey: 'playerBullets' | 'enemyBullets';
  count: number;
  radius: number;
  color: string;
}

export function BulletLayer({ state, poolKey, count, radius, color }: BulletLayerProps) {
  return (
    <>
      {Array.from({ length: count }, (_, index) => (
        <BulletSprite
          key={index}
          state={state}
          poolKey={poolKey}
          index={index}
          radius={radius}
          color={color}
        />
      ))}
    </>
  );
}
