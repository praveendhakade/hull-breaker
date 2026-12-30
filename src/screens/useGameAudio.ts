import { useEffect } from 'react';
import { initSoundManager, setSoundMuted } from '../audio/soundManager';

export function useGameAudio(muted: boolean): void {
  useEffect(() => {
    initSoundManager();
  }, []);

  useEffect(() => {
    setSoundMuted(muted);
  }, [muted]);
}
