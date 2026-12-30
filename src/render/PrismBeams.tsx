import { TUNING } from '../config/tuningConfig';
import type { SharedValue } from 'react-native-reanimated';
import type { GameState } from '../game/state';
import { BeamColumn } from './BeamColumn';

const BEAM_INDICES = Array.from({ length: TUNING.patterns.maxBeamCount }, (_, index) => index);

export function PrismBeams({ state }: { state: SharedValue<GameState> }) {
  return (
    <>
      {BEAM_INDICES.map((index) => (
        <BeamColumn key={index} state={state} index={index} />
      ))}
    </>
  );
}
