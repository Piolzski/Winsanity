import { useState } from 'react';

import {
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import PrimaryButton from '../../components/PrimaryButton';

import { Colors } from '@/constants/colors';

import {
  FontFamily,
  FontSize,
  Radius,
  Sizes,
  Spacing,
} from '@/constants/theme';

// Component function
export default function UserInfoScreen() {
  const router = useRouter();

  // State management
  const [name, setName] = useState('');

  // Form validation
  const isValid = name.trim().length > 0;

 // Navigation handler
// Navigation handler
const handleContinue = () => {
  if (!isValid) return;

  router.push({
    pathname: '/onboarding/personalization',
    params: {
      name: name.trim(),
    },
  });
};

  return (
    <SafeAreaView style={styles.container}>

      <KeyboardAvoidingView
        style={styles.content}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >

        {/* Heading section */}
        <View style={styles.heading}>

          <Text style={styles.step}>
            Step 1 of 2
          </Text>

          <Text style={styles.title}>
            Let's get to know you.
          </Text>

          <Text style={styles.description}>
            Every journey is different.
            Let's make this one yours.
          </Text>

        </View>

        {/* Form section */}
        <View style={styles.form}>

          <Text style={styles.label}>
            What should we call you?
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your preferred name"
            placeholderTextColor={Colors.placeholder}
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
            maxLength={50}
            accessibilityLabel="Preferred name"
          />

          <Text style={styles.helperText}>
            A nickname is perfectly fine.
          </Text>

        </View>

        {/* Footer section */}
        <View style={styles.footer}>

          <PrimaryButton
            title="Continue"
            disabled={!isValid}
            onPress={handleContinue}
          />

          <Text style={styles.footerText}>
            One small step at a time.
          </Text>

        </View>

      </KeyboardAvoidingView>

    </SafeAreaView>
  );
}

// Screen styling
const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  content: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
  },

  heading: {
    marginTop: Spacing.xl,
    gap: Spacing.md,
  },

  step: {
    fontFamily: FontFamily.semibold,
    fontSize: FontSize.small,
    color: Colors.secondary,
  },

  title: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.heading,
    color: Colors.primary,
  },

  description: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.body,
    color: Colors.textSecondary,
    lineHeight: 24,
  },

  form: {
    marginTop: Spacing.xxl,
    gap: Spacing.sm,
  },

  label: {
    fontFamily: FontFamily.semibold,
    fontSize: FontSize.body,
    color: Colors.primary,
  },

  input: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.md,
    minHeight: Sizes.inputHeight,
    paddingHorizontal: Spacing.md,
    fontFamily: FontFamily.regular,
    fontSize: FontSize.body,
    color: Colors.text,
  },

  helperText: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.small,
    color: Colors.textSecondary,
  },

  footer: {
    marginTop: 'auto',
    gap: Spacing.md,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.sm,
  },

  footerText: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.caption,
    color: Colors.textSecondary,
    textAlign: 'center',
  },

});