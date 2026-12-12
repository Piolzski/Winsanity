
import {
    Pressable,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { Feather } from '@expo/vector-icons';

import { Colors } from '../constants/colors';
import type { Task } from '../types/task';

import {
    formatDate,
    formatDisplayDate,
    getWeekDays,
} from '../utils/dateUtils';

// Component properties

type WeeklyCalendarProps = {
  selectedDate: Date;
  weekStart: Date;
  tasks: Task[];
  onSelectDate: (date: Date) => void;
  onChangeWeek: (direction: number) => void;
  onGoToToday: () => void;
};

// Weekly calendar component

export default function WeeklyCalendar({
  selectedDate,
  weekStart,
  tasks,
  onSelectDate,
  onChangeWeek,
  onGoToToday,
}: WeeklyCalendarProps) {

  const weekDays = getWeekDays(weekStart);
  const selectedDateKey = formatDate(selectedDate);
  const todayKey = formatDate(new Date());

  const monthTitle = selectedDate.toLocaleDateString(
    'en-US',
    {
      month: 'long',
      year: 'numeric',
    }
  );

  return (
    <View style={styles.container}>

      {/* Calendar header */}

      <View style={styles.header}>

        <Text style={styles.monthTitle}>
          {monthTitle}
        </Text>

        <View style={styles.navigation}>

          {/* Previous week */}

          <Pressable
            style={styles.navigationButton}
            onPress={() => onChangeWeek(-1)}
            accessibilityRole="button"
            accessibilityLabel="Previous week"
          >
            <Feather
              name="chevron-left"
              size={22}
              color={Colors.secondary}
            />
          </Pressable>

          {/* Next week */}

          <Pressable
            style={styles.navigationButton}
            onPress={() => onChangeWeek(1)}
            accessibilityRole="button"
            accessibilityLabel="Next week"
          >
            <Feather
              name="chevron-right"
              size={22}
              color={Colors.secondary}
            />
          </Pressable>

        </View>

      </View>

      {/* Calendar days */}

      <View style={styles.weekRow}>

        {weekDays.map((date: Date) => {

          const dateKey = formatDate(date);

          const isSelected =
            dateKey === selectedDateKey;

          const isToday =
            dateKey === todayKey;

          const hasTasks = tasks.some(
            task => task.date === dateKey
          );

          const dayLabel = date.toLocaleDateString(
            'en-US',
            {
              weekday: 'short',
            }
          );

          return (
            <Pressable
              key={dateKey}
              style={[
                styles.dayButton,
                isToday && styles.todayDay,
                isSelected && styles.selectedDay,
              ]}
              onPress={() => onSelectDate(date)}
              accessibilityRole="button"
              accessibilityLabel={
                `${formatDisplayDate(date)}${
                  isToday ? ', Today' : ''
                }${hasTasks ? ', Has small steps' : ''}`
              }
              accessibilityState={{
                selected: isSelected,
              }}
            >

              {/* Day name */}

              <Text
                style={[
                  styles.dayLabel,
                  isSelected && styles.selectedDayText,
                ]}
              >
                {dayLabel}
              </Text>

              {/* Day number */}

              <Text
                style={[
                  styles.dayNumber,
                  isSelected && styles.selectedDayText,
                ]}
              >
                {date.getDate()}
              </Text>

              {/* Task indicator */}

              <View
                style={[
                  styles.taskDot,
                  hasTasks && styles.visibleDot,
                  hasTasks &&
                    isSelected &&
                    styles.selectedDot,
                ]}
              />

            </Pressable>
          );
        })}

      </View>

      {/* Selected date and Today button */}

      <View style={styles.selectedDateRow}>

        <Text style={styles.selectedDateText}>
          {formatDisplayDate(selectedDate)}
        </Text>

        <Pressable
          style={styles.todayButton}
          onPress={onGoToToday}
          accessibilityRole="button"
          accessibilityLabel="Return to today"
        >
          <Text style={styles.todayText}>
            Today
          </Text>
        </Pressable>

      </View>

    </View>
  );
}

// Component styles

const styles = StyleSheet.create({

  container: {
    marginTop: 28,
  },

  // Calendar header

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  monthTitle: {
    flex: 1,
    fontSize: 19,
    fontWeight: '600',
    color: Colors.primary,
  },

  navigation: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  navigationButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Calendar days

  weekRow: {
    flexDirection: 'row',
    gap: 4,
  },

  dayButton: {
    flex: 1,
    minWidth: 0,
    minHeight: 76,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'transparent',
    backgroundColor: Colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
  },

  todayDay: {
    borderColor: Colors.secondary,
  },

  selectedDay: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },

  dayLabel: {
    fontSize: 10,
    color: Colors.textSecondary,
    marginBottom: 6,
  },

  dayNumber: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.primary,
  },

  selectedDayText: {
    color: Colors.white,
  },

  // Task indicators

  taskDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'transparent',
    marginTop: 6,
  },

  visibleDot: {
    backgroundColor: Colors.secondary,
  },

  selectedDot: {
    backgroundColor: Colors.progressTrack,
  },

  // Selected date

  selectedDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },

  selectedDateText: {
    flex: 1,
    fontSize: 13,
    color: Colors.textSecondary,
  },

  todayButton: {
    minHeight: 44,
    justifyContent: 'center',
    paddingHorizontal: 10,
  },

  todayText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.secondary,
  },

});
