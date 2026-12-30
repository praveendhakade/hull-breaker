import type { ReactNode } from 'react';
import { Platform, StatusBar, StyleSheet, View } from 'react-native';
import {
  ANDROID_BOTTOM_SAFE_INSET,
  IOS_BOTTOM_SAFE_INSET,
  IOS_TOP_SAFE_INSET,
} from '../config/layoutConfig';
import { COLORS } from '../theme';

export function SafeArea({ children }: { children: ReactNode }) {
  const isIOS = Platform.OS === 'ios';
  const paddingTop = isIOS ? IOS_TOP_SAFE_INSET : (StatusBar.currentHeight ?? 0);
  const paddingBottom = isIOS ? IOS_BOTTOM_SAFE_INSET : ANDROID_BOTTOM_SAFE_INSET;

  return <View style={[styles.root, { paddingTop, paddingBottom }]}>{children}</View>;
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.background },
});
