import { useEffect, useState } from 'react';

import {
  ActivityIndicator,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Redirect } from 'expo-router';

import { isOnboardingCompleted } from '@/services/storage';

import { Colors } from '@/constants/colors';

import {
  FontFamily,
  FontSize,
  Spacing,
} from '@/constants/theme';

// Component function
export default function Index() {

  // State management
  const [isLoading, setIsLoading] = useState(true);

  const [hasCompletedOnboarding, setHasCompletedOnboarding] =
    useState(false);

  // Check saved onboarding status
  useEffect(() => {

    const checkOnboarding = async () => {
      try {
        const completed = await isOnboardingCompleted();

        setHasCompletedOnboarding(completed);

      } catch (error) {
        console.error('Error checking onboarding:', error);

      } finally {
        setIsLoading(false);
      }
    };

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

  // First-time user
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