import { Canvas, Group } from '@shopify/react-native-skia';
import { StyleSheet } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';
import { BulletSprite } from './BulletSprite';
import { PlayerShip } from './PlayerShip';
import type { GameState } from '../game/state';
import { WORLD_HEIGHT, WORLD_WIDTH } from '../game/state';

const BULLET_POOL_SIZE = 300;

export function GameCanvas({
  state,
  width,
  height,
}: {
  state: SharedValue<GameState>;
  width: number;
  height: number;
}) {
  return (
    <Canvas style={StyleSheet.absoluteFill}>
      <Group transform={[{ scaleX: width / WORLD_WIDTH }, { scaleY: height / WORLD_HEIGHT }]}>
        {Array.from({ length: BULLET_POOL_SIZE }, (_, index) => (
          <BulletSprite key={index} state={state} index={index} />
        ))}
        <PlayerShip state={state} />
      </Group>
    </Canvas>
  );
}
