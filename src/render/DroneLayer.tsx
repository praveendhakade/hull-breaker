import type { SharedValue } from 'react-native-reanimated';
import { MAX_DRONES } from '../config/droneConfig';
import type { GameState } from '../game/state';
import { DroneSprite } from './DroneSprite';

const DRONE_INDICES = Array.from({ length: MAX_DRONES }, (_, index) => index);

export function DroneLayer({ state }: { state: SharedValue<GameState> }) {
  return (
    <>
      {DRONE_INDICES.map((index) => (
        <DroneSprite key={index} state={state} index={index} />
      ))}
    </>
  );
}
