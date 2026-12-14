import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

// Components
import StatisticsCard from '@/components/StatisticsCard';
import WeeklyActivityChart from '@/components/WeeklyActivityChart';

// Custom hook
import { useProgress } from '@/hooks/useProgress';

// Shared colors
import { Colors } from '@/constants/colors';

export default function ProgressScreen() {

  // Retrieve progress statistics

  const {
    isLoaded,
    storageError,
    totalTasks,
    completedCount,
    remainingCount,
    completionRate,
    activeDays,
    weeklyActivity,
    weeklyCompletedCount,
  } = useProgress();

  // Debug weekly activity data

console.log('Weekly Activity:', weeklyActivity);
console.log('Weekly Completed:', weeklyCompletedCount);
console.log('Progress Loaded:', isLoaded);
console.log('Storage Error:', storageError);

  // Loading screen

  if (!isLoaded) {
    return (
      <SafeAreaView style={styles.loadingContainer}>

        <ActivityIndicator
          size="large"
          color={Colors.primary}
        />

        <Text style={styles.subtitle}>
          Loading your progress...
        </Text>

      </SafeAreaView>
    );
  }

  // Storage error

  if (storageError) {
    return (
      <SafeAreaView style={styles.loadingContainer}>

        <Text style={styles.errorText}>
          {storageError}
        </Text>

      </SafeAreaView>
    );
  }

  // Main progress screen

  return (
    <SafeAreaView style={styles.container}>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >

        {/* Screen header */}

        <Text style={styles.title}>
          Your Progress
        </Text>

        <Text style={styles.subtitle}>
          Every small win matters.
        </Text>

        {/* Statistics section */}

        <Text style={styles.sectionTitle}>
          Your small wins
        </Text>

        <View style={styles.statisticsContainer}>

          {/* First row */}

          <View style={styles.statisticsRow}>

            <StatisticsCard
              title="Total tasks"
              value={totalTasks}
              icon="list-outline"
            />

            <StatisticsCard
              title="Completed tasks"
              value={completedCount}
              icon="checkmark-circle-outline"
            />

          </View>

          {/* Second row */}

          <View style={styles.statisticsRow}>

            <StatisticsCard
              title="Remaining tasks"
              value={remainingCount}
              icon="hourglass-outline"
            />

            <StatisticsCard
              title="Completion rate"
              value={`${completionRate}%`}
              icon="analytics-outline"
            />

          </View>

          {/* Third row */}

          <View style={styles.statisticsRow}>

            <StatisticsCard
              title="Active days"
              value={activeDays}
              icon="calendar-outline"
            />

          </View>

        </View>

        {/* Weekly activity section */}

        <Text style={styles.sectionTitle}>
          Weekly Activity
        </Text>

        <WeeklyActivityChart
          activity={weeklyActivity}
          weeklyCompletedCount={weeklyCompletedCount}
        />

      </ScrollView>

    </SafeAreaView>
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
  },

  loadingContainer: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },

  title: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.text,
  },

  subtitle: {
    fontSize: 15,
    color: Colors.textMuted,
    marginTop: 8,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.text,
    marginTop: 32,
    marginBottom: 16,
  },

  statisticsContainer: {
    gap: 12,
  },

  statisticsRow: {
    flexDirection: 'row',
    gap: 12,
  },

  errorText: {
    fontSize: 15,
    color: Colors.error,
    textAlign: 'center',
  },

});