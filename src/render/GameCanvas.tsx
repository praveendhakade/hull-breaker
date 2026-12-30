import { Canvas, Group } from '@shopify/react-native-skia';
import { StyleSheet } from 'react-native';
import type { SharedValue } from 'react-native-reanimated';
import { ENEMY_BULLET_RADIUS } from '../config/patternConfig';
import { WORLD_HEIGHT, WORLD_WIDTH } from '../config/gameConfig';
import { PLAYER_BULLET_RADIUS } from '../config/playerConfig';
import { MAX_ENEMY_BULLETS, MAX_PLAYER_BULLETS } from '../game/pools';
import type { GameState } from '../game/state';
import { COLORS } from '../theme';
import { BossHealthBar } from './BossHealthBar';
import { BossSprite } from './BossSprite';
import { BulletLayer } from './BulletLayer';
import { DroneLayer } from './DroneLayer';
import { PhaseFlash } from './PhaseFlash';
import { PlayerShip } from './PlayerShip';
import { PrismBeams } from './PrismBeams';

export function GameCanvas({
  state,
  bossId,
  width,
  height,
}: {
  state: SharedValue<GameState>;
  bossId: string;
  width: number;
  height: number;
}) {
  return (
    <Canvas style={StyleSheet.absoluteFill}>
      <Group transform={[{ scaleX: width / WORLD_WIDTH }, { scaleY: height / WORLD_HEIGHT }]}>
        <BossHealthBar state={state} />
        <PrismBeams state={state} />
        <BossSprite state={state} bossId={bossId} />
        <DroneLayer state={state} />
        <BulletLayer
          state={state}
          poolKey="playerBullets"
          count={MAX_PLAYER_BULLETS}
          radius={PLAYER_BULLET_RADIUS}
          color={COLORS.playerBullet}
        />
        <BulletLayer
          state={state}
          poolKey="enemyBullets"
          count={MAX_ENEMY_BULLETS}
          radius={ENEMY_BULLET_RADIUS}
          color={COLORS.enemyBullet}
        />
        <PlayerShip state={state} />
        <PhaseFlash state={state} />
      </Group>
    </Canvas>
  );
}
