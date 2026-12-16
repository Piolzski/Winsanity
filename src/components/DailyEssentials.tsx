
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Colors } from '@/constants/colors';

import {
  FontFamily,
  FontSize,
  Radius,
  Spacing,
} from '@/constants/theme';

import type { Essential } from '@/types/essential';

import EssentialItem from '@/components/EssentialItem';

// 1. Component properties

interface DailyEssentialsProps {
  essentials: Essential[];
  isLoaded: boolean;
  isToday: boolean;
  error: string | null;
  completedEssentials: number;
  isEssentialCompleted: (essentialId: string) => boolean;
  onToggle: (essentialId: string) => void;
}

// 2. Component function

export default function DailyEssentials({
  essentials,
  isLoaded,
  isToday,
  error,
  completedEssentials,
  isEssentialCompleted,
  onToggle,
}: DailyEssentialsProps) {

  return (
    <View style={styles.container}>

      {/* Section header */}

      <Text
        style={styles.title}
        accessibilityRole="header"
      >
        Daily Essentials
      </Text>

      <Text style={styles.subtitle}>
        Small steps to take care of yourself.
      </Text>

      {/* Error state */}

      {error ? (

        <View style={styles.errorContainer}>

          <Text
            style={styles.errorText}
            accessibilityRole="alert"
          >
            {error}
          </Text>

        </View>

      ) : !isLoaded ? (

        /* Loading state */

        <View style={styles.loadingContainer}>

          <ActivityIndicator
            size="small"
            color={Colors.primary}
          />

          <Text style={styles.loadingText}>
            Preparing your daily essentials...
          </Text>

        </View>

      ) : essentials.length === 0 ? (

        /* Empty state */

        <View style={styles.emptyContainer}>

          <Text style={styles.emptyTitle}>
            Take things at your own pace.
          </Text>

          <Text style={styles.emptyDescription}>
            Daily essentials are optional. Choose what
            works for you whenever you're ready.
          </Text>

        </View>

      ) : (

        /* Essential activities */

        <>

          {essentials.map((essential) => (

            <EssentialItem
              key={essential.id}
              essential={essential}
              completed={isEssentialCompleted(
                essential.id
              )}
              onToggle={() => {

                if (!isToday) return;

                onToggle(essential.id);

              }}
              disabled={!isToday}
            />

          ))}

          {/* Positive encouragement */}

          <Text style={styles.encouragement}>
            {completedEssentials === 0
              ? 'Every small step matters.'
              : completedEssentials === 1
                ? 'One small win. That matters!'
                : `${completedEssentials} small wins. Be proud of yourself.`}
          </Text>

        </>

      )}

    </View>
  );
}

// 3. Component styling

const styles = StyleSheet.create({

  container: {
    marginTop: Spacing.lg,
    marginBottom: Spacing.lg,
  },

  title: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.subtitle,
    color: Colors.primary,
    marginBottom: Spacing.xs,
  },

  subtitle: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.small,
    color: Colors.textSecondary,
    marginBottom: Spacing.md,
    lineHeight: 22,
  },

  encouragement: {
    fontFamily: FontFamily.semibold,
    fontSize: FontSize.small,
    color: Colors.primary,
    textAlign: 'center',
    marginTop: Spacing.md,
    lineHeight: 22,
  },

  // Empty state

  emptyContainer: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    alignItems: 'center',
  },

  emptyTitle: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.body,
    color: Colors.cardText,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },

  emptyDescription: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.small,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },

  // Loading state

  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.lg,
    gap: Spacing.sm,
  },

  loadingText: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.small,
    color: Colors.textMuted,
    textAlign: 'center',
  },

  // Error state

  errorContainer: {
    borderWidth: 1,
    borderColor: Colors.error,
    borderRadius: Radius.md,
    padding: Spacing.md,
  },

  errorText: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.small,
    color: Colors.error,
    lineHeight: 22,
  },

});
