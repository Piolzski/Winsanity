import { useState } from 'react';

import {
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

import { saveUserProfile } from '@/services/storage';

import PrimaryButton from '../../components/PrimaryButton';

// Personalization options
const goals = [
  {
    id: 'routine',
    title: 'Build healthier daily routines',
  },
  {
    id: 'confidence',
    title: 'Improve my self-confidence',
  },
  {
    id: 'comfort',
    title: 'Step outside my comfort zone',
  },
  {
    id: 'wellbeing',
    title: 'Manage overwhelming feelings',
  },
  {
    id: 'productivity',
    title: 'Become more productive',
  },
  {
    id: 'achievements',
    title: 'Celebrate my small achievements',
  },
];

// Component function
export default function PersonalizationScreen() {
  const router = useRouter();

  // Retrieve user information
  const { name } = useLocalSearchParams<{
    name: string;
  }>();

  // State management
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  // Goal selection handler
  const toggleGoal = (goalId: string) => {
    setSelectedGoals((previous) =>
      previous.includes(goalId)
        ? previous.filter((id) => id !== goalId)
        : [...previous, goalId]
    );
  };

  // Save user information and navigate
  const handleContinue = async () => {
    if (isSaving) return;

    if (!name?.trim()) {
      Alert.alert(
        'Preferred name required',
        'Please go back and enter your preferred name.'
      );

      return;
    }

    try {
      setIsSaving(true);

      // Save user profile to AsyncStorage
      await saveUserProfile({
        name: name.trim(),
        goals: selectedGoals,
        onboardingCompleted: true,
      });

      console.log('User profile saved successfully');

      // Navigate to dashboard
      router.replace('/Dashboard');

    } catch (error) {
      console.error('Error saving user profile:', error);

      Alert.alert(
        'Something went wrong',
        'Unable to save your information. Please try again.'
      );

    } finally {
      setIsSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >

        {/* Back Button */}
        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
          disabled={isSaving}
        >
          <Text style={styles.backText}>← Back</Text>
        </Pressable>

        {/* Progress Indicator */}
        <View style={styles.progressContainer}>
          <View style={styles.progressActive} />
          <View style={styles.progressActive} />
          <View style={styles.progressInactive} />
        </View>

        {/* Header */}
        <Text style={styles.title}>
          What would you like to work on?
        </Text>

        <Text style={styles.subtitle}>
          Everyone's journey is different.
          Choose what matters to you.
        </Text>

        {/* Goal Options */}
        <View style={styles.goalsContainer}>

          {goals.map((goal) => {
            const isSelected = selectedGoals.includes(goal.id);

            return (
              <Pressable
                key={goal.id}
                accessibilityRole="checkbox"
                accessibilityState={{
                  checked: isSelected,
                  disabled: isSaving,
                }}
                disabled={isSaving}
                onPress={() => toggleGoal(goal.id)}
                style={[
                  styles.goalCard,
                  isSelected && styles.goalCardSelected,
                ]}
              >

                <Text
                  style={[
                    styles.goalText,
                    isSelected && styles.goalTextSelected,
                  ]}
                >
                  {goal.title}
                </Text>

                <View
                  style={[
                    styles.checkbox,
                    isSelected && styles.checkboxSelected,
                  ]}
                >
                  {isSelected && (
                    <Text style={styles.checkmark}>✓</Text>
                  )}
                </View>

              </Pressable>
            );
          })}

        </View>

      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>

        <PrimaryButton
          title="Continue"
          onPress={handleContinue}
          loading={isSaving}
          disabled={isSaving}
        />

        <Text style={styles.footerText}>
          You can always change your goals later.
        </Text>

      </View>

    </SafeAreaView>
  );
}

// Screen styling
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
    color: '#526E58',
    fontWeight: '500',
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

  progressInactive: {
    flex: 1,
    height: 4,
    backgroundColor: '#DDDFD8',
    borderRadius: 10,
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#34483B',
    marginBottom: 12,
    lineHeight: 36,
  },

  subtitle: {
    fontSize: 16,
    color: '#687369',
    lineHeight: 24,
    marginBottom: 28,
  },

  goalsContainer: {
    gap: 12,
  },

  goalCard: {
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

  goalCardSelected: {
    backgroundColor: '#E3EBDD',
    borderColor: '#6E8C71',
  },

  goalText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    color: '#34483B',
    marginRight: 12,
  },

  goalTextSelected: {
    color: '#34483B',
    fontWeight: '600',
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
    fontWeight: '700',
  },

  footer: {
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 16,
  },

  footerText: {
    fontSize: 12,
    color: '#687369',
    textAlign: 'center',
    marginTop: 12,
  },

});