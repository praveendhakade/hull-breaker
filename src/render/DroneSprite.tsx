import { TUNING } from '../config/tuningConfig';
import { Group, Path } from '@shopify/react-native-skia';
import { useDerivedValue, type SharedValue } from 'react-native-reanimated';
import type { GameState } from '../game/state';
import { COLORS } from '../theme';

const INACTIVE_DRONE_OPACITY = 0;

export function DroneSprite({ state, index }: { state: SharedValue<GameState>; index: number }) {
  const transform = useDerivedValue(() => [
    { translateX: state.value.drones.x[index] ?? 0 },
    { translateY: state.value.drones.y[index] ?? 0 },
  ]);
  const opacity = useDerivedValue(() =>
    state.value.drones.active[index] === 1 ? 1 : INACTIVE_DRONE_OPACITY,
  );

  return (
    <Group transform={transform} opacity={opacity}>
      <Path
        path={`M 0 ${-TUNING.drones.radius} L ${TUNING.drones.radius} 0 L 0 ${TUNING.drones.radius} L ${-TUNING.drones.radius} 0 Z`}
        color={COLORS.bossAccent}
      />
      <Path
        path={`M 0 ${-TUNING.drones.radius + 4} L ${TUNING.drones.radius - 4} 0 L 0 ${TUNING.drones.radius - 4} L ${-TUNING.drones.radius + 4} 0 Z`}
        color={COLORS.enemyBullet}
      />
      <Path path="M -4 -2 L 4 -2 L 0 4 Z" color={COLORS.background} />
    </Group>
  );
}
