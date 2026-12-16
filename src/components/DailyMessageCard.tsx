import { StyleSheet, Text, View } from 'react-native';

import { Feather } from '@expo/vector-icons';

import { Colors } from '@/constants/colors';

import {
    FontFamily,
    FontSize,
    Radius,
    Spacing,
} from '@/constants/theme';

// 1. Component props

type DailyMessageCardProps = {
  message: string;
};

// 2. Reusable daily message component

export default function DailyMessageCard({
  message,
}: DailyMessageCardProps) {

  return (
    <View style={styles.container}>

      {/* Card header */}

      <View style={styles.header}>

        <Feather
          name="sun"
          size={20}
          color={Colors.secondary}
        />

        <Text style={styles.title}>
          A gentle reminder
        </Text>

      </View>

      {/* Daily supportive message */}

      <Text style={styles.message}>
        {message}
      </Text>

      <Text style={styles.subtitle}>
        Take today at your own pace.
      </Text>

    </View>
  );
}

// 3. Component styling

const styles = StyleSheet.create({

  container: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    marginTop: Spacing.lg,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },

  title: {
    fontFamily: FontFamily.semibold,
    fontSize: FontSize.small,
    color: Colors.secondary,
  },

  message: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.subtitle,
    color: Colors.primary,
    lineHeight: 28,
  },

  subtitle: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.small,
    color: Colors.textSecondary,
    marginTop: Spacing.sm,
    lineHeight: 22,
  },

});