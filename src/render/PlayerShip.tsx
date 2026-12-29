import { Circle, Group } from '@shopify/react-native-skia';
import { useDerivedValue, type SharedValue } from 'react-native-reanimated';
import { PLAYER_BLINK_INTERVAL_MS } from '../config/playerConfig';
import type { GameState } from '../game/state';
import { COLORS } from '../theme';

const NOSE_OFFSET_Y = 17;
const WING_OFFSET_X = 13;
const WING_OFFSET_Y = 13;
const NOSE_RADIUS = 5;
const BODY_RADIUS = 9;
const WING_RADIUS = 4;
const BLINK_MIN_OPACITY = 0.25;

function getShipOpacity(invulnerableMs: number, runTimeMs: number): number {
  'worklet';
  if (invulnerableMs <= 0) return 1;
  return Math.floor(runTimeMs / PLAYER_BLINK_INTERVAL_MS) % 2 === 0 ? 1 : BLINK_MIN_OPACITY;
}

export function PlayerShip({ state }: { state: SharedValue<GameState> }) {
  const centerX = useDerivedValue(() => state.value.playerX);
  const centerY = useDerivedValue(() => state.value.playerY);
  const noseY = useDerivedValue(() => state.value.playerY - NOSE_OFFSET_Y);
  const wingLeftX = useDerivedValue(() => state.value.playerX - WING_OFFSET_X);
  const wingRightX = useDerivedValue(() => state.value.playerX + WING_OFFSET_X);
  const wingY = useDerivedValue(() => state.value.playerY + WING_OFFSET_Y);
  const opacity = useDerivedValue(() =>
    getShipOpacity(state.value.playerInvulnerableMs, state.value.runTimeMs),
  );

  return (
    <Group opacity={opacity}>
      <Circle cx={centerX} cy={noseY} r={NOSE_RADIUS} color={COLORS.player} />
      <Circle cx={centerX} cy={centerY} r={BODY_RADIUS} color={COLORS.player} />
      <Circle cx={wingLeftX} cy={wingY} r={WING_RADIUS} color={COLORS.player} />
      <Circle cx={wingRightX} cy={wingY} r={WING_RADIUS} color={COLORS.player} />
    </Group>
  );
}
