import type { SharedValue } from 'react-native-reanimated';
import { MAX_PARTICLES } from '../config/juiceConfig';
import type { GameState } from '../game/state';
import { ParticleSprite } from './ParticleSprite';

const PARTICLE_INDICES = Array.from({ length: MAX_PARTICLES }, (_, index) => index);

export function ParticleLayer({ state }: { state: SharedValue<GameState> }) {
  return (
    <>
      {PARTICLE_INDICES.map((index) => (
        <ParticleSprite key={index} state={state} index={index} />
      ))}
    </>
  );
}
