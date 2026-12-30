import { useEffect } from 'react';
import { AppState } from 'react-native';

export function usePauseOnBackground(onBackground: () => void): void {
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextState) => {
      if (nextState !== 'active') onBackground();
    });
    return () => subscription.remove();
  }, [onBackground]);
}
