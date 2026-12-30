import { Circle } from '@shopify/react-native-skia';
import { useDerivedValue, type SharedValue } from 'react-native-reanimated';
import { INACTIVE_POSITION } from '../game/pools';
import type { GameState } from '../game/state';
import { COLORS } from '../theme';

export function ParticleSprite({ state, index }: { state: SharedValue<GameState>; index: number }) {
  const x = useDerivedValue(() => {
    const particles = state.value.particles;
    return particles.active[index] === 1 ? (particles.x[index] ?? 0) : INACTIVE_POSITION;
  });
  const y = useDerivedValue(() => {
    const particles = state.value.particles;
    return particles.active[index] === 1 ? (particles.y[index] ?? 0) : INACTIVE_POSITION;
  });
  const radius = useDerivedValue(() => {
    const particles = state.value.particles;
    const maxLife = particles.maxLifeMs[index] ?? 0;
    const life = particles.lifeMs[index] ?? 0;
    if (particles.active[index] !== 1 || maxLife <= 0) return 0;
    return (particles.size[index] ?? 0) * (life / maxLife);
  });
  const opacity = useDerivedValue(() => {
    const particles = state.value.particles;
    const maxLife = particles.maxLifeMs[index] ?? 0;
    const life = particles.lifeMs[index] ?? 0;
    if (particles.active[index] !== 1 || maxLife <= 0) return 0;
    return Math.max(0, Math.min(1, life / maxLife));
  });

  return <Circle cx={x} cy={y} r={radius} color={COLORS.bossAccent} opacity={opacity} />;
}
