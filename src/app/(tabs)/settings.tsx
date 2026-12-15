
import { useRef, useState } from 'react';

import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import { useRouter } from 'expo-router';

// Components
import NotificationSettings from '@/components/NotificationSettings';
import SettingsItem from '@/components/SettingsItem';

// Custom hooks
import { useEssentials } from '@/hooks/useEssentials';

// Shared colors
import { Colors } from '@/constants/colors';

// Storage service
import { clearAllData } from '@/services/storage';

export default function SettingsScreen() {

  // 1. Navigation

  const router = useRouter();

  // 2. Reset states

  const [isResetting, setIsResetting] = useState(false);
  const resetInProgress = useRef(false);

  // 3. Daily essentials management

  const {
    allEssentials,
    enabledEssentials,
    isLoaded: isEssentialsLoaded,
    error: essentialsError,
    toggleEssentialPreference,
  } = useEssentials();

  // 4. Reset application data

  async function resetAllData() {

    if (resetInProgress.current) return;

    resetInProgress.current = true;
    setIsResetting(true);

    try {

      // Clear all locally stored application data

      await clearAllData();

      // Explicitly return to the Welcome screen

      router.dismissTo('/onboarding/welcome');

    } catch (error) {

      console.error('Failed to reset data:', error);

      Alert.alert(
        'Unable to reset data',
        'Something went wrong. Please try again.'
      );

    } finally {

      resetInProgress.current = false;
      setIsResetting(false);

    }
  }

  // 5. Reset confirmation dialog

  function handleResetData() {

    if (resetInProgress.current) return;

    Alert.alert(
      'Reset all data?',
      'This will permanently remove your profile, personal goals, tasks, daily essentials preferences, and progress. This action cannot be undone.',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Reset all data',
          style: 'destructive',
          onPress: resetAllData,
        },
      ],
      {
        cancelable: true,
      }
    );
  }

  // 6. Main application

  return (
    <SafeAreaView style={styles.container}>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >

        {/* Screen header */}

        <Text style={styles.title}>
          Settings
        </Text>

        <Text style={styles.subtitle}>
          Make Winsanity yours.
        </Text>

        {/* Profile section */}

        <Text style={styles.sectionTitle}>
          Profile
        </Text>

        <View style={styles.section}>

          <SettingsItem
            title="My Profile"
            description="Manage your name and personal goals"
            icon="person-outline"
            onPress={() => {
              router.push('/(tabs)/Profile');
            }}
          />

        </View>

        {/* Daily essentials section */}

        <Text style={styles.sectionTitle}>
          Daily Essentials
        </Text>

        <Text style={styles.sectionDescription}>
          Choose the activities that feel right for you.
          You can change your preferences anytime.
        </Text>

        <View style={styles.section}>

          {essentialsError ? (

            <Text style={styles.errorText}>
              {essentialsError}
            </Text>

          ) : !isEssentialsLoaded ? (

            <View style={styles.loadingContainer}>

              <ActivityIndicator
                size="small"
                color={Colors.primary}
              />

            </View>

          ) : (

            <>

              {allEssentials.map((essential, index) => {

                const isEnabled = enabledEssentials.some(
                  item => item.id === essential.id
                );

                return (

                  <View key={essential.id}>

                    <View style={styles.essentialRow}>

                      <View style={styles.essentialInfo}>

                        <Text style={styles.essentialTitle}>
                          {essential.title}
                        </Text>

                      </View>

                      <Switch
                        value={isEnabled}
                        disabled={isResetting}
                        onValueChange={() => {
                          toggleEssentialPreference(
                            essential.id
                          );
                        }}
                        trackColor={{
                          false: Colors.border,
                          true: Colors.primary,
                        }}
                        thumbColor={Colors.white}
                        ios_backgroundColor={Colors.border}
                        accessibilityLabel={essential.title}
                      />

                    </View>

                    {index < allEssentials.length - 1 && (
                      <View style={styles.divider} />
                    )}

                  </View>

                );
              })}

            </>

          )}

        </View>

        {/* Enabled essentials counter */}

        {isEssentialsLoaded && !essentialsError && (

          <Text style={styles.essentialCounter}>
            {enabledEssentials.length} of {allEssentials.length}
            {' '}essentials enabled
          </Text>

        )}

        {/* Gentle encouragement */}

        <Text style={styles.essentialReminder}>
          Daily essentials are optional. There is no
          pressure to complete everything. Go at your
          own pace.
        </Text>

        {/* Notifications section */}

        <Text style={styles.sectionTitle}>
          Notifications
        </Text>

        <NotificationSettings />

        {/* About section */}

        <Text style={styles.sectionTitle}>
          About
        </Text>

        <View style={styles.section}>

          <SettingsItem
            title="About Winsanity"
            description="Get to know Winsanity"
            icon="information-circle-outline"
            onPress={() => {
              router.push('/information/about');
            }}
          />

          <View style={styles.divider} />

          <SettingsItem
            title="Privacy Policy"
            description="How your information is handled"
            icon="shield-checkmark-outline"
            onPress={() => {
              router.push('/information/privacy');
            }}
          />

          <View style={styles.divider} />

          <SettingsItem
            title="Mental Health Disclaimer"
            description="Understanding Winsanity's purpose"
            icon="heart-outline"
            onPress={() => {
              router.push('/information/disclaimer');
            }}
          />

        </View>

        {/* Data section */}

        <Text style={styles.sectionTitle}>
          Data
        </Text>

        <View style={styles.section}>

          <SettingsItem
            title={
              isResetting
                ? 'Resetting data...'
                : 'Reset all data'
            }
            description="Remove your locally stored information"
            icon="trash-outline"
            destructive
            onPress={handleResetData}
          />

        </View>

        {/* Application information */}

        <View style={styles.footer}>

          <Text style={styles.appName}>
            Winsanity
          </Text>

          <Text style={styles.version}>
            Version 1.0.0
          </Text>

          <Text style={styles.version}>
            One small win at a time.
          </Text>

        </View>

      </ScrollView>

    </SafeAreaView>
  );
}

// Screen-level styling

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  content: {
    padding: 24,
    paddingBottom: 40,
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.text,
  },

  subtitle: {
    fontSize: 15,
    color: Colors.textMuted,
    marginTop: 8,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
    marginTop: 32,
    marginBottom: 12,
  },

  sectionDescription: {
    fontSize: 14,
    color: Colors.textMuted,
    lineHeight: 21,
    marginBottom: 16,
  },

  section: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    minHeight: 60,
  },

  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginHorizontal: 16,
  },

  essentialRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    minHeight: 64,
  },

  essentialInfo: {
    flex: 1,
    marginRight: 16,
  },

  essentialTitle: {
    fontSize: 15,
    fontFamily: 'Nunito_600SemiBold',
    color: Colors.text,
  },

  essentialCounter: {
    fontSize: 13,
    fontFamily: 'Nunito_600SemiBold',
    color: Colors.primary,
    marginTop: 12,
    textAlign: 'center',
  },

  essentialReminder: {
    fontSize: 13,
    fontFamily: 'Nunito_400Regular',
    color: Colors.textMuted,
    lineHeight: 20,
    marginTop: 12,
    textAlign: 'center',
  },

  loadingContainer: {
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },

  errorText: {
    fontSize: 13,
    color: Colors.error,
    padding: 16,
    textAlign: 'center',
  },

  footer: {
    alignItems: 'center',
    marginTop: 40,
    gap: 6,
  },

  appName: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.primary,
  },

  version: {
    fontSize: 12,
    color: Colors.textMuted,
  },

});
