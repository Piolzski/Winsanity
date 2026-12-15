
import { useEffect, useState } from 'react';

import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Redirect } from 'expo-router';

// Storage service
import { isOnboardingCompleted } from '@/services/storage';

// Shared colors
import { Colors } from '@/constants/colors';

// Shared theme
import {
  FontFamily,
  FontSize,
  Spacing,
} from '@/constants/theme';

export default function Index() {

  // State management
  const [isLoading, setIsLoading] = useState(true);

  const [hasCompletedOnboarding, setHasCompletedOnboarding] =
    useState(false);

  // Check saved onboarding status
  useEffect(() => {

    async function checkOnboarding() {

      try {

        const completed = await isOnboardingCompleted();

        setHasCompletedOnboarding(completed);

      } catch (error) {

        console.error('Error checking onboarding:', error);

      } finally {

        setIsLoading(false);

      }
    }

    checkOnboarding();

  }, []);

  // Loading screen
  if (isLoading) {
    return (
      <View style={styles.container}>

        <ActivityIndicator
          size="large"
          color={Colors.primary}
        />

        <Text style={styles.loadingText}>
          Loading Winsanity...
        </Text>

      </View>
    );
  }

  // Returning user
  if (hasCompletedOnboarding) {
    return <Redirect href="/Dashboard" />;
  }

  // First-time or reset user
  return <Redirect href="/onboarding/welcome" />;
}

// Screen styling
const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },

  loadingText: {
    marginTop: Spacing.md,
    fontFamily: FontFamily.regular,
    fontSize: FontSize.body,
    color: Colors.textSecondary,
  },

});
