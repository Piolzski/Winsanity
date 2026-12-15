import {
    ActivityIndicator,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { Colors } from '@/constants/colors';

import type { Essential } from '@/types/essential';

import EssentialItem from '@/components/EssentialItem';

// Component properties

interface DailyEssentialsProps {
  essentials: Essential[];
  isLoaded: boolean;
  isToday: boolean;
  error: string | null;
  completedEssentials: number;
  isEssentialCompleted: (essentialId: string) => boolean;
  onToggle: (essentialId: string) => void;
}

export default function DailyEssentials({
  essentials,
  isLoaded,
  isToday,
  error,
  completedEssentials,
  isEssentialCompleted,
  onToggle,
}: DailyEssentialsProps) {

  return (
    <View style={styles.container}>

      {/* Section header */}

      <Text style={styles.title}>
        Daily Essentials
      </Text>

      <Text style={styles.subtitle}>
        Small steps to take care of yourself.
      </Text>

      {/* Error state */}

      {error ? (
        <Text style={styles.subtitle}>
          {error}
        </Text>

      ) : !isLoaded ? (

        /* Loading state */

        <ActivityIndicator
          size="small"
          color={Colors.primary}
        />

      ) : essentials.length === 0 ? (

        /* Empty state */

        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>
            Take things at your own pace.
          </Text>

          <Text style={styles.emptyDescription}>
            Daily essentials are optional. Choose what
            works for you whenever you're ready.
          </Text>
        </View>

      ) : (

        /* Essential activities */

        <>

          {essentials.map((essential) => (
            <EssentialItem
              key={essential.id}
              essential={essential}
              completed={isEssentialCompleted(
                essential.id
              )}
              onToggle={() => onToggle(essential.id)}
              disabled={!isToday}
            />
          ))}

          {/* Positive encouragement */}

          <Text style={styles.encouragement}>
            {completedEssentials === 0
              ? 'Every small step matters.'
              : completedEssentials === 1
                ? 'One small win. That matters!'
                : `${completedEssentials} small wins. Be proud of yourself.`}
          </Text>

        </>

      )}

    </View>
  );
}

// Component styling

const styles = StyleSheet.create({

  container: {
    marginTop: 24,
    marginBottom: 24,
  },

  title: {
    fontSize: 20,
    fontFamily: 'Nunito_700Bold',
    color: Colors.text,
    marginBottom: 4,
  },

  subtitle: {
    fontSize: 14,
    fontFamily: 'Nunito_400Regular',
    color: Colors.textSecondary,
    marginBottom: 16,
  },

  encouragement: {
    fontSize: 14,
    fontFamily: 'Nunito_600SemiBold',
    color: Colors.primary,
    textAlign: 'center',
    marginTop: 6,
  },

  emptyContainer: {
    backgroundColor: '#F0F7F1',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },

  emptyTitle: {
    fontSize: 16,
    fontFamily: 'Nunito_700Bold',
    color: Colors.text,
    textAlign: 'center',
    marginBottom: 8,
  },

  emptyDescription: {
    fontSize: 14,
    fontFamily: 'Nunito_400Regular',
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 21,
  },

});