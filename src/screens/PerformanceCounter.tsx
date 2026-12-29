import { TextInput, type TextInputProps } from 'react-native';
import Animated, { useAnimatedProps, type SharedValue } from 'react-native-reanimated';
import { COLORS } from '../theme';

type AnimatedCounterProps = TextInputProps & { text?: string };
const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

export function PerformanceCounter({
  fps,
  bulletCount,
}: {
  fps: SharedValue<number>;
  bulletCount: SharedValue<number>;
}) {
  const counterProps = useAnimatedProps<AnimatedCounterProps>(() => {
    const text = `FPS ${fps.value}  ·  BULLETS ${bulletCount.value}`;
    return { text, defaultValue: text };
  });

  return (
    <AnimatedTextInput
      animatedProps={counterProps}
      defaultValue="FPS 0  ·  BULLETS 0"
      editable={false}
      underlineColorAndroid="transparent"
      style={{ color: COLORS.text, fontSize: 14, padding: 0, includeFontPadding: false }}
    />
  );
}
