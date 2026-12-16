
import { Colors } from '@/constants/colors';

import {
  FontFamily,
  FontSize,
  Spacing,
} from '@/constants/theme';

import {
  StyleSheet,
  Text,
  View,
} from 'react-native';

// 1. Header props interface

interface HeaderProps {
  name?: string;
}

// 2. Determine greeting based on local time

const getGreeting = (): string => {
  const hour = new Date().getHours();

  if (hour < 12) {
    return 'Good morning';
  }

  if (hour < 17) {
    return 'Good afternoon';
  }

  return 'Good evening';
};

// 3. Component function

export default function Header({ name }: HeaderProps) {

  const greeting = getGreeting();

  return (
    <View style={styles.container}>

      {/* Brand label */}

      <Text style={styles.label}>
        YOUR DAILY COMPANION
      </Text>

      {/* Application title */}

      <Text
        style={styles.title}
        accessibilityRole="header"
      >
        Winsanity.
      </Text>

      {/* Personalized greeting */}

      <Text style={styles.greeting}>
        {greeting}{name ? `, ${name}` : ''}!
      </Text>

      {/* Supporting message */}

      <Text style={styles.subtitle}>
        One small step at a time.
      </Text>

    </View>
  );
}

// 4. Component styling

const styles = StyleSheet.create({

  container: {
    marginTop: Spacing.md,
  },

  label: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.caption,
    letterSpacing: 1.5,
    color: Colors.textMuted,
  },

  title: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.title,
    color: Colors.primary,
    marginTop: Spacing.sm,
  },

  greeting: {
    fontFamily: FontFamily.semibold,
    fontSize: FontSize.subtitle,
    color: Colors.primary,
    marginTop: Spacing.md,
  },

  subtitle: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.body,
    color: Colors.textMuted,
    marginTop: Spacing.xs,
    lineHeight: 24,
  },

});
