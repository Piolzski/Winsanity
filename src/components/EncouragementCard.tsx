import {
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { Colors } from '@/constants/colors';

// Component properties

interface EncouragementCardProps {
  completedCount: number;
  totalTasks: number;
}

// Generate supportive messages

function getEncouragementMessage(
  completedCount: number,
  totalTasks: number
): string {

  if (totalTasks === 0) {
    return 'There is no rush. Start with a small step whenever you feel ready.';
  }

  if (completedCount === 0) {
    return 'Take things at your own pace. Even the smallest step matters.';
  }

  if (completedCount === totalTasks) {
    return "You've completed all your planned steps today. Take a moment to appreciate yourself.";
  }

  if (completedCount === 1) {
    return "You've taken a small step today. Give yourself credit for showing up.";
  }

  return "You're making progress, one small step at a time.";
}

// Reusable encouragement component

export default function EncouragementCard({
  completedCount,
  totalTasks,
}: EncouragementCardProps) {

  const message = getEncouragementMessage(
    completedCount,
    totalTasks
  );

  return (
    <View style={styles.card}>

      {/* Card header */}

      <View style={styles.header}>

        <Ionicons
          name="heart-outline"
          size={24}
          color={Colors.primary}
        />

        <Text style={styles.title}>
          A gentle reminder
        </Text>

      </View>

      {/* Personalized encouragement */}

      <Text style={styles.message}>
        {message}
      </Text>

      {/* Closing message */}

      <Text style={styles.footer}>
        Progress matters more than perfection.
      </Text>

    </View>
  );
}

// Component styling

const styles = StyleSheet.create({

  card: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 20,
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 14,
  },

  title: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
  },

  message: {
    fontSize: 15,
    color: Colors.text,
    lineHeight: 24,
  },

  footer: {
    fontSize: 13,
    color: Colors.textMuted,
    marginTop: 14,
    lineHeight: 20,
  },

});