
import { Colors } from '@/constants/colors';
import { StyleSheet, Text, View } from 'react-native';

// Component properties
type ProgressCardProps = {
  completedCount: number;
  totalCount: number;
};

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

      <Text style={styles.title}>
        Every little step counts.
      </Text>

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

// Component styling
const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.card,
    borderRadius: 20,
    padding: 20,
    marginTop: 16,
  },

  title: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.cardText,
  },

  subtitle: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginTop: 8,
    lineHeight: 20,
  },

  progressTrack: {
    height: 6,
    backgroundColor: Colors.progressTrack,
    borderRadius: 10,
    marginTop: 20,
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    backgroundColor: Colors.secondary,
    borderRadius: 10,
  },

  progressText: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 10,
  },
});
