import { StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../theme';
import { ActionButton } from './ActionButton';

interface PauseScreenProps {
  onResume: () => void;
  onQuit: () => void;
}

export function PauseScreen({ onResume, onQuit }: PauseScreenProps) {
  return (
    <View style={styles.root}>
      <Text style={styles.title}>PAUSED</Text>
      <Text style={styles.subtitle}>Take a breath. The boss will wait.</Text>
      <View style={styles.actions}>
        <ActionButton label="RESUME" onPress={onResume} variant="primary" />
        <ActionButton label="QUIT TO MENU" onPress={onQuit} variant="danger" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
    gap: 14,
    backgroundColor: COLORS.background,
    zIndex: 10,
  },
  title: { color: COLORS.bossAccent, fontSize: 36, fontWeight: '900', letterSpacing: 4 },
  subtitle: { color: COLORS.text, fontSize: 15, opacity: 0.75, textAlign: 'center' },
  actions: { marginTop: 18, gap: 14, width: '100%', maxWidth: 300 },
});
