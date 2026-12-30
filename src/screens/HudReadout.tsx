import { TUNING } from '../config/tuningConfig';
import { StyleSheet, TextInput, type TextInputProps } from 'react-native';
import Animated, { useAnimatedProps, type SharedValue } from 'react-native-reanimated';
import type { GameState } from '../game/state';
import { formatRunTime } from '../render/formatRunTime';
import { COLORS } from '../theme';

type AnimatedCounterProps = TextInputProps & { text?: string };
const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

export function HudReadout({ state }: { state: SharedValue<GameState> }) {
  const animatedProps = useAnimatedProps<AnimatedCounterProps>(() => {
    const value = state.value;
    const shield = value.shieldCharges > 0 ? `  SH ${value.shieldCharges}` : '';
    const text = `HP ${value.playerHp}/${TUNING.player.maxHp}${shield}  TIME ${formatRunTime(value.runTimeMs)}`;
    return { text, defaultValue: text };
  });

  return (
    <AnimatedTextInput
      animatedProps={animatedProps}
      defaultValue={`HP ${TUNING.player.maxHp}/${TUNING.player.maxHp}  TIME 0:00`}
      editable={false}
      underlineColorAndroid="transparent"
      style={styles.readout}
    />
  );
}

const styles = StyleSheet.create({
  readout: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: '600',
    padding: 0,
    includeFontPadding: false,
  },
});
