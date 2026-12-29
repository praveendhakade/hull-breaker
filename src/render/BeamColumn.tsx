import { Group, Rect } from '@shopify/react-native-skia';
import { useDerivedValue, type SharedValue } from 'react-native-reanimated';
import { WORLD_HEIGHT } from '../config/gameConfig';
import {
  BEAM_ACTIVE_OPACITY,
  BEAM_GLOW_OPACITY,
  BEAM_GLOW_WIDTH,
  BEAM_WARNING_OPACITY,
  BEAM_WARNING_WIDTH,
  BEAM_WIDTH,
} from '../config/patternConfig';
import type { GameState } from '../game/state';
import { COLORS } from '../theme';

export function BeamColumn({ state, index }: { state: SharedValue<GameState>; index: number }) {
  const columnTransform = useDerivedValue(() => [{ translateX: state.value.beams.x[index] ?? 0 }]);
  const warningOpacity = useDerivedValue(() => {
    const beams = state.value.beams;
    return beams.warning === 1 && index < beams.count ? BEAM_WARNING_OPACITY : 0;
  });
  const activeOpacity = useDerivedValue(() => {
    const beams = state.value.beams;
    return (beams.activeMs[index] ?? 0) > 0 && index < beams.count ? BEAM_ACTIVE_OPACITY : 0;
  });
  const glowOpacity = useDerivedValue(() => {
    const beams = state.value.beams;
    return (beams.activeMs[index] ?? 0) > 0 && index < beams.count ? BEAM_GLOW_OPACITY : 0;
  });

  return (
    <Group transform={columnTransform}>
      <Rect
        x={-BEAM_WARNING_WIDTH / 2}
        y={0}
        width={BEAM_WARNING_WIDTH}
        height={WORLD_HEIGHT}
        color={COLORS.bossAccent}
        opacity={warningOpacity}
      />
      <Rect
        x={-BEAM_GLOW_WIDTH / 2}
        y={0}
        width={BEAM_GLOW_WIDTH}
        height={WORLD_HEIGHT}
        color={COLORS.enemyBullet}
        opacity={glowOpacity}
      />
      <Rect
        x={-BEAM_WIDTH / 2}
        y={0}
        width={BEAM_WIDTH}
        height={WORLD_HEIGHT}
        color={COLORS.enemyBullet}
        opacity={activeOpacity}
      />
    </Group>
  );
}
