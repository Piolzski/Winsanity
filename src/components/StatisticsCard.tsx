import {
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { Colors } from '@/constants/colors';

// Component properties

interface StatisticsCardProps {
  title: string;
  value: string | number;
  icon: keyof typeof Ionicons.glyphMap;
}

// Reusable statistics card

export default function StatisticsCard({
  title,
  value,
  icon,
}: StatisticsCardProps) {

  return (
    <View style={styles.card}>

      {/* Statistics icon */}

      <View style={styles.iconContainer}>

        <Ionicons
          name={icon}
          size={24}
          color={Colors.primary}
        />

      </View>

      {/* Statistics value */}

      <Text style={styles.value}>
        {value}
      </Text>

      {/* Statistics title */}

      <Text style={styles.title}>
        {title}
      </Text>

    </View>
  );
}

// Component styling

const styles = StyleSheet.create({

  card: {
    flex: 1,
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
    minHeight: 140,
  },

  iconContainer: {
    marginBottom: 12,
  },

  value: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 6,
  },

  title: {
    fontSize: 13,
    fontWeight: '500',
    color: Colors.textMuted,
  },

});