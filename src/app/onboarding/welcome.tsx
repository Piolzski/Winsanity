
import {
  StyleSheet,
  Text,
  View,
  useWindowDimensions
} from 'react-native';

import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import PrimaryButton from '../../components/PrimaryButton';


import WelcomeIllustration from '@/components/WelcomeIllustration';

import { Colors } from '@/constants/colors';

import {
  FontFamily,
  FontSize,
  Spacing,
} from '@/constants/theme';

export default function WelcomeScreen() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();

  const illustrationSize = Math.min(
    width * 0.65,
    height * 0.30,
    240
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>

        {/* Application branding */}
        <View style={styles.branding}>

          <WelcomeIllustration
            size={illustrationSize}
          />

          <Text style={styles.title}>
            Winsanity
          </Text>

          <Text style={styles.tagline}>
            Small steps. Meaningful wins.
          </Text>

          <Text style={styles.description}>
            A gentle companion for your daily life.
            Build routines, celebrate small victories,
            and move at your own pace.
          </Text>

        </View>

        {/* Bottom section */}
        <View style={styles.footer}>

                <PrimaryButton
                title="Get Started"
                onPress={() => router.push('/onboarding/user-info')}
              />

          <Text style={styles.footerText}>
            Progress, not perfection.
          </Text>

        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  content: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    justifyContent: 'space-between',
  },

  branding: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  title: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.title,
    color: Colors.primary,
    textAlign: 'center',
  },

  tagline: {
    fontFamily: FontFamily.semibold,
    fontSize: FontSize.body,
    color: Colors.secondary,
    marginTop: Spacing.sm,
    textAlign: 'center',
  },

  description: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.small,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    marginTop: Spacing.lg,
    maxWidth: 300,
  },

  footer: {
    gap: Spacing.md,
    paddingBottom: Spacing.sm,
  },



  footerText: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.caption,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
});
