
import {
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { Colors } from '@/constants/colors';

export default function DisclaimerScreen() {

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >

      {/* Header */}

      <View style={styles.header}>

        <View style={styles.iconContainer}>
          <Ionicons
            name="heart-outline"
            size={40}
            color={Colors.primary}
          />
        </View>

        <Text style={styles.title}>
          Your Well-Being Matters
        </Text>

        <Text style={styles.subtitle}>
          Every journey is different.
          You deserve patience, understanding,
          and compassion.
        </Text>

        <Text style={styles.version}>
          Mental Health Disclaimer — Version 1.0
        </Text>

      </View>

      {/* Introduction */}

      <View style={styles.highlightCard}>

        <Text style={styles.highlightTitle}>
          A Companion, Not a Treatment
        </Text>

        <Text style={styles.paragraph}>
          Winsanity was created to provide a gentle
          space for individuals to organize their
          daily routines, celebrate small achievements,
          and take meaningful steps at their own pace.
        </Text>

        <Text style={styles.paragraph}>
          It is designed to support your journey,
          not replace professional care.
        </Text>

      </View>

      {/* Application purpose */}

      <View style={styles.section}>

        <Text style={styles.sectionTitle}>
          1. Purpose of Winsanity
        </Text>

        <Text style={styles.paragraph}>
          Winsanity is a personal organization and
          general wellness application designed
          to encourage:
        </Text>

        <Text style={styles.bullet}>
          • Healthy daily routines
        </Text>

        <Text style={styles.bullet}>
          • Personal growth
        </Text>

        <Text style={styles.bullet}>
          • Recognition of small achievements
        </Text>

        <Text style={styles.bullet}>
          • Self-compassion and patience
        </Text>

        <Text style={styles.bullet}>
          • Progress at your own pace
        </Text>

      </View>

      {/* Medical disclaimer */}

      <View style={styles.section}>

        <Text style={styles.sectionTitle}>
          2. Not Medical or Psychological Advice
        </Text>

        <Text style={styles.paragraph}>
          Winsanity is not a medical device,
          therapy service, or professional
          mental health treatment.
        </Text>

        <Text style={styles.paragraph}>
          The application does not diagnose,
          treat, cure, or prevent depression,
          anxiety, or any other physical or
          mental health condition.
        </Text>

        <Text style={styles.paragraph}>
          Information and encouragement provided
          within Winsanity should not be interpreted
          as medical or psychological advice.
        </Text>

      </View>

      {/* Professional support */}

      <View style={styles.section}>

        <Text style={styles.sectionTitle}>
          3. Professional Support
        </Text>

        <Text style={styles.paragraph}>
          If you are experiencing persistent emotional
          distress, depression, anxiety, or difficulties
          managing your daily life, consider speaking
          with a qualified healthcare or mental health
          professional.
        </Text>

        <Text style={styles.paragraph}>
          Do not delay seeking professional assistance
          or discontinue prescribed treatment because
          of information provided by this application.
        </Text>

      </View>

      {/* Progress without pressure */}

      <View style={styles.section}>

        <Text style={styles.sectionTitle}>
          4. Progress Without Pressure
        </Text>

        <Text style={styles.paragraph}>
          Winsanity does not measure your worth
          through productivity, completed tasks,
          or progress statistics.
        </Text>

        <Text style={styles.paragraph}>
          Completing fewer tasks, taking a break,
          or having a difficult day does not
          make you a failure.
        </Text>

        <Text style={styles.paragraph}>
          You are encouraged to use Winsanity
          in a way that feels comfortable and
          appropriate for your circumstances.
        </Text>

      </View>

      {/* Application limitations */}

      <View style={styles.section}>

        <Text style={styles.sectionTitle}>
          5. Application Limitations
        </Text>

        <Text style={styles.paragraph}>
          Winsanity does not monitor your mental
          health, emotional condition, or personal
          safety.
        </Text>

        <Text style={styles.paragraph}>
          The application cannot detect emergencies,
          provide crisis intervention, or automatically
          contact healthcare professionals or
          emergency services.
        </Text>

        <Text style={styles.paragraph}>
          Winsanity cannot guarantee improvements
          in mental health or emotional well-being.
          Individual experiences may vary.
        </Text>

      </View>

      {/* Crisis support */}

      <View style={styles.crisisCard}>

        <View style={styles.crisisHeader}>

          <Ionicons
            name="call-outline"
            size={24}
            color={Colors.primary}
          />

          <Text style={styles.crisisTitle}>
            6. Crisis and Emergency Support
          </Text>

        </View>

        <Text style={styles.paragraph}>
          If you are experiencing a mental health
          crisis or thoughts of suicide or self-harm,
          please reach out for immediate support.
        </Text>

        <View style={styles.resourceCard}>

          <Text style={styles.resourceTitle}>
            United States
          </Text>

          <Text style={styles.resourceNumber}>
            988
          </Text>

          <Text style={styles.resourceDescription}>
            Suicide and Crisis Lifeline
          </Text>

          <Text style={styles.paragraph}>
            Call or text 988 for free,
            confidential crisis support,
            available 24 hours a day.
          </Text>

        </View>

        <View style={styles.resourceCard}>

          <Text style={styles.resourceTitle}>
            Immediate Emergency
          </Text>

          <Text style={styles.resourceNumber}>
            911
          </Text>

          <Text style={styles.paragraph}>
            If you or someone else is in immediate
            physical danger or experiencing a medical
            emergency in the United States,
            contact emergency services.
          </Text>

        </View>

        <View style={styles.resourceCard}>

          <Text style={styles.resourceTitle}>
            Outside the United States
          </Text>

          <Text style={styles.paragraph}>
            Contact your local emergency services,
            national crisis helpline, or a qualified
            healthcare professional in your country.
          </Text>

        </View>

        <Text style={styles.crisisFooter}>
          You do not have to face difficult
          moments alone.
        </Text>

      </View>

      {/* Responsible use */}

      <View style={styles.section}>

        <Text style={styles.sectionTitle}>
          7. Using Winsanity Responsibly
        </Text>

        <Text style={styles.paragraph}>
          You are encouraged to use Winsanity
          as an optional tool alongside healthy
          routines, meaningful relationships,
          and professional support when needed.
        </Text>

        <Text style={styles.paragraph}>
          If using the application causes stress,
          discomfort, or feelings of pressure,
          consider taking a break from it.
        </Text>

      </View>

      {/* Closing message */}

      <View style={styles.closingCard}>

        <Ionicons
          name="leaf-outline"
          size={32}
          color={Colors.primary}
        />

        <Text style={styles.closingTitle}>
          You Are More Than Your Productivity
        </Text>

        <Text style={styles.closingText}>
          Some days are about moving forward.
          Other days are about resting.
          Both are meaningful.
        </Text>

        <Text style={styles.closingText}>
          Your worth is not determined by
          how many tasks you complete.
        </Text>

        <Text style={styles.closingMessage}>
          Take your time. Be kind to yourself.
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
    lineHeight: 23,
    color: Colors.textMuted,
    textAlign: 'center',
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

  crisisCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 20,
    marginBottom: 28,
  },

  crisisHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
  },

  crisisTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
  },

  resourceCard: {
    backgroundColor: Colors.background,
    borderRadius: 12,
    padding: 16,
    marginTop: 12,
  },

  resourceTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 8,
  },

  resourceNumber: {
    fontSize: 32,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: 6,
  },

  resourceDescription: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 10,
  },

  crisisFooter: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 20,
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
    fontSize: 20,
    fontWeight: '700',
    color: Colors.primary,
    textAlign: 'center',
    marginTop: 14,
  },

  closingText: {
    fontSize: 15,
    lineHeight: 24,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: 12,
  },

  closingMessage: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.primary,
    textAlign: 'center',
    marginTop: 20,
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
