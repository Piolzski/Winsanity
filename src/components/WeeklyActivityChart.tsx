
import {
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { Colors } from '@/constants/colors';

import type { WeeklyActivity } from '@/hooks/useProgress';

// Component properties

interface WeeklyActivityChartProps {
  activity: WeeklyActivity[];
  weeklyCompletedCount: number;
}

// Chart configuration

const CHART_HEIGHT = 120;
const BAR_WIDTH = 24;

// Reusable weekly activity chart

export default function WeeklyActivityChart({
  activity,
  weeklyCompletedCount,
}: WeeklyActivityChartProps) {

  // 1. Find the highest completed task count

  const maxCompleted = Math.max(
    ...activity.map(day => day.completed),
    1
  );


  return (
    <View style={styles.card}>

      {/* Chart header */}

      <Text style={styles.title}>
        Your small steps this week
      </Text>

      <Text style={styles.subtitle}>
        Completed tasks per day
      </Text>

      {/* Weekly bar chart */}

      <View style={styles.chartContainer}>

        {activity.map(day => {

          // Calculate the height of each bar

          const barHeight = Math.max(
            0,
            Math.min(
              CHART_HEIGHT,
              (day.completed / maxCompleted) * CHART_HEIGHT
            )
          );

          return (

            <View
              key={day.date}
              style={styles.barColumn}
              accessible
              accessibilityLabel={
                `${day.day}: ${day.completed} completed tasks`
              }
            >

              {/* Completed task count */}

              <Text style={styles.barValue}>
                {day.completed}
              </Text>

              {/* Bar background */}

              <View style={styles.barTrack}>

                {/* Completed task bar */}

                <View
                  style={[
                    styles.bar,
                    {
                      height: barHeight,
                    },
                  ]}
                />

              </View>

              {/* Day label */}

              <Text style={styles.dayLabel}>
                {day.day}
              </Text>

            </View>

          );

        })}

      </View>

      {/* Divider */}

      <View style={styles.divider} />

      {/* Weekly summary */}

      <View style={styles.summaryContainer}>

        <Ionicons
          name="checkmark-circle-outline"
          size={22}
          color={Colors.primary}
        />

        <Text style={styles.summaryText}>

          {weeklyCompletedCount === 0
            ? 'Every small step is a new beginning.'
            : `${weeklyCompletedCount} small ${
                weeklyCompletedCount === 1
                  ? 'step'
                  : 'steps'
              } completed this week.`}

        </Text>

      </View>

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
    padding: 16,
  },

  title: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
  },

  subtitle: {
    fontSize: 13,
    color: Colors.textMuted,
    marginTop: 6,
  },

  chartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 170,
    marginTop: 24,
  },

  barColumn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },

  barValue: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primary,
    marginBottom: 8,
  },

  barTrack: {
    height: CHART_HEIGHT,
    width: BAR_WIDTH,
    backgroundColor: Colors.background,
    borderRadius: 6,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },

  bar: {
    width: BAR_WIDTH,
    backgroundColor: Colors.primary,
    borderRadius: 6,
  },

  dayLabel: {
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 10,
  },

  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: 20,
  },

  summaryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  summaryText: {
    flex: 1,
    fontSize: 13,
    fontWeight: '500',
    color: Colors.primary,
    lineHeight: 20,
  },

});
