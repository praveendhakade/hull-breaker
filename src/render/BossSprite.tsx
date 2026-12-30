import { Circle, Group } from '@shopify/react-native-skia';
import { useDerivedValue, type SharedValue } from 'react-native-reanimated';
import {
  BOSS_RAGE_RING_OPACITY,
  BOSS_RAGE_RING_RADIUS,
  BOSS_RAGE_RING_WIDTH,
  BOSS_TELEGRAPH_RING_RADIUS,
  BOSS_TELEGRAPH_RING_WIDTH,
} from '../config/bossConfig';
import type { GameState } from '../game/state';
import { COLORS } from '../theme';
import { CoilWardenArt } from './CoilWardenArt';
import { CoreEaterArt } from './CoreEaterArt';
import { HiveMotherArt } from './HiveMotherArt';
import { PrismLancerArt } from './PrismLancerArt';
import { ScrapjawArt } from './ScrapjawArt';

const TELEGRAPH_ON_OPACITY = 0.9;
const TELEGRAPH_OFF_OPACITY = 0;

export function BossSprite({ state, bossId }: { state: SharedValue<GameState>; bossId: string }) {
  const bossTransform = useDerivedValue(() => [
    { translateX: state.value.boss.x },
    { translateY: state.value.boss.y },
  ]);
  const telegraphOpacity = useDerivedValue(() =>
    state.value.boss.telegraphing === 1 ? TELEGRAPH_ON_OPACITY : TELEGRAPH_OFF_OPACITY,
  );
  const rageOpacity = useDerivedValue(() =>
    state.value.boss.rageRemainingMs > 0 ? BOSS_RAGE_RING_OPACITY : 0,
  );

  return (
    <Group transform={bossTransform}>
      {bossId === 'scrapjaw' ? <ScrapjawArt /> : null}
      {bossId === 'coil-warden' ? <CoilWardenArt /> : null}
      {bossId === 'prism-lancer' ? <PrismLancerArt /> : null}
      {bossId === 'hive-mother' ? <HiveMotherArt /> : null}
      {bossId === 'core-eater' ? <CoreEaterArt /> : null}
      <Circle
        cx={0}
        cy={0}
        r={BOSS_TELEGRAPH_RING_RADIUS}
        color={COLORS.bossAccent}
        style="stroke"
        strokeWidth={BOSS_TELEGRAPH_RING_WIDTH}
        opacity={telegraphOpacity}
      />
      <Circle
        cx={0}
        cy={0}
        r={BOSS_RAGE_RING_RADIUS}
        color={COLORS.enemyBullet}
        style="stroke"
        strokeWidth={BOSS_RAGE_RING_WIDTH}
        opacity={rageOpacity}
      />
    </Group>
  );
}
