
import {
    StyleSheet,
    Text,
    View,
} from 'react-native';

// Shared types
import type { WeeklyActivity } from '@/hooks/useProgress';

// Shared colors
import { Colors } from '@/constants/colors';

// 1. Component props

type WeeklyEssentialChartProps = {
  activity: WeeklyActivity[];
  weeklyCompletedCount: number;
};

// 2. Chart component

export default function WeeklyEssentialChart({
  activity,
  weeklyCompletedCount,
}: WeeklyEssentialChartProps) {

  // 3. Calculate maximum chart value

  const maxCompleted = Math.max(
    1,
    ...activity.map(day => day.completed)
  );

  const chartHeight = 100;

  // 4. Render chart

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Small acts of self-care
      </Text>

      <Text style={styles.subtitle}>
        Every little effort counts.
      </Text>

      {/* Weekly chart */}

      <View style={styles.chart}>

        {activity.map(day => {

          const barHeight =
            (day.completed / maxCompleted) *
            chartHeight;

          return (

            <View
              key={day.date}
              style={styles.dayColumn}
              accessible
              accessibilityLabel={
                `${day.day}: ${day.completed} completed essentials`
              }
            >

              <Text style={styles.count}>
                {day.completed}
              </Text>

              <View style={styles.barContainer}>

                <View
                  style={[
                    styles.bar,
                    {
                      height: Math.max(
                        barHeight,
                        4
                      ),
                      opacity:
                        day.completed > 0
                          ? 1
                          : 0.2,
                    },
                  ]}
                />

              </View>

              <Text style={styles.dayLabel}>
                {day.day}
              </Text>

            </View>

          );
        })}

      </View>

      {/* Weekly summary */}

      <View style={styles.summary}>

        <Text style={styles.summaryCount}>
          {weeklyCompletedCount}
        </Text>

        <Text style={styles.summaryText}>
          {weeklyCompletedCount === 1
            ? 'small act of self-care this week'
            : 'small acts of self-care this week'}
        </Text>

      </View>

      {/* Gentle encouragement */}

      <Text style={styles.encouragement}>

        {weeklyCompletedCount === 0
          ? 'There is no rush. You can start whenever you feel ready.'
          : 'Taking care of yourself is a win, too.'}

      </Text>

    </View>
  );
}

// 5. Component styling

const styles = StyleSheet.create({

  container: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 20,
  },

  title: {
    fontSize: 16,
    fontFamily: 'Nunito_700Bold',
    color: Colors.text,
  },

  subtitle: {
    fontSize: 13,
    fontFamily: 'Nunito_400Regular',
    color: Colors.textMuted,
    marginTop: 4,
  },

  chart: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 24,
    gap: 4,
  },

  dayColumn: {
    flex: 1,
    alignItems: 'center',
  },

  count: {
    fontSize: 12,
    fontFamily: 'Nunito_600SemiBold',
    color: Colors.textMuted,
    marginBottom: 8,
  },

  barContainer: {
    height: 100,
    width: '100%',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },

  bar: {
    width: '65%',
    maxWidth: 28,
    backgroundColor: Colors.primary,
    borderRadius: 6,
  },

  dayLabel: {
    fontSize: 11,
    fontFamily: 'Nunito_600SemiBold',
    color: Colors.textMuted,
    marginTop: 8,
  },

  summary: {
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    marginTop: 24,
    paddingTop: 20,
  },

  summaryCount: {
    fontSize: 30,
    fontFamily: 'Nunito_700Bold',
    color: Colors.primary,
  },

  summaryText: {
    fontSize: 13,
    fontFamily: 'Nunito_600SemiBold',
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: 4,
  },

  encouragement: {
    fontSize: 13,
    fontFamily: 'Nunito_400Regular',
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 20,
    marginTop: 16,
  },

});
