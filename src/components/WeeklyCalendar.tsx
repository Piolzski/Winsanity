
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { Feather } from '@expo/vector-icons';

import { Colors } from '@/constants/colors';

import {
  FontFamily,
  FontSize,
  Radius,
  Sizes,
  Spacing,
} from '@/constants/theme';

import type { Task } from '@/types/task';

import {
  formatDate,
  formatDisplayDate,
  getWeekDays,
} from '@/utils/dateUtils';

// 1. Component properties

type WeeklyCalendarProps = {
  selectedDate: Date;
  weekStart: Date;
  tasks: Task[];
  onSelectDate: (date: Date) => void;
  onChangeWeek: (direction: number) => void;
  onGoToToday: () => void;
};

// 2. Weekly calendar component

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

        <Text
          style={styles.monthTitle}
          accessibilityRole="header"
        >
          {monthTitle}
        </Text>

        <View style={styles.navigation}>

          {/* Previous week */}

          <Pressable
            style={({ pressed }) => [
              styles.navigationButton,
              pressed && styles.pressedButton,
            ]}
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
            style={({ pressed }) => [
              styles.navigationButton,
              pressed && styles.pressedButton,
            ]}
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
              style={({ pressed }) => [
                styles.dayButton,
                isToday && styles.todayDay,
                isSelected && styles.selectedDay,
                pressed && styles.pressedButton,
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
                numberOfLines={1}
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
          style={({ pressed }) => [
            styles.todayButton,
            pressed && styles.pressedButton,
          ]}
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

// 3. Component styling

const styles = StyleSheet.create({

  container: {
    marginTop: Spacing.xl,
  },

  // Calendar header

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },

  monthTitle: {
    flex: 1,
    fontFamily: FontFamily.semibold,
    fontSize: FontSize.subtitle,
    color: Colors.primary,
  },

  navigation: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  navigationButton: {
    width: Sizes.minTouchTarget,
    height: Sizes.minTouchTarget,
    borderRadius: Radius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Calendar days

  weekRow: {
    flexDirection: 'row',
    gap: Spacing.xs,
  },

  dayButton: {
    flex: 1,
    minWidth: 0,
    minHeight: 80,
    borderRadius: Radius.md,
    borderWidth: 1.5,
    borderColor: 'transparent',
    backgroundColor: Colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.sm,
  },

  todayDay: {
    borderColor: Colors.secondary,
  },

  selectedDay: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },

  dayLabel: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.caption,
    color: Colors.textSecondary,
    marginBottom: Spacing.xs,
  },

  dayNumber: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.body,
    color: Colors.primary,
  },

  selectedDayText: {
    color: Colors.white,
  },

  // Task indicators

  taskDot: {
    width: 5,
    height: 5,
    borderRadius: Radius.round,
    backgroundColor: 'transparent',
    marginTop: Spacing.sm,
  },

  visibleDot: {
    backgroundColor: Colors.secondary,
  },

  selectedDot: {
    backgroundColor: Colors.white,
  },

  // Selected date

  selectedDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: Spacing.sm,
    gap: Spacing.sm,
  },

  selectedDateText: {
    flex: 1,
    fontFamily: FontFamily.medium,
    fontSize: FontSize.small,
    color: Colors.textSecondary,
  },

  todayButton: {
    minHeight: Sizes.minTouchTarget,
    minWidth: Sizes.minTouchTarget,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    borderRadius: Radius.md,
  },

  todayText: {
    fontFamily: FontFamily.semibold,
    fontSize: FontSize.small,
    color: Colors.secondary,
  },

  // Interaction feedback

  pressedButton: {
    opacity: 0.7,
  },

});
