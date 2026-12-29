import React from "react";
import { LayoutChangeEvent, StyleSheet, Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Canvas, Circle, Group, select } from "@shopify/react-native-skia";
import { useDerivedValue, useFrameCallback, useSharedValue } from "react-native-reanimated";
import type { SharedValue } from "react-native-reanimated";

const COLORS = {
  background: "#0B0F1A",
  bullet: "#FF4D8D",
  ship: "#3DF2FF",
  white: "#EAF2FF",
};

const BULLET_COUNT = 200;
const BULLET_RADIUS = 3;
const WORLD_WIDTH = 360;
const WORLD_HEIGHT = 640;

// Build the stress-scene layout once; the frame callback only mutates shared values.
const bulletPositions = Array.from({ length: BULLET_COUNT }, (_, index) => ({
  x: 12 + ((index * 47) % 336),
  y: 40 + ((index * 83) % 560),
}));

function StressBullet({ x, y, shift }: { x: number; y: number; shift: { value: number } }) {
  const animatedY = useDerivedValue(() => (y + shift.value) % WORLD_HEIGHT);
  return <Circle cx={x} cy={animatedY} r={BULLET_RADIUS} color={COLORS.bullet} />;
}

function DraggableShip({ position }: { position: SharedValue<{ x: number; y: number }> }) {
  const x = select(position, "x");
  const y = select(position, "y");
  const noseY = useDerivedValue(() => position.value.y - 15);
  const leftX = useDerivedValue(() => position.value.x - 11);
  const rightX = useDerivedValue(() => position.value.x + 11);
  const engineY = useDerivedValue(() => position.value.y + 9);

  return (
    <>
      <Circle cx={x} cy={y} r={9} color={COLORS.ship} />
      <Circle cx={x} cy={noseY} r={4} color={COLORS.ship} />
      <Circle cx={leftX} cy={engineY} r={3} color={COLORS.ship} />
      <Circle cx={rightX} cy={engineY} r={3} color={COLORS.ship} />
    </>
  );
}

export default function App() {
  const ship = useSharedValue({ x: WORLD_WIDTH / 2, y: WORLD_HEIGHT - 70 });
  const bulletShift = useSharedValue(0);
  const fieldWidth = useSharedValue(1);
  const fieldHeight = useSharedValue(1);

  useFrameCallback((frame) => {
    "worklet";
    const delta = Math.min(frame.timeSincePreviousFrame ?? 0, 50);
    bulletShift.value = (bulletShift.value + delta * 0.07) % WORLD_HEIGHT;
  });

  const moveShip = (event: LayoutChangeEvent | { nativeEvent: { locationX: number; locationY: number } }) => {
    const touch = event.nativeEvent as { locationX: number; locationY: number };
    ship.value = {
      x: Math.max(18, Math.min(WORLD_WIDTH - 18, touch.locationX * WORLD_WIDTH / fieldWidth.value)),
      y: Math.max(28, Math.min(WORLD_HEIGHT - 24, touch.locationY * WORLD_HEIGHT / fieldHeight.value)),
    };
  };
  const measureField = (event: LayoutChangeEvent) => {
    fieldWidth.value = event.nativeEvent.layout.width;
    fieldHeight.value = event.nativeEvent.layout.height;
  };

  return (
    <GestureHandlerRootView style={styles.root}>
      <View
        style={styles.playfield}
        onLayout={measureField}
        onTouchStart={moveShip}
        onTouchMove={moveShip}
      >
        <Canvas style={StyleSheet.absoluteFill}>
          <Group>
            {bulletPositions.map((bullet, index) => (
            <StressBullet key={index} x={bullet.x} y={bullet.y} shift={bulletShift} />
            ))}
          </Group>
          <DraggableShip position={ship} />
        </Canvas>
        <Text style={styles.title}>HULLBREAKER</Text>
        <Text style={styles.instructions}>DRAG TO MOVE · 200 BULLET SPIKE</Text>
      </View>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, justifyContent: "center", backgroundColor: COLORS.background },
  playfield: { width: "100%", aspectRatio: WORLD_WIDTH / WORLD_HEIGHT, alignSelf: "center", backgroundColor: COLORS.background },
  title: { position: "absolute", top: 24, alignSelf: "center", color: COLORS.white, fontSize: 16, letterSpacing: 3, fontWeight: "700" },
  instructions: { position: "absolute", bottom: 32, alignSelf: "center", color: COLORS.white, fontSize: 11, letterSpacing: 1 },
});
