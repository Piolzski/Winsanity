
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import { useRouter } from 'expo-router';

// Components
import SettingsItem from '@/components/SettingsItem';

// Shared colors
import { Colors } from '@/constants/colors';

export default function SettingsScreen() {

  // Navigation
  const router = useRouter();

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
              Alert.alert('About Winsanity');
            }}
          />

          <View style={styles.divider} />

          <SettingsItem
            title="Privacy Policy"
            description="How your information is handled"
            icon="shield-checkmark-outline"
            onPress={() => {
              Alert.alert('Privacy Policy');
            }}
          />

          <View style={styles.divider} />

          <SettingsItem
            title="Mental Health Disclaimer"
            description="Understanding Winsanity's purpose"
            icon="heart-outline"
            onPress={() => {
              Alert.alert('Mental Health Disclaimer');
            }}
          />

        </View>

        {/* Data section */}

        <Text style={styles.sectionTitle}>
          Data
        </Text>

        <View style={styles.section}>

          <SettingsItem
            title="Reset all data"
            description="Remove your locally stored information"
            icon="trash-outline"
            destructive
            onPress={() => {
              Alert.alert('Reset all data');
            }}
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
