import { TUNING } from '../config/tuningConfig';
import type { SharedValue } from 'react-native-reanimated';
import type { GameState } from '../game/state';
import { DroneSprite } from './DroneSprite';

const DRONE_INDICES = Array.from({ length: TUNING.drones.max }, (_, index) => index);

export function DroneLayer({ state }: { state: SharedValue<GameState> }) {
  return (
    <>
      {DRONE_INDICES.map((index) => (
        <DroneSprite key={index} state={state} index={index} />
      ))}
    </>
  );
}
