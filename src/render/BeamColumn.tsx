import { TUNING } from '../config/tuningConfig';
import { Group, Rect } from '@shopify/react-native-skia';
import { useDerivedValue, type SharedValue } from 'react-native-reanimated';
import type { GameState } from '../game/state';
import { COLORS } from '../theme';

export function BeamColumn({ state, index }: { state: SharedValue<GameState>; index: number }) {
  const columnTransform = useDerivedValue(() => [{ translateX: state.value.beams.x[index] ?? 0 }]);
  const warningOpacity = useDerivedValue(() => {
    const beams = state.value.beams;
    return beams.warning === 1 && index < beams.count ? TUNING.patterns.beamWarningOpacity : 0;
  });
  const activeOpacity = useDerivedValue(() => {
    const beams = state.value.beams;
    return (beams.activeMs[index] ?? 0) > 0 && index < beams.count
      ? TUNING.patterns.beamActiveOpacity
      : 0;
  });
  const glowOpacity = useDerivedValue(() => {
    const beams = state.value.beams;
    return (beams.activeMs[index] ?? 0) > 0 && index < beams.count
      ? TUNING.patterns.beamGlowOpacity
      : 0;
  });

  return (
    <Group transform={columnTransform}>
      <Rect
        x={-TUNING.patterns.beamWarningWidth / 2}
        y={0}
        width={TUNING.patterns.beamWarningWidth}
        height={TUNING.world.height}
        color={COLORS.bossAccent}
        opacity={warningOpacity}
      />
      <Rect
        x={-TUNING.patterns.beamGlowWidth / 2}
        y={0}
        width={TUNING.patterns.beamGlowWidth}
        height={TUNING.world.height}
        color={COLORS.enemyBullet}
        opacity={glowOpacity}
      />
      <Rect
        x={-TUNING.patterns.beamWidth / 2}
        y={0}
        width={TUNING.patterns.beamWidth}
        height={TUNING.world.height}
        color={COLORS.enemyBullet}
        opacity={activeOpacity}
      />
    </Group>
  );
}
