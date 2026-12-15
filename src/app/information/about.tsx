
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { Colors } from '@/constants/colors';

export default function AboutScreen() {

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >

      {/* 1. Application branding */}

      <View style={styles.brandContainer}>

        <View style={styles.iconContainer}>
          <Ionicons
            name="leaf-outline"
            size={42}
            color={Colors.primary}
          />
        </View>

        <Text style={styles.appName}>
          Winsanity
        </Text>

        <Text style={styles.tagline}>
          One small win at a time.
        </Text>

        <Text style={styles.version}>
          Version 1.0.0
        </Text>

      </View>

      {/* 2. Founding statement */}

      <View style={styles.statementContainer}>

        <Text style={styles.statement}>
          Inspired by one person.{'\n'}
          Shaped by countless stories.{'\n'}
          Created for everyone.
        </Text>

      </View>

      {/* 3. The story behind Winsanity */}

      <View style={styles.card}>

        <View style={styles.sectionHeader}>

          <Ionicons
            name="book-outline"
            size={22}
            color={Colors.primary}
          />

          <Text style={styles.sectionTitle}>
            The Story Behind Winsanity
          </Text>

        </View>

        <Text style={styles.paragraph}>
          The inspiration behind Winsanity began long
          before I arrived in America.
        </Text>

        <Text style={styles.paragraph}>
          Back in the Philippines, people would often
          come to our home to share their struggles
          and personal problems. I would listen to
          their stories, offer guidance, and help
          them find solutions whenever I could.
        </Text>

        <Text style={styles.paragraph}>
          Through those experiences, I discovered
          how meaningful it was to be there for
          someone during difficult times.
        </Text>

        <Text style={styles.paragraph}>
          When I arrived in America, I came to
          understand the reality of living in a
          country where life can sometimes feel
          like a matter of making it or breaking it.
        </Text>

        <Text style={styles.paragraph}>
          Behind the opportunities and ambitions
          are people silently struggling with
          pressure, loneliness, overwhelming
          emotions, and depression.
        </Text>

        <Text style={styles.paragraph}>
          Winsanity was also inspired by someone
          fighting their own battle with depression.
          Their struggles reminded me that even
          the simplest everyday tasks can require
          an extraordinary amount of strength.
        </Text>

      </View>

      {/* 4. From compassion to technology */}

      <View style={styles.card}>

        <View style={styles.sectionHeader}>

          <Ionicons
            name="code-slash-outline"
            size={22}
            color={Colors.primary}
          />

          <Text style={styles.sectionTitle}>
            From Compassion to Technology
          </Text>

        </View>

        <Text style={styles.paragraph}>
          Having helped people navigate their
          problems back in the Philippines,
          I wanted to continue that purpose
          in a different way.
        </Text>

        <Text style={styles.paragraph}>
          I brought my passion, talents, and
          programming skills to America, hoping
          to use technology as another means
          of helping others.
        </Text>

        <Text style={styles.paragraph}>
          Through Winsanity, I wanted to create
          something that could reach people beyond
          my immediate surroundings.
        </Text>

        <Text style={styles.paragraph}>
          Something they could carry in their
          pockets and turn to whenever life
          feels overwhelming.
        </Text>

      </View>

      {/* 5. Mission */}

      <View style={styles.card}>

        <View style={styles.sectionHeader}>

          <Ionicons
            name="flag-outline"
            size={22}
            color={Colors.primary}
          />

          <Text style={styles.sectionTitle}>
            Our Mission
          </Text>

        </View>

        <Text style={styles.paragraph}>
          Winsanity exists to make everyday life
          feel a little less overwhelming.
        </Text>

        <Text style={styles.paragraph}>
          Whether you are struggling with your
          mental well-being, experiencing burnout,
          rebuilding your routine, or simply going
          through a difficult chapter in life,
          Winsanity is designed to accompany you
          at your own pace.
        </Text>

        <Text style={styles.paragraph}>
          Our purpose is not to demand productivity,
          but to encourage meaningful progress
          through small and manageable steps.
        </Text>

      </View>

      {/* 6. Philosophy */}

      <View style={styles.card}>

        <View style={styles.sectionHeader}>

          <Ionicons
            name="heart-outline"
            size={22}
            color={Colors.primary}
          />

          <Text style={styles.sectionTitle}>
            Our Philosophy
          </Text>

        </View>

        <Text style={styles.paragraph}>
          Not every achievement needs to be
          extraordinary. Sometimes, the smallest
          things require the greatest effort.
        </Text>

        <View style={styles.winsContainer}>

          {[
            'Getting out of bed is a win.',
            'Drinking a glass of water is a win.',
            'Taking a shower is a win.',
            'Preparing a meal is a win.',
            'Going outside is a win.',
            'Trying again is a win.',
            'Choosing to rest is a win.',
          ].map(win => (

            <View
              key={win}
              style={styles.winItem}
            >

              <Ionicons
                name="checkmark-circle-outline"
                size={20}
                color={Colors.primary}
              />

              <Text style={styles.winText}>
                {win}
              </Text>

            </View>

          ))}

        </View>

        <Text style={styles.paragraph}>
          Progress is not always measured by how
          much you accomplish. Sometimes, simply
          finding the courage to try again is
          an achievement worth celebrating.
        </Text>

      </View>

      {/* 7. Core principles */}

      <View style={styles.card}>

        <View style={styles.sectionHeader}>

          <Ionicons
            name="compass-outline"
            size={22}
            color={Colors.primary}
          />

          <Text style={styles.sectionTitle}>
            What We Believe In
          </Text>

        </View>

        <Text style={styles.principleTitle}>
          Compassion over productivity
        </Text>

        <Text style={styles.paragraph}>
          Your well-being matters more than
          the number of tasks you complete.
        </Text>

        <View style={styles.divider} />

        <Text style={styles.principleTitle}>
          Progress over perfection
        </Text>

        <Text style={styles.paragraph}>
          Every small achievement deserves
          recognition, regardless of how
          insignificant it may seem.
        </Text>

        <View style={styles.divider} />

        <Text style={styles.principleTitle}>
          Inclusivity
        </Text>

        <Text style={styles.paragraph}>
          Winsanity is for everyone, regardless
          of their circumstances, struggles,
          background, or stage in life.
        </Text>

        <View style={styles.divider} />

        <Text style={styles.principleTitle}>
          Support, not treatment
        </Text>

        <Text style={styles.paragraph}>
          Winsanity is a daily companion, not
          a replacement for professional
          mental health care.
        </Text>

      </View>

      {/* 8. Message from the founder */}

      <View style={styles.developerCard}>

        <Ionicons
          name="heart-outline"
          size={32}
          color={Colors.primary}
        />

        <Text style={styles.developerTitle}>
          A Message from the Founder
        </Text>

        <Text style={styles.developerParagraph}>
          Winsanity is not merely a to-do list.
          It is a reflection of my belief that
          technology can be built with compassion,
          that small achievements deserve
          recognition, and that productivity
          should never determine a person's worth.
        </Text>

        <Text style={styles.developerParagraph}>
          I may not be able to solve everyone's
          problems, but if something I create
          can make even one person's day a little
          more manageable, then it has already
          served a meaningful purpose.
        </Text>

        <View style={styles.divider} />

        <Text style={styles.developerParagraph}>
          To everyone fighting battles that
          others cannot see, remember that
          life is not a race, healing is not
          a competition, and progress does
          not have to be perfect to be meaningful.
        </Text>


         <Text style={styles.developerParagraph}>
          in our language (cebuano) Padayon lang, ayaw og kahadlok sa panaw,
Walay pagsulay nga dili molabay,
Bisan kapila matumba, mobangon kanunay,
Salamat, Ginoo, sa kusog ug grasya nga Imong gihatag matag adlaw nga milabay.
        </Text>

        <Text style={styles.closingMessage}>
          Take your time.{'\n'}
          Celebrate the little things.{'\n'}
          Allow yourself to rest.
        </Text>

        <Text style={styles.quote}>
          You are more than the tasks you complete.
        </Text>

        {/* Founder signature */}

        <View style={styles.signatureContainer}>

          <Text style={styles.developerName}>
            John Piolo H. Mutia
          </Text>

          <Text style={styles.developerRole}>
            Founder and Developer
          </Text>

          <Text style={styles.developerRole}>
            Winsanity
          </Text>

        </View>

      </View>

      {/* 9. Closing encouragement */}

      <View style={styles.messageContainer}>

        <Ionicons
          name="leaf-outline"
          size={28}
          color={Colors.primary}
        />

        <Text style={styles.message}>
          One small win at a time.
        </Text>

        <Text style={styles.messageDescription}>
          Every small step matters.
        </Text>

      </View>

      {/* 10. Footer */}

      <Text style={styles.footer}>
        Winsanity © 2026
      </Text>

      <Text style={styles.footerDescription}>
        Built with compassion and purpose.
      </Text>

    </ScrollView>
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
    width: '100%',
    maxWidth: 760,
    alignSelf: 'center',
  },

  brandContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },

  iconContainer: {
    width: 88,
    height: 88,
    borderRadius: 24,
    backgroundColor: Colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 16,
  },

  appName: {
    fontSize: 30,
    fontWeight: '700',
    color: Colors.primary,
  },

  tagline: {
    fontSize: 15,
    color: Colors.textMuted,
    marginTop: 8,
    textAlign: 'center',
  },

  version: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 8,
  },

  statementContainer: {
    alignItems: 'center',
    paddingVertical: 24,
    marginBottom: 16,
  },

  statement: {
    fontSize: 21,
    fontWeight: '600',
    lineHeight: 34,
    color: Colors.primary,
    textAlign: 'center',
  },

  card: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 20,
    marginBottom: 16,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
  },

  sectionTitle: {
    flex: 1,
    fontSize: 17,
    fontWeight: '600',
    color: Colors.text,
  },

  paragraph: {
    fontSize: 14,
    lineHeight: 25,
    color: Colors.textMuted,
    marginBottom: 12,
  },

  winsContainer: {
    gap: 12,
    marginVertical: 16,
  },

  winItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  winText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    color: Colors.text,
    lineHeight: 22,
  },

  principleTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.primary,
    marginBottom: 8,
  },

  divider: {
    height: 1,
    width: '100%',
    backgroundColor: Colors.border,
    marginVertical: 16,
  },

  developerCard: {
    backgroundColor: Colors.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.primary,
    padding: 24,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 16,
  },

  developerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 24,
  },

  developerParagraph: {
    fontSize: 14,
    lineHeight: 25,
    color: Colors.textMuted,
    textAlign: 'center',
    marginBottom: 16,
  },

  closingMessage: {
    fontSize: 16,
    fontWeight: '500',
    color: Colors.text,
    lineHeight: 28,
    textAlign: 'center',
    marginVertical: 16,
  },

  quote: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.primary,
    lineHeight: 30,
    textAlign: 'center',
    marginVertical: 16,
  },

  signatureContainer: {
    alignItems: 'center',
    marginTop: 24,
    paddingTop: 16,
  },

  developerName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    textAlign: 'center',
  },

  developerRole: {
    fontSize: 12,
    color: Colors.textMuted,
    marginTop: 6,
    textAlign: 'center',
  },

  messageContainer: {
    alignItems: 'center',
    padding: 24,
    marginTop: 8,
  },

  message: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.primary,
    marginTop: 12,
    textAlign: 'center',
  },

  messageDescription: {
    fontSize: 14,
    color: Colors.textMuted,
    marginTop: 8,
    textAlign: 'center',
  },

  footer: {
    fontSize: 12,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: 24,
  },

  footerDescription: {
    fontSize: 12,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: 6,
  },

});
