import { useCallback } from 'react';
import { Pressable, StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native';
import { playSound } from '../audio/soundManager';
import { COLORS } from '../theme';

type ButtonVariant = 'primary' | 'secondary' | 'danger';

interface ActionButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  compact?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function ActionButton({
  label,
  onPress,
  variant = 'secondary',
  compact = false,
  style,
}: ActionButtonProps) {
  const handlePress = useCallback(() => {
    playSound('uiTap');
    onPress();
  }, [onPress]);
  const variantStyle =
    variant === 'primary'
      ? styles.primary
      : variant === 'danger'
        ? styles.danger
        : styles.secondary;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={handlePress}
      style={({ pressed }) => [
        styles.base,
        compact && styles.compact,
        variantStyle,
        style,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.label, compact && styles.compactLabel]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 60,
    minWidth: 220,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    borderWidth: 2,
    paddingHorizontal: 20,
    backgroundColor: COLORS.hudTrack,
  },
  compact: { minHeight: 44, minWidth: 52, paddingHorizontal: 10 },
  primary: { borderColor: COLORS.player },
  secondary: { borderColor: COLORS.bossAccent },
  danger: { borderColor: COLORS.enemyBullet },
  pressed: { opacity: 0.7, transform: [{ scale: 0.98 }] },
  label: { color: COLORS.text, fontSize: 20, fontWeight: '800', letterSpacing: 1.2 },
  compactLabel: { fontSize: 16, letterSpacing: 0.5 },
});
