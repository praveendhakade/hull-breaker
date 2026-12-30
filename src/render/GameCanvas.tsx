import { Canvas, Group } from '@shopify/react-native-skia';
import { StyleSheet } from 'react-native';
import { useDerivedValue, type SharedValue } from 'react-native-reanimated';
import { ENEMY_BULLET_RADIUS } from '../config/patternConfig';
import { PLAYER_BULLET_RADIUS } from '../config/playerConfig';
import { MAX_ENEMY_BULLETS, MAX_PLAYER_BULLETS } from '../game/pools';
import type { GameState } from '../game/state';
import { COLORS } from '../theme';
import { BossHealthBar } from './BossHealthBar';
import { BossSprite } from './BossSprite';
import { BulletLayer } from './BulletLayer';
import { DroneLayer } from './DroneLayer';
import { ParticleLayer } from './ParticleLayer';
import { PhaseFlash } from './PhaseFlash';
import { PlayerShip } from './PlayerShip';
import { PrismBeams } from './PrismBeams';

export function GameCanvas({
  state,
  bossId,
  scale,
}: {
  state: SharedValue<GameState>;
  bossId: string;
  scale: number;
}) {
  const shakeTransform = useDerivedValue(() => [
    { translateX: state.value.shakeX },
    { translateY: state.value.shakeY },
  ]);

  return (
    <Canvas style={StyleSheet.absoluteFill}>
      <Group transform={[{ scale }]}>
        <Group transform={shakeTransform}>
          <BossHealthBar state={state} />
          <PrismBeams state={state} />
          <BossSprite state={state} bossId={bossId} />
          <DroneLayer state={state} />
          <ParticleLayer state={state} />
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
      </Group>
    </Canvas>
  );
}
