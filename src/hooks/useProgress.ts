import AsyncStorage from '@react-native-async-storage/async-storage';

import { useCallback, useMemo, useState } from 'react';

import { useFocusEffect } from 'expo-router';

import type { Task } from '@/types/task';

import {
    formatDate,
    getStartOfWeek,
} from '@/utils/dateUtils';

// Existing task storage key
const STORAGE_KEY = 'winsanity_tasks';

// Weekly activity structure
export interface WeeklyActivity {
  date: string;
  day: string;
  completed: number;
}

export function useProgress() {

  // 1. Progress states

  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [storageError, setStorageError] = useState('');

  const [currentDate, setCurrentDate] = useState(
    () => new Date()
  );

  // 2. Retrieve saved tasks

  useFocusEffect(
    useCallback(() => {

      let isActive = true;

      setCurrentDate(new Date());

      async function loadTasks() {

        try {

          const savedTasks = await AsyncStorage.getItem(
            STORAGE_KEY
          );

          let loadedTasks: Task[] = [];

          if (savedTasks !== null) {

            const parsedTasks = JSON.parse(savedTasks);

            if (!Array.isArray(parsedTasks)) {
              throw new Error('Invalid saved tasks');
            }

            loadedTasks = parsedTasks.map(task => ({
              ...task,
              date: task.date || formatDate(new Date()),
            }));

          }

          if (isActive) {
            setTasks(loadedTasks);
            setStorageError('');
          }

        } catch (error) {

          console.error('Failed to load progress:', error);

          if (isActive) {
            setStorageError(
              'Unable to load your progress.'
            );
          }

        } finally {

          if (isActive) {
            setIsLoaded(true);
          }

        }
      }

      loadTasks();

      return () => {
        isActive = false;
      };

    }, [])
  );

  // 3. Calculate task statistics

  const statistics = useMemo(() => {

    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(
      task => task.completed
    );

    const completedCount = completedTasks.length;

    const remainingCount =
      totalTasks - completedCount;

    const completionRate =
      totalTasks > 0
        ? Math.round((completedCount / totalTasks) * 100)
        : 0;

    const activeDays = new Set(
      completedTasks.map(task => task.date)
    ).size;

    return {
      totalTasks,
      completedCount,
      remainingCount,
      completionRate,
      activeDays,
    };

  }, [tasks]);

  // 4. Calculate weekly activity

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

      const completed = tasks.filter(
        task =>
          task.date === dateKey &&
          task.completed
      ).length;

      activity.push({
        date: dateKey,
        day: dayLabels[date.getDay()],
        completed,
      });

    }

    return activity;

  }, [tasks, currentDate]);

  // 5. Calculate total weekly completed tasks

  const weeklyCompletedCount = useMemo(() => {

    return weeklyActivity.reduce(
      (total, day) => total + day.completed,
      0
    );

  }, [weeklyActivity]);

  // 6. Export states and statistics

  return {
    tasks,
    isLoaded,
    storageError,

    totalTasks: statistics.totalTasks,
    completedCount: statistics.completedCount,
    remainingCount: statistics.remainingCount,
    completionRate: statistics.completionRate,
    activeDays: statistics.activeDays,

    weeklyActivity,
    weeklyCompletedCount,
  };
}