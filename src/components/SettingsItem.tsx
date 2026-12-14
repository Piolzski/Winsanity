import {
    Pressable,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { Colors } from '@/constants/colors';

// Component properties

interface SettingsItemProps {
  title: string;
  description?: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  destructive?: boolean;
}

// Reusable settings item

export default function SettingsItem({
  title,
  description,
  icon,
  onPress,
  destructive = false,
}: SettingsItemProps) {

  const itemColor = destructive
    ? Colors.error
    : Colors.text;

  return (

    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.container,
        pressed && styles.pressed,
      ]}
    >

      {/* Settings icon */}

      <View style={styles.iconContainer}>

        <Ionicons
          name={icon}
          size={22}
          color={
            destructive
              ? Colors.error
              : Colors.primary
          }
        />

      </View>

      {/* Settings information */}

      <View style={styles.textContainer}>

        <Text
          style={[
            styles.title,
            { color: itemColor },
          ]}
        >
          {title}
        </Text>

        {description && (
          <Text style={styles.description}>
            {description}
          </Text>
        )}

      </View>

      {/* Navigation indicator */}

      <Ionicons
        name="chevron-forward-outline"
        size={18}
        color={Colors.textMuted}
      />

    </Pressable>

  );
}

// Component styling

const styles = StyleSheet.create({

  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    gap: 12,
    minHeight: 64,
  },

  pressed: {
    opacity: 0.6,
  },

  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },

  textContainer: {
    flex: 1,
    gap: 4,
  },

  title: {
    fontSize: 15,
    fontWeight: '500',
  },

  description: {
    fontSize: 12,
    color: Colors.textMuted,
    lineHeight: 18,
  },

});