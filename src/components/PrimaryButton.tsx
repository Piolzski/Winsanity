
import {
    ActivityIndicator,
    Pressable,
    StyleSheet,
    Text,
} from 'react-native';

import { Colors } from '@/constants/colors';

import {
    FontFamily,
    FontSize,
    Radius,
    Sizes,
    Spacing,
} from '@/constants/theme';

// Component properties
interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
}

// Component function
export default function PrimaryButton({
  title,
  onPress,
  disabled = false,
  loading = false,
}: PrimaryButtonProps) {

  const isDisabled = disabled || loading;

  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
        isDisabled && styles.disabled,
      ]}
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{
        disabled: isDisabled,
        busy: loading,
      }}
    >
      {loading ? (
        <ActivityIndicator
          size="small"
          color={Colors.white}
        />
      ) : (
        <Text style={styles.buttonText}>
          {title}
        </Text>
      )}
    </Pressable>
  );
}

// Component styling
const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.primary,
    minHeight: Sizes.buttonHeight,
    borderRadius: Radius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },

  pressed: {
    opacity: 0.8,
  },

  disabled: {
    opacity: 0.5,
  },

  buttonText: {
    fontFamily: FontFamily.semibold,
    fontSize: FontSize.body,
    color: Colors.white,
    textAlign: 'center',
  },
});
