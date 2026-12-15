
import {
    useCallback,
    useMemo,
    useState,
} from 'react';

import { useFocusEffect } from 'expo-router';

// Custom hooks
import { useEssentials } from '@/hooks/useEssentials';

// Shared types
import type { WeeklyActivity } from '@/hooks/useProgress';

// Date utilities
import {
    formatDate,
    getStartOfWeek,
} from '@/utils/dateUtils';

export function useEssentialProgress() {

  // 1. Current date

  const [currentDate, setCurrentDate] = useState(
    () => new Date()
  );

  // 2. Retrieve shared essentials data

  const {
    data,
    isLoaded,
    error,
    enabledEssentials,
  } = useEssentials(currentDate);

  // 3. Refresh date when screen receives focus

  useFocusEffect(
    useCallback(() => {

      setCurrentDate(new Date());

    }, [])
  );

  // 4. Calculate completed essentials

  const completedEssentials = useMemo(() => {

    return data.completions.filter(
      item => item.completed
    );

  }, [data.completions]);

  // 5. Calculate today's completed essentials

  const completedToday = useMemo(() => {

    const todayKey = formatDate(currentDate);

    return completedEssentials.filter(
      item => item.date === todayKey
    ).length;

  }, [completedEssentials, currentDate]);

  // 6. Calculate weekly self-care activity

  const weeklyActivity = useMemo<WeeklyActivity[]>(() => {

    const weekStart = getStartOfWeek(currentDate);

    const activity: WeeklyActivity[] = [];

    const dayLabels = [
      'Sun',
      'Mon',
      'Tue',
      'Wed',
      'Thu',
      'Fri',
      'Sat',
    ];

    for (let index = 0; index < 7; index++) {

      const date = new Date(weekStart);

      date.setDate(
        weekStart.getDate() + index
      );

      const dateKey = formatDate(date);

      const completed = completedEssentials.filter(
        item => item.date === dateKey
      ).length;

      activity.push({
        date: dateKey,
        day: dayLabels[date.getDay()],
        completed,
      });

    }

    return activity;

  }, [completedEssentials, currentDate]);

  // 7. Calculate weekly completed essentials

  const weeklyCompletedCount = useMemo(() => {

    return weeklyActivity.reduce(
      (total, day) => total + day.completed,
      0
    );

  }, [weeklyActivity]);

  // 8. Calculate active self-care days this week

  const activeDays = useMemo(() => {

    return weeklyActivity.filter(
      day => day.completed > 0
    ).length;

  }, [weeklyActivity]);

  // 9. Calculate all-time completed essentials

  const totalCompleted = completedEssentials.length;

  // 10. Export progress statistics

  return {

    isLoaded,
    error,

    completedToday,
    totalCompleted,
    activeDays,

    enabledCount: enabledEssentials.length,

    weeklyActivity,
    weeklyCompletedCount,

  };
}
