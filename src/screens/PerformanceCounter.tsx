import { TextInput, type TextInputProps } from 'react-native';
import Animated, { useAnimatedProps, type SharedValue } from 'react-native-reanimated';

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
      defaultValue="FPS 0  ·  BULLETS 200"
      editable={false}
      underlineColorAndroid="transparent"
      style={{ color: '#EAF2FF', fontSize: 14, padding: 0, includeFontPadding: false }}
    />
  );
}
