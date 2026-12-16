
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { Colors } from '@/constants/colors';

import {
  FontFamily,
  FontSize,
  Radius,
  Sizes,
  Spacing,
} from '@/constants/theme';

import type { Essential } from '@/types/essential';

// 1. Component properties

interface EssentialItemProps {
  essential: Essential;
  completed: boolean;
  onToggle: () => void;
  disabled?: boolean;
}

// 2. Component function

export default function EssentialItem({
  essential,
  completed,
  onToggle,
  disabled = false,
}: EssentialItemProps) {

  return (
    <Pressable
      style={({ pressed }) => [
        styles.container,
        completed && styles.completedContainer,
        disabled && styles.disabledContainer,
        pressed && !disabled &&
          styles.pressedContainer,
      ]}
      onPress={() => {

        if (disabled) return;

        onToggle();

      }}
      disabled={disabled}
      accessibilityRole="checkbox"
      accessibilityLabel={essential.title}
      accessibilityState={{
        checked: completed,
        disabled,
      }}
    >

      {/* Essential activity icon */}

      <View style={styles.iconContainer}>

        <Ionicons
          name={
            essential.icon as keyof typeof Ionicons.glyphMap
          }
          size={22}
          color={Colors.primary}
        />

      </View>

      {/* Essential activity title */}

      <Text
        style={[
          styles.title,
          completed && styles.completedTitle,
        ]}
      >
        {essential.title}
      </Text>

      {/* Completion checkbox */}

      <Ionicons
        name={
          completed
            ? 'checkmark-circle'
            : 'ellipse-outline'
        }
        size={26}
        color={
          completed
            ? Colors.primary
            : Colors.textSecondary
        }
      />

    </Pressable>
  );
}

// 3. Component styling

const styles = StyleSheet.create({

  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
    minHeight: Sizes.minTouchTarget,
  },

  // Completed state

  completedContainer: {
    backgroundColor: Colors.card,
    borderColor: Colors.secondary,
  },

  // Disabled state for past and future dates

  disabledContainer: {
    borderColor: Colors.border,
  },

  // Essential activity icon

  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: Radius.md,
    backgroundColor: Colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },

  // Essential activity title

  title: {
    flex: 1,
    fontFamily: FontFamily.semibold,
    fontSize: FontSize.body,
    color: Colors.text,
    marginRight: Spacing.sm,
    lineHeight: 24,
  },

  completedTitle: {
    color: Colors.textSecondary,
    textDecorationLine: 'line-through',
  },

  // Interaction feedback

  pressedContainer: {
    opacity: 0.7,
  },

});
