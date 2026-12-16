
import { Colors } from '@/constants/colors';

import {
  FontFamily,
  FontSize,
  Radius,
  Spacing,
} from '@/constants/theme';

import {
  StyleSheet,
  Text,
  View,
} from 'react-native';

// 1. Component properties

type ProgressCardProps = {
  completedCount: number;
  totalCount: number;
};

// 2. Component function

export default function ProgressCard({
  completedCount,
  totalCount,
}: ProgressCardProps) {

  // Calculate daily progress

  const progress =
    totalCount > 0
      ? Math.min(1, Math.max(0, completedCount / totalCount))
      : 0;

  // Generate encouraging messages

  function getMessage(): string {

    if (totalCount === 0) {
      return 'Start whenever you feel ready.';
    }

    if (completedCount === 0) {
      return "It's okay to take things slowly.";
    }

    if (completedCount === totalCount) {
      return 'Take a moment to appreciate your progress.';
    }

    return 'Every small step is meaningful.';
  }

  return (
    <View style={styles.container}>

      {/* Card heading */}

      <Text
        style={styles.title}
        accessibilityRole="header"
      >
        Every little step counts.
      </Text>

      {/* Encouraging message */}

      <Text style={styles.subtitle}>
        {getMessage()}
      </Text>

      {/* Progress bar */}

      <View
        style={styles.progressTrack}
        accessibilityRole="progressbar"
        accessibilityLabel="Daily progress"
        accessibilityValue={{
          min: 0,
          max: 100,
          now: Math.round(progress * 100),
        }}
      >

        <View
          style={[
            styles.progressFill,
            { width: `${progress * 100}%` },
          ]}
        />

      </View>

      {/* Completed task counter */}

      <Text style={styles.progressText}>
        {completedCount} of {totalCount} small steps
      </Text>

    </View>
  );
}

// 3. Component styling

const styles = StyleSheet.create({

  container: {
    backgroundColor: Colors.card,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    marginTop: Spacing.md,
  },

  title: {
    fontFamily: FontFamily.semibold,
    fontSize: FontSize.subtitle,
    color: Colors.cardText,
  },

  subtitle: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.small,
    color: Colors.textSecondary,
    marginTop: Spacing.sm,
    lineHeight: 22,
  },

  progressTrack: {
    height: 8,
    backgroundColor: Colors.progressTrack,
    borderRadius: Radius.round,
    marginTop: Spacing.md,
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    backgroundColor: Colors.secondary,
    borderRadius: Radius.round,
  },

  progressText: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.small,
    color: Colors.cardText,
    marginTop: Spacing.sm,
  },

});
