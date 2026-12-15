
import { useEffect, useRef, useState } from 'react';

import {
    ActivityIndicator,
    Alert,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import {
    useLocalSearchParams,
    useRouter,
} from 'expo-router';

import { SafeAreaView } from 'react-native-safe-area-context';

// Components
import PrimaryButton from '@/components/PrimaryButton';

// Custom hooks
import { useEssentials } from '@/hooks/useEssentials';

// Storage service
import { saveUserProfile } from '@/services/storage';

// Shared colors
import { Colors } from '@/constants/colors';

export default function DailyEssentialsScreen() {

  // 1. Navigation

  const router = useRouter();

  // 2. Retrieve onboarding information

  const { name, goals } = useLocalSearchParams<{
    name: string;
    goals: string;
  }>();

  // 3. Daily essentials management

  const {
    allEssentials,
    enabledEssentials,
    isLoaded,
    error,
    updateEssentialPreferences,
  } = useEssentials();

  // 4. Local screen states

  const [selectedIds, setSelectedIds] =
    useState<string[]>([]);

  const [isSaving, setIsSaving] = useState(false);

  const hasInitialized = useRef(false);

  const savingInProgress = useRef(false);

  // 5. Initialize selected essentials

  useEffect(() => {

    if (!isLoaded || hasInitialized.current) {
      return;
    }

    setSelectedIds(
      enabledEssentials.map(
        (essential) => essential.id
      )
    );

    hasInitialized.current = true;

  }, [isLoaded, enabledEssentials]);

  // 6. Toggle selected activity

  function toggleEssential(essentialId: string) {

    if (savingInProgress.current) return;

    setSelectedIds((previous) =>
      previous.includes(essentialId)
        ? previous.filter(
            (id) => id !== essentialId
          )
        : [...previous, essentialId]
    );
  }

  // 7. Complete onboarding

  async function completeOnboarding(
    skipCustomization = false
  ) {

    if (
      savingInProgress.current ||
      !isLoaded ||
      error
    ) {
      return;
    }

    if (!name?.trim()) {

      Alert.alert(
        'Preferred name required',
        'Please go back and enter your preferred name.'
      );

      return;
    }

    savingInProgress.current = true;
    setIsSaving(true);

    try {

      // Retrieve selected personal goals

      const parsedGoals: unknown = JSON.parse(
        goals || '[]'
      );

      if (
        !Array.isArray(parsedGoals) ||
        !parsedGoals.every(
          (goal) => typeof goal === 'string'
        )
      ) {
        throw new Error('Invalid personal goals.');
      }

      // Save customized essentials
      // Skip keeps the existing default preferences

      if (!skipCustomization) {

        await updateEssentialPreferences(
          selectedIds
        );

      }

      // Save completed user profile

      await saveUserProfile({
        name: name.trim(),
        goals: parsedGoals,
        onboardingCompleted: true,
      });

      // Navigate to Dashboard

      router.replace('/Dashboard');

    } catch (error) {

      console.error(
        'Error completing onboarding:',
        error
      );

      Alert.alert(
        'Something went wrong',
        'Unable to complete your setup. Please try again.'
      );

    } finally {

      savingInProgress.current = false;
      setIsSaving(false);

    }
  }

  // 8. Main screen

  return (
    <SafeAreaView style={styles.container}>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >

        {/* Back button */}

        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
          disabled={isSaving}
        >
          <Text style={styles.backText}>
            ← Back
          </Text>
        </Pressable>

        {/* Progress indicator */}

        <View style={styles.progressContainer}>

          <View style={styles.progressActive} />
          <View style={styles.progressActive} />
          <View style={styles.progressActive} />

        </View>

        {/* Screen header */}

        <Text style={styles.stepLabel}>
          Final step
        </Text>

        <Text style={styles.title}>
          Let's take care of you.
        </Text>

        <Text style={styles.subtitle}>
          Taking care of yourself doesn't have to be
          complicated. Choose the small daily activities
          that feel right for you.
        </Text>

        {/* Loading and error states */}

        {error ? (

          <Text style={styles.errorText}>
            {error}
          </Text>

        ) : !isLoaded ? (

          <ActivityIndicator
            size="small"
            color={Colors.primary}
          />

        ) : (

          <>

            {/* Essential activity options */}

            <View style={styles.essentialsContainer}>

              {allEssentials.map((essential) => {

                const isSelected =
                  selectedIds.includes(essential.id);

                return (

                  <Pressable
                    key={essential.id}
                    accessibilityRole="checkbox"
                    accessibilityState={{
                      checked: isSelected,
                      disabled: isSaving,
                    }}
                    disabled={isSaving}
                    onPress={() =>
                      toggleEssential(essential.id)
                    }
                    style={[
                      styles.essentialCard,
                      isSelected &&
                        styles.essentialCardSelected,
                    ]}
                  >

                    <Text
                      style={[
                        styles.essentialText,
                        isSelected &&
                          styles.essentialTextSelected,
                      ]}
                    >
                      {essential.title}
                    </Text>

                    <View
                      style={[
                        styles.checkbox,
                        isSelected &&
                          styles.checkboxSelected,
                      ]}
                    >

                      {isSelected && (
                        <Text style={styles.checkmark}>
                          ✓
                        </Text>
                      )}

                    </View>

                  </Pressable>

                );
              })}

            </View>

            {/* Selection counter */}

            <Text style={styles.selectionCounter}>
              {selectedIds.length} of {allEssentials.length}
              {' '}activities selected
            </Text>

            {/* Gentle reminder */}

            <View style={styles.reminderContainer}>

              <Text style={styles.reminderText}>
                These activities are completely optional.
                Every small step matters, and it's okay
                to go at your own pace.
              </Text>

            </View>

          </>

        )}

      </ScrollView>

      {/* Footer */}

      <View style={styles.footer}>

        <PrimaryButton
          title="Start my journey"
          onPress={() => completeOnboarding(false)}
          loading={isSaving}
          disabled={
            isSaving ||
            !isLoaded ||
            Boolean(error)
          }
        />

        {/* Skip customization */}

        <Pressable
          style={styles.skipButton}
          disabled={
            isSaving ||
            !isLoaded ||
            Boolean(error)
          }
          onPress={() => completeOnboarding(true)}
        >

          <Text style={styles.skipText}>
            Skip for now
          </Text>

        </Pressable>

        <Text style={styles.footerText}>
          You can always change your preferences
          in Settings.
        </Text>

      </View>

    </SafeAreaView>
  );
}

// Screen-level styling

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F7F6F0',
  },

  content: {
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 24,
  },

  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 24,
  },

  backText: {
    fontSize: 16,
    fontFamily: 'Nunito_500Medium',
    color: '#526E58',
  },

  progressContainer: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 28,
  },

  progressActive: {
    flex: 1,
    height: 4,
    backgroundColor: '#526E58',
    borderRadius: 10,
  },

  stepLabel: {
    fontSize: 13,
    fontFamily: 'Nunito_600SemiBold',
    color: '#526E58',
    marginBottom: 8,
  },

  title: {
    fontSize: 28,
    fontFamily: 'Nunito_700Bold',
    color: '#34483B',
    marginBottom: 12,
    lineHeight: 36,
  },

  subtitle: {
    fontSize: 16,
    fontFamily: 'Nunito_400Regular',
    color: '#687369',
    lineHeight: 24,
    marginBottom: 28,
  },

  essentialsContainer: {
    gap: 12,
  },

  essentialCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DDDFD8',
    borderRadius: 14,
    padding: 16,
    minHeight: 64,
  },

  essentialCardSelected: {
    backgroundColor: '#E3EBDD',
    borderColor: '#6E8C71',
  },

  essentialText: {
    flex: 1,
    fontSize: 15,
    fontFamily: 'Nunito_500Medium',
    color: '#34483B',
    marginRight: 12,
  },

  essentialTextSelected: {
    fontFamily: 'Nunito_600SemiBold',
  },

  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#9CA99C',
    alignItems: 'center',
    justifyContent: 'center',
  },

  checkboxSelected: {
    backgroundColor: '#526E58',
    borderColor: '#526E58',
  },

  checkmark: {
    color: '#FFFFFF',
    fontSize: 15,
    fontFamily: 'Nunito_700Bold',
  },

  selectionCounter: {
    fontSize: 13,
    fontFamily: 'Nunito_600SemiBold',
    color: '#526E58',
    textAlign: 'center',
    marginTop: 16,
  },

  reminderContainer: {
    backgroundColor: '#E3EBDD',
    borderRadius: 14,
    padding: 16,
    marginTop: 20,
  },

  reminderText: {
    fontSize: 13,
    fontFamily: 'Nunito_400Regular',
    color: '#526E58',
    lineHeight: 20,
    textAlign: 'center',
  },

  errorText: {
    fontSize: 14,
    color: Colors.error,
    textAlign: 'center',
  },

  footer: {
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 16,
  },

  skipButton: {
    alignItems: 'center',
    paddingVertical: 14,
  },

  skipText: {
    fontSize: 14,
    fontFamily: 'Nunito_600SemiBold',
    color: '#687369',
  },

  footerText: {
    fontSize: 12,
    fontFamily: 'Nunito_400Regular',
    color: '#687369',
    textAlign: 'center',
  },

});
