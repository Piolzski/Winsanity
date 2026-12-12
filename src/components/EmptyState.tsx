
import { StyleSheet, Text, View } from 'react-native';
import Svg, {
    Circle,
    Path,
} from 'react-native-svg';

import { Colors } from '@/constants/colors';

export default function EmptyState() {
  return (
    <View style={styles.container}>

      {/* Gentle botanical illustration */}

      <View style={styles.illustration}>
        <Svg
          width={150}
          height={120}
          viewBox="0 0 140 110"
          accessible={false}
        >
          {/* Background */}
          <Circle
            cx={70}
            cy={53}
            r={46}
            fill="#E1E8D9"
          />

          {/* Sun */}
          <Circle
            cx={100}
            cy={25}
            r={12}
            fill="#EAD9B4"
          />

          {/* Plant stem */}
          <Path
            d="M70 88 Q62 54 73 25"
            stroke="#7C9478"
            strokeWidth={2.5}
            strokeLinecap="round"
            fill="none"
          />

          {/* Left leaf */}
          <Path
            d="M67 64 Q32 65 35 37 Q63 39 67 64"
            fill="#A8B99D"
          />

          {/* Upper right leaf */}
          <Path
            d="M68 51 Q70 26 99 32 Q96 53 68 51"
            fill="#8FA789"
          />

          {/* Lower right leaf */}
          <Path
            d="M69 79 Q92 51 107 65 Q97 83 69 79"
            fill="#B8C7AB"
          />

          {/* Ground */}
          <Path
            d="M43 90 Q70 86 98 90"
            stroke="#A8B99D"
            strokeWidth={2}
            strokeLinecap="round"
            fill="none"
          />
        </Svg>
      </View>

      {/* Encouraging message */}

      <Text style={styles.title}>
        At your own pace.
      </Text>

      <Text style={styles.subtitle}>
        There's no rush. Start with something small
        whenever you feel ready.
      </Text>

      <View style={styles.divider} />

      <Text style={styles.encouragement}>
        Small beginnings matter.
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: '#EEF1E9',
    borderRadius: 24,
    paddingHorizontal: 28,
    paddingVertical: 32,
    marginBottom: 16,
  },

  illustration: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },

  title: {
    fontSize: 21,
    fontWeight: '600',
    color: Colors.cardText,
    textAlign: 'center',
    letterSpacing: -0.4,
  },

  subtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 23,
    marginTop: 12,
    maxWidth: 260,
  },

  divider: {
    width: 32,
    height: 1,
    backgroundColor: '#C6D1BE',
    marginVertical: 20,
  },

  encouragement: {
    fontSize: 13,
    fontStyle: 'italic',
    color: '#596D55',
    textAlign: 'center',
    lineHeight: 20,
  },
});
