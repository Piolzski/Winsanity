import { Colors } from '@/constants/colors';

import {
  StyleSheet,
  Text,
  View,
} from 'react-native';

// Header props interface
interface HeaderProps {
  name?: string;
}

// Determine greeting based on local time
const getGreeting = (): string => {
  const hour = new Date().getHours();

  if (hour < 12) {
    return 'Good morning';
  }

  if (hour < 17) {
    return 'Good afternoon';
  }

  return 'Good evening';
};

// Component function
export default function Header({ name }: HeaderProps) {

  const greeting = getGreeting();

  return (
    <View style={styles.container}>

      <Text style={styles.label}>
        YOUR DAILY COMPANION
      </Text>

      <Text style={styles.title}>
        Winsanity.
      </Text>

      {/* Personalized greeting */}

      <Text style={styles.greeting}>
        {greeting}{name ? `, ${name}` : ''}!
      </Text>

      <Text style={styles.subtitle}>
        One small step at a time.
      </Text>

    </View>
  );
}

// Component styling
const styles = StyleSheet.create({

  container: {
    marginTop: 16,
  },

  label: {
    fontSize: 11,
    letterSpacing: 1.5,
    color: Colors.textMuted,
  },

  title: {
    fontSize: 38,
    fontWeight: '700',
    color: Colors.text,
    marginTop: 8,
  },

  greeting: {
    fontSize: 22,
    fontWeight: '600',
    color: Colors.primary,
    marginTop: 16,
  },

  subtitle: {
    fontSize: 15,
    color: Colors.textMuted,
    marginTop: 6,
    lineHeight: 22,
  },

});