import { TUNING } from '../config/tuningConfig';
import type { SharedValue } from 'react-native-reanimated';
import type { GameState } from '../game/state';
import { ParticleSprite } from './ParticleSprite';

const PARTICLE_INDICES = Array.from({ length: TUNING.juice.maxParticles }, (_, index) => index);

export function ParticleLayer({ state }: { state: SharedValue<GameState> }) {
  return (
    <>
      {PARTICLE_INDICES.map((index) => (
        <ParticleSprite key={index} state={state} index={index} />
      ))}
    </>
  );
}
