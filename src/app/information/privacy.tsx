
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { Colors } from '@/constants/colors';

export default function PrivacyScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >

      {/* Privacy header */}

      <View style={styles.header}>

        <View style={styles.iconContainer}>
          <Ionicons
            name="shield-checkmark-outline"
            size={40}
            color={Colors.primary}
          />
        </View>

        <Text style={styles.title}>
          Your Privacy Matters
        </Text>

        <Text style={styles.subtitle}>
          Your personal journey deserves respect,
          dignity, and privacy.
        </Text>

        <Text style={styles.version}>
          Privacy Policy — Version 1.0
        </Text>

      </View>

      {/* Introduction */}

      <View style={styles.highlightCard}>
        <Text style={styles.highlightTitle}>
          Our Commitment to You
        </Text>

        <Text style={styles.paragraph}>
          Winsanity is designed to support your daily
          routines and personal growth while respecting
          your privacy. Our approach is to minimize the
          information we require and keep you in control
          of your personal journey.
        </Text>
      </View>

      {/* Information stored */}

      <View style={styles.section}>

        <Text style={styles.sectionTitle}>
          1. Information We Store
        </Text>

        <Text style={styles.paragraph}>
          Winsanity stores information that helps
          personalize your experience and manage
          your daily activities.
        </Text>

        <Text style={styles.bullet}>
          • Your preferred name
        </Text>

        <Text style={styles.bullet}>
          • Your selected personal goals
        </Text>

        <Text style={styles.bullet}>
          • Your onboarding status
        </Text>

        <Text style={styles.bullet}>
          • Your daily tasks and task dates
        </Text>

        <Text style={styles.bullet}>
          • Task completion records and identifiers
        </Text>

      </View>

      {/* Information usage */}

      <View style={styles.section}>

        <Text style={styles.sectionTitle}>
          2. How Your Information Is Used
        </Text>

        <Text style={styles.paragraph}>
          Your information supports the application's
          core features, including:
        </Text>

        <Text style={styles.bullet}>
          • Personalizing your experience
        </Text>

        <Text style={styles.bullet}>
          • Organizing your daily routines
        </Text>

        <Text style={styles.bullet}>
          • Tracking your personal progress
        </Text>

        <Text style={styles.bullet}>
          • Remembering your preferences
        </Text>

      </View>

      {/* Local storage */}

      <View style={styles.section}>

        <Text style={styles.sectionTitle}>
          3. Local Data Storage
        </Text>

        <Text style={styles.paragraph}>
          Your profile, personal goals, and task records
          are stored locally using the application's
          persistent storage system.
        </Text>

        <Text style={styles.paragraph}>
          Winsanity's core features do not require
          an online account or a remote database.
        </Text>

      </View>

      {/* Data security */}

      <View style={styles.section}>

        <Text style={styles.sectionTitle}>
          4. Data Security
        </Text>

        <Text style={styles.paragraph}>
          Winsanity uses local application storage.
          This storage is not independently encrypted
          by Winsanity.
        </Text>

        <Text style={styles.paragraph}>
          We encourage you to protect your device
          with a passcode or other available security
          features and avoid entering passwords,
          financial details, or confidential medical
          information into your tasks.
        </Text>

      </View>

      {/* Data sharing */}

      <View style={styles.section}>

        <Text style={styles.sectionTitle}>
          5. Data Sharing and Advertising
        </Text>

        <Text style={styles.paragraph}>
          Winsanity is designed without the sale
          of personal information or the use of
          personal goals and task records for
          targeted advertising.
        </Text>

        <Text style={styles.paragraph}>
          Your personal journey should never become
          a product for advertisers.
        </Text>

      </View>

      {/* Data retention */}

      <View style={styles.section}>

        <Text style={styles.sectionTitle}>
          6. Data Retention and Deletion
        </Text>

        <Text style={styles.paragraph}>
          Your information remains in local application
          storage until it is removed or the stored
          application data is cleared.
        </Text>

        <Text style={styles.paragraph}>
          You can manage your personal information
          through your profile and remove individual
          tasks through the dashboard.
        </Text>

      </View>

      {/* Device backups */}

      <View style={styles.section}>

        <Text style={styles.sectionTitle}>
          7. Device Backups
        </Text>

        <Text style={styles.paragraph}>
          Depending on your operating system and
          device settings, application data may be
          included in device backups.
        </Text>

        <Text style={styles.paragraph}>
          Backup and restoration services are governed
          by your device provider's privacy policies
          and settings.
        </Text>

      </View>

      {/* User control */}

      <View style={styles.section}>

        <Text style={styles.sectionTitle}>
          8. Your Privacy Choices
        </Text>

        <Text style={styles.paragraph}>
          You are encouraged to share only information
          that you feel comfortable storing on your
          device.
        </Text>

        <Text style={styles.bullet}>
          • Update your preferred name
        </Text>

        <Text style={styles.bullet}>
          • Change your personal goals
        </Text>

        <Text style={styles.bullet}>
          • Edit or remove your daily tasks
        </Text>

        <Text style={styles.bullet}>
          • Manage your device privacy settings
        </Text>

      </View>

      {/* Policy updates */}

      <View style={styles.section}>

        <Text style={styles.sectionTitle}>
          9. Changes to This Privacy Policy
        </Text>

        <Text style={styles.paragraph}>
          This Privacy Policy may be updated as
          Winsanity evolves, introduces new features,
          or changes how information is handled.
        </Text>

        <Text style={styles.paragraph}>
          Updated versions will be made available
          through the application.
        </Text>

      </View>

      {/* Developer information */}

      <View style={styles.section}>

        <Text style={styles.sectionTitle}>
          10. Developer Information
        </Text>

        <Text style={styles.paragraph}>
          Winsanity is independently developed by
          John Piolo H. Mutia.
        </Text>

        <Text style={styles.paragraph}>
          We are committed to building an application
          that respects the privacy, dignity, and
          individuality of every user.
        </Text>

      </View>

      {/* Closing message */}

      <View style={styles.closingCard}>

        <Ionicons
          name="heart-outline"
          size={28}
          color={Colors.primary}
        />

        <Text style={styles.closingTitle}>
          Your journey belongs to you.
        </Text>

        <Text style={styles.closingText}>
          Your privacy should always be respected,
          no matter where you are in your journey.
        </Text>

      </View>

      {/* Footer */}

      <View style={styles.footer}>

        <Text style={styles.footerName}>
          Winsanity
        </Text>

        <Text style={styles.footerText}>
          One small win at a time.
        </Text>

        <Text style={styles.footerText}>
          © 2026 Winsanity
        </Text>

      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  content: {
    padding: 24,
    paddingBottom: 48,
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center',
  },

  header: {
    alignItems: 'center',
    marginBottom: 32,
  },

  iconContainer: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.text,
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 15,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 23,
    marginTop: 10,
  },

  version: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 14,
  },

  highlightCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    borderLeftWidth: 4,
    borderLeftColor: Colors.primary,
    padding: 20,
    marginBottom: 28,
  },

  highlightTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: 12,
  },

  section: {
    marginBottom: 28,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 12,
  },

  paragraph: {
    fontSize: 15,
    lineHeight: 24,
    color: Colors.textMuted,
    marginBottom: 10,
  },

  bullet: {
    fontSize: 15,
    lineHeight: 24,
    color: Colors.textMuted,
    marginBottom: 6,
    paddingLeft: 8,
  },

  closingCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 24,
    alignItems: 'center',
    marginTop: 8,
  },

  closingTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.primary,
    textAlign: 'center',
    marginTop: 14,
  },

  closingText: {
    fontSize: 14,
    lineHeight: 22,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: 10,
  },

  footer: {
    alignItems: 'center',
    marginTop: 40,
    gap: 6,
  },

  footerName: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.primary,
  },

  footerText: {
    fontSize: 12,
    color: Colors.textMuted,
  },

});
