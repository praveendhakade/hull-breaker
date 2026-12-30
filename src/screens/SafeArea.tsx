import type { ReactNode } from 'react';
import { Platform, SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import { ANDROID_BOTTOM_SAFE_INSET } from '../config/layoutConfig';
import { COLORS } from '../theme';

export function SafeArea({ children }: { children: ReactNode }) {
  if (Platform.OS === 'ios') {
    return <SafeAreaView style={styles.root}>{children}</SafeAreaView>;
  }
  const paddingTop = StatusBar.currentHeight ?? 0;
  return (
    <SafeAreaView style={[styles.root, { paddingTop, paddingBottom: ANDROID_BOTTOM_SAFE_INSET }]}>
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.background },
});
