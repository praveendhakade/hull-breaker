import { useCallback, useState } from 'react';
import type { RunPhase } from '../game/runProgression';
import { useAndroidBack } from './useAndroidBack';
import { usePauseOnBackground } from './usePauseOnBackground';

export function useRunPauseControl(phase: RunPhase, onMenu: () => void) {
  const [paused, setPaused] = useState(false);
  const pause = useCallback(() => setPaused(true), []);
  const resume = useCallback(() => setPaused(false), []);

  const pauseOnBackground = useCallback(() => {
    if (phase === 'fight') setPaused(true);
  }, [phase]);
  usePauseOnBackground(pauseOnBackground);

  const handleAndroidBack = useCallback(() => {
    if (phase === 'fight' && !paused) {
      setPaused(true);
      return true;
    }
    if (phase === 'fight' && paused) {
      onMenu();
      return true;
    }
    onMenu();
    return true;
  }, [onMenu, paused, phase]);
  useAndroidBack(handleAndroidBack);

  return { paused, pause, resume };
}
