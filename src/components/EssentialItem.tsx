import {
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { Colors } from '@/constants/colors';

import type { Essential } from '@/types/essential';

// Component properties

interface EssentialItemProps {
  essential: Essential;
  completed: boolean;
  onToggle: () => void;
  disabled?: boolean;
}

export default function EssentialItem({
  essential,
  completed,
  onToggle,
  disabled = false,
}: EssentialItemProps) {

  return (
    <TouchableOpacity
      style={[
        styles.container,
        completed && styles.completedContainer,
        disabled && styles.disabledContainer,
      ]}
      onPress={onToggle}
      disabled={disabled}
      activeOpacity={0.7}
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

    </TouchableOpacity>
  );
}

// Component styling

const styles = StyleSheet.create({

  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },

  completedContainer: {
    backgroundColor: '#F0F7F1',
    borderColor: Colors.primary,
  },

  disabledContainer: {
    opacity: 0.6,
  },

  iconContainer: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: '#EDF4EE',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  title: {
    flex: 1,
    fontSize: 15,
    fontFamily: 'Nunito_600SemiBold',
    color: Colors.text,
    marginRight: 10,
  },

  completedTitle: {
    color: Colors.textSecondary,
    textDecorationLine: 'line-through',
  },

});