import React from "react";
import {
  StyleSheet,
  TextInput,
  View,
  useWindowDimensions,
  type TextInputProps,
} from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Canvas, Circle, Group } from "@shopify/react-native-skia";
import Animated, {
  useAnimatedProps,
  useDerivedValue,
  useFrameCallback,
  useSharedValue,
} from "react-native-reanimated";
import type { SharedValue } from "react-native-reanimated";
import { advanceFixedStep } from "./src/game/loop";
import { createInitialState, GameState, WORLD_HEIGHT, WORLD_WIDTH } from "./src/game/state";

const COLORS = {
  background: "#0B0F1A",
  bullet: "#FF4D8D",
  ship: "#3DF2FF",
  text: "#EAF2FF",
};

const BULLET_RADIUS = 3;

type AnimatedCounterProps = TextInputProps & { text?: string };
const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

function BulletSprite({ state, index }: { state: SharedValue<GameState>; index: number }) {
  const x = useDerivedValue(() => state.value.bullets.x[index]);
  const y = useDerivedValue(() => state.value.bullets.y[index]);
  return <Circle cx={x} cy={y} r={BULLET_RADIUS} color={COLORS.bullet} />;
}

function PlayerShip({ state }: { state: SharedValue<GameState> }) {
  const centerX = useDerivedValue(() => state.value.playerX);
  const centerY = useDerivedValue(() => state.value.playerY);
  const noseY = useDerivedValue(() => state.value.playerY - 17);
  const wingLeftX = useDerivedValue(() => state.value.playerX - 13);
  const wingRightX = useDerivedValue(() => state.value.playerX + 13);
  const wingY = useDerivedValue(() => state.value.playerY + 13);

  return (
    <>
      <Circle cx={centerX} cy={noseY} r={5} color={COLORS.ship} />
      <Circle cx={centerX} cy={centerY} r={9} color={COLORS.ship} />
      <Circle cx={wingLeftX} cy={wingY} r={4} color={COLORS.ship} />
      <Circle cx={wingRightX} cy={wingY} r={4} color={COLORS.ship} />
    </>
  );
}

export default function App() {
  const { width, height } = useWindowDimensions();
  const state = useSharedValue<GameState>(createInitialState);
  const targetPlayerX = useSharedValue(WORLD_WIDTH / 2);
  const targetPlayerY = useSharedValue(WORLD_HEIGHT - 78);
  const displayedFps = useSharedValue(0);
  const displayedBulletCount = useSharedValue(200);
  const lastStatsVersion = useSharedValue(0);

  useFrameCallback((frame) => {
    "worklet";
    const observedDelta = frame.timeSincePreviousFrame ?? 0;
    state.value.frameDeltaMs = Math.min(observedDelta, 50);
    state.value.observedFrameDeltaMs = observedDelta;
    state.value.playerX = targetPlayerX.value;
    state.value.playerY = targetPlayerY.value;
    state.modify(advanceFixedStep, true);

    if (state.value.statsVersion !== lastStatsVersion.value) {
      displayedFps.value = state.value.fps;
      displayedBulletCount.value = state.value.bullets.activeCount;
      lastStatsVersion.value = state.value.statsVersion;
    }
  });

  const counterProps = useAnimatedProps<AnimatedCounterProps>(() => {
    const text = `FPS ${displayedFps.value}  ·  BULLETS ${displayedBulletCount.value}`;
    return { text, defaultValue: text };
  });

  const movePlayer = (event: {
    nativeEvent: { locationX: number; locationY: number };
  }) => {
    const x = (event.nativeEvent.locationX * WORLD_WIDTH) / width;
    const y = ((event.nativeEvent.locationY - 26) * WORLD_HEIGHT) / height;
    targetPlayerX.value = Math.max(18, Math.min(WORLD_WIDTH - 18, x));
    targetPlayerY.value = Math.max(25, Math.min(WORLD_HEIGHT - 24, y));
  };

  return (
    <GestureHandlerRootView style={styles.root}>
      <View
        style={styles.playfield}
        onTouchStart={movePlayer}
        onTouchMove={movePlayer}
      >
        <Canvas style={StyleSheet.absoluteFill}>
          <Group transform={[{ scaleX: width / WORLD_WIDTH }, { scaleY: height / WORLD_HEIGHT }]}>
            {Array.from({ length: 300 }, (_, index) => (
              <BulletSprite key={index} state={state} index={index} />
            ))}
            <PlayerShip state={state} />
          </Group>
        </Canvas>
        <AnimatedTextInput
          animatedProps={counterProps}
          defaultValue="FPS 0  ·  BULLETS 200"
          editable={false}
          underlineColorAndroid="transparent"
          style={styles.counter}
        />
        <Animated.Text style={styles.title}>HULLBREAKER</Animated.Text>
        <Animated.Text style={styles.instructions}>DRAG TO MOVE · 200 BULLET SPIKE</Animated.Text>
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.background },
  playfield: { flex: 1, backgroundColor: COLORS.background },
  counter: {
    position: "absolute",
    top: 52,
    left: 18,
    color: COLORS.text,
    fontSize: 14,
    padding: 0,
    includeFontPadding: false,
  },
  title: {
    position: "absolute",
    top: 20,
    alignSelf: "center",
    color: COLORS.text,
    fontSize: 16,
    letterSpacing: 3,
    fontWeight: "700",
  },
  instructions: {
    position: "absolute",
    bottom: 28,
    alignSelf: "center",
    color: COLORS.text,
    fontSize: 11,
    letterSpacing: 1,
  },
});
