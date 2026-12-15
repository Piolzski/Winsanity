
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
import WeeklyEssentialChart from '@/components/WeeklyEssentialChart';

// Custom hooks
import { useEssentialProgress } from '@/hooks/useEssentialProgress';
import { useProgress } from '@/hooks/useProgress';

// Shared colors
import { Colors } from '@/constants/colors';

export default function ProgressScreen() {

  // 1. Regular task statistics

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

  // 2. Daily Essentials statistics

  const {
    isLoaded: isEssentialsLoaded,
    error: essentialsError,
    completedToday,
    activeDays: essentialActiveDays,
    enabledCount,
    weeklyActivity: essentialWeeklyActivity,
    weeklyCompletedCount: essentialWeeklyCompletedCount,
  } = useEssentialProgress();

  // 3. Task storage error

  if (storageError) {
    return (
      <SafeAreaView style={styles.loadingContainer}>

        <Text style={styles.errorText}>
          {storageError}
        </Text>

      </SafeAreaView>
    );
  }

  // 4. Loading screen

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

  // 5. Main progress screen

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

        {/* Regular task statistics */}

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

        {/* Regular weekly activity */}

        <Text style={styles.sectionTitle}>
          Weekly Activity
        </Text>

        <WeeklyActivityChart
          activity={weeklyActivity}
          weeklyCompletedCount={weeklyCompletedCount}
        />

        {/* Daily Essentials section */}

        <Text style={styles.sectionTitle}>
          Daily Essentials
        </Text>

        <Text style={styles.sectionDescription}>
          Taking care of yourself matters just as much
          as completing your tasks.
        </Text>

        {/* Daily Essentials error state */}

        {essentialsError ? (

          <View style={styles.messageCard}>

            <Text style={styles.errorText}>
              {essentialsError}
            </Text>

          </View>

        ) : !isEssentialsLoaded ? (

          <View style={styles.messageCard}>

            <ActivityIndicator
              size="small"
              color={Colors.primary}
            />

            <Text style={styles.messageText}>
              Loading your self-care progress...
            </Text>

          </View>

        ) : (

          <>

            {/* Disabled essentials notice */}

            {enabledCount === 0 && (

              <View style={styles.messageCard}>

                <Text style={styles.messageTitle}>
                  Go at your own pace
                </Text>

                <Text style={styles.messageText}>
                  You currently have no Daily Essentials
                  enabled. You can enable them anytime
                  in Settings if you wish.
                </Text>

              </View>

            )}

            {/* Daily Essentials statistics */}

            <View style={styles.statisticsContainer}>

              {/* First row */}

              <View style={styles.statisticsRow}>

                <StatisticsCard
                  title="Completed today"
                  value={completedToday}
                  icon="heart-outline"
                />

                <StatisticsCard
                  title="Completed this week"
                  value={essentialWeeklyCompletedCount}
                  icon="checkmark-circle-outline"
                />

              </View>

              {/* Second row */}

              <View style={styles.statisticsRow}>

                <StatisticsCard
                  title="Self-care days this week"
                  value={essentialActiveDays}
                  icon="calendar-outline"
                />

                <StatisticsCard
                  title="Enabled essentials"
                  value={enabledCount}
                  icon="leaf-outline"
                />

              </View>

            </View>

            {/* Weekly self-care activity */}

            <Text style={styles.sectionTitle}>
              Weekly Self-Care Activity
            </Text>

            <WeeklyEssentialChart
              activity={essentialWeeklyActivity}
              weeklyCompletedCount={
                essentialWeeklyCompletedCount
              }
            />

          </>

        )}

        {/* Gentle encouragement */}

        <View style={styles.footer}>

          <Text style={styles.footerText}>
            Progress looks different for everyone.
            Celebrate the little things and remember
            that showing up for yourself is already a win.
          </Text>

          <Text style={styles.footerMotto}>
            One small win at a time.
          </Text>

        </View>

      </ScrollView>

    </SafeAreaView>
  );
}

// 6. Screen-level styling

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

  sectionDescription: {
    fontSize: 14,
    fontFamily: 'Nunito_400Regular',
    color: Colors.textMuted,
    lineHeight: 21,
    marginBottom: 16,
  },

  statisticsContainer: {
    gap: 12,
  },

  statisticsRow: {
    flexDirection: 'row',
    gap: 12,
  },

  messageCard: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginBottom: 16,
    gap: 8,
  },

  messageTitle: {
    fontSize: 16,
    fontFamily: 'Nunito_700Bold',
    color: Colors.primary,
    textAlign: 'center',
  },

  messageText: {
    fontSize: 13,
    fontFamily: 'Nunito_400Regular',
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 20,
  },

  errorText: {
    fontSize: 15,
    color: Colors.error,
    textAlign: 'center',
  },

  footer: {
    marginTop: 32,
    paddingHorizontal: 12,
    alignItems: 'center',
    gap: 12,
  },

  footerText: {
    fontSize: 13,
    fontFamily: 'Nunito_400Regular',
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 21,
  },

  footerMotto: {
    fontSize: 14,
    fontFamily: 'Nunito_700Bold',
    color: Colors.primary,
    textAlign: 'center',
  },

});
