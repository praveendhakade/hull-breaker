import { useCallback, useMemo, useState } from 'react';
import { useWindowDimensions, type LayoutChangeEvent } from 'react-native';
import { computePlayfieldLayout, type PlayfieldLayout } from '../render/playfieldLayout';

export function usePlayfieldLayout(): {
  layout: PlayfieldLayout;
  handleLayout: (event: LayoutChangeEvent) => void;
} {
  const window = useWindowDimensions();
  const [size, setSize] = useState(() => ({ width: window.width, height: window.height }));
  const layout = useMemo(() => computePlayfieldLayout(size.width, size.height), [size]);

  const handleLayout = useCallback((event: LayoutChangeEvent) => {
    const { width, height } = event.nativeEvent.layout;
    setSize((previous) =>
      previous.width === width && previous.height === height ? previous : { width, height },
    );
  }, []);

  return { layout, handleLayout };
}
