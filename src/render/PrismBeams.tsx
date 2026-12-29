import type { SharedValue } from 'react-native-reanimated';
import { MAX_BEAM_COUNT } from '../config/patternConfig';
import type { GameState } from '../game/state';
import { BeamColumn } from './BeamColumn';

const BEAM_INDICES = Array.from({ length: MAX_BEAM_COUNT }, (_, index) => index);

export function PrismBeams({ state }: { state: SharedValue<GameState> }) {
  return (
    <>
      {BEAM_INDICES.map((index) => (
        <BeamColumn key={index} state={state} index={index} />
      ))}
    </>
  );
}
