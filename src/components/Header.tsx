import { Colors } from '@/constants/colors';
import { StyleSheet, Text, View } from 'react-native';

export default function Header() {
  return (
    <View style={styles.container}>

      <Text style={styles.label}>
        YOUR DAILY COMPANION
      </Text>

      <Text style={styles.title}>
        Winsanity.
      </Text>

      <Text style={styles.subtitle}>
        One small step at a time.
      </Text>

    </View>
  );
}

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

  subtitle: {
    fontSize: 15,
    color: Colors.textMuted,
    marginTop: 6,
    lineHeight: 22,
  },

});