
import { useEffect, useRef, useState } from 'react';
import { Alert } from 'react-native';

import type { Task } from '@/types/task';

import {
  formatDate,
  getStartOfWeek,
} from '@/utils/dateUtils';

import {
  getSavedTasks,
  getStorageGeneration,
  saveTasks,
} from '@/services/storage';

export function useTasks() {

  // 1. Storage session

  const storageGeneration = useRef(
    getStorageGeneration()
  );

  // 2. Calendar states

  const [selectedDate, setSelectedDate] = useState(
    () => new Date()
  );

  const [weekStart, setWeekStart] = useState(
    () => getStartOfWeek(new Date())
  );

  const selectedDateKey = formatDate(selectedDate);
  const todayKey = formatDate(new Date());

  // Calendar date restrictions

  const isToday = selectedDateKey === todayKey;

  const isFutureDate =
    selectedDateKey > todayKey;

  const isPastDate =
    selectedDateKey < todayKey;

  const canCompleteTasks = isToday;

  // 3. Task states

  const [tasks, setTasks] = useState<Task[]>([]);

  const [newTask, setNewTask] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);
  const [storageError, setStorageError] = useState('');

  // 4. Editing states

  const [editingId, setEditingId] =
    useState<number | null>(null);

  const [editingTitle, setEditingTitle] = useState('');

  // 5. Load saved tasks

  useEffect(() => {

    let isMounted = true;

    async function loadTasks() {

      try {

        const savedTasks = await getSavedTasks();

        if (!isMounted) return;

        if (
          storageGeneration.current !==
          getStorageGeneration()
        ) {
          return;
        }

        if (savedTasks !== null) {

          const migratedTasks: Task[] = savedTasks.map(
            task => ({
              ...task,
              date: task.date || formatDate(new Date()),
            })
          );

          setTasks(migratedTasks);

        } else {

          setTasks([]);

        }

        setIsLoaded(true);

      } catch (error) {

        console.error('Failed to load tasks:', error);

        if (isMounted) {

          setStorageError(
            'Unable to load saved tasks.'
          );

        }

      }
    }

    loadTasks();

    return () => {
      isMounted = false;
    };

  }, []);

  // 6. Automatically save tasks

  useEffect(() => {

    if (!isLoaded) return;

    let isMounted = true;

    async function persistTasks() {

      try {

        await saveTasks(
          tasks,
          storageGeneration.current
        );

        if (isMounted) {
          setStorageError('');
        }

      } catch (error) {

        console.error('Failed to save tasks:', error);

        if (isMounted) {

          setStorageError(
            'Unable to save your tasks.'
          );

        }

      }
    }

    persistTasks();

    return () => {
      isMounted = false;
    };

  }, [tasks, isLoaded]);

  // 7. Filter daily tasks

  const dailyTasks = tasks.filter(
    task => task.date === selectedDateKey
  );

  const completedCount = dailyTasks.filter(
    task => task.completed
  ).length;

  // 8. Cancel editing

  function cancelEdit() {

    setEditingId(null);
    setEditingTitle('');

  }

  // 9. Calendar navigation

  function changeWeek(direction: number) {

    const nextWeek = new Date(weekStart);

    nextWeek.setDate(
      nextWeek.getDate() + direction * 7
    );

    const nextSelectedDate = new Date(selectedDate);

    nextSelectedDate.setDate(
      nextSelectedDate.getDate() + direction * 7
    );

    setWeekStart(nextWeek);
    setSelectedDate(nextSelectedDate);

    cancelEdit();
    setNewTask('');

  }

  function selectDate(date: Date) {

    setSelectedDate(date);

    cancelEdit();
    setNewTask('');

  }

  function goToToday() {

    const today = new Date();

    setSelectedDate(today);
    setWeekStart(getStartOfWeek(today));

    cancelEdit();
    setNewTask('');

  }

  // 10. Check whether task session is active

  function isActiveSession() {

    return (
      isLoaded &&
      storageGeneration.current ===
        getStorageGeneration()
    );

  }

  // 11. Complete or uncomplete a task

  function toggleTask(id: number) {

    if (!isActiveSession()) return;

    // Always check the actual current date

    const currentTodayKey = formatDate(new Date());

    // Prevent completion outside today's date

    if (selectedDateKey !== currentTodayKey) {

      return;

    }

    setTasks(previousTasks =>
      previousTasks.map(task => {

        // Only today's tasks can be completed

        if (
          task.id !== id ||
          task.date !== currentTodayKey
        ) {
          return task;
        }

        return {

          ...task,
          completed: !task.completed,

        };

      })
    );

  }

  // 12. Create a task

  function addTask() {

    const title = newTask.trim();

    if (!isActiveSession() || !title) return;

    const currentTodayKey = formatDate(new Date());

    // Prevent creating tasks for past dates

    if (selectedDateKey < currentTodayKey) {
      return;
    }

    const task: Task = {

      id: Date.now(),
      title,
      completed: false,
      date: selectedDateKey,

    };

    setTasks(previousTasks => [
      ...previousTasks,
      task,
    ]);

    setNewTask('');

  }

  // 13. Edit a task

  function startEditing(task: Task) {

    if (!isActiveSession()) return;

    const currentTodayKey = formatDate(new Date());

    // Prevent editing historical tasks

    if (task.date < currentTodayKey) {
      return;
    }

    setEditingId(task.id);
    setEditingTitle(task.title);

  }

  function saveEdit() {

    const title = editingTitle.trim();

    if (
      !isActiveSession() ||
      !title ||
      editingId === null
    ) {
      return;
    }

    const currentTodayKey = formatDate(new Date());

    setTasks(previousTasks =>
      previousTasks.map(task => {

        if (
          task.id !== editingId ||
          task.date < currentTodayKey
        ) {
          return task;
        }

        return {
          ...task,
          title,
        };

      })
    );

    cancelEdit();

  }

  // 14. Delete a task

  function deleteTask(id: number) {

    if (!isActiveSession()) return;

    Alert.alert(
      'Remove this small step?',
      'You can always add it again whenever you are ready.',
      [
        {
          text: 'Keep it',
          style: 'cancel',
        },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => {

            if (!isActiveSession()) return;

            setTasks(previousTasks =>
              previousTasks.filter(
                task => task.id !== id
              )
            );

            if (editingId === id) {
              cancelEdit();
            }

          },
        },
      ]
    );

  }

  // 15. Reset local task state

  function resetTasks() {

    setIsLoaded(false);
    setTasks([]);
    setNewTask('');
    setStorageError('');

    cancelEdit();
    goToToday();

  }

  // 16. Export states and functions

  return {

    selectedDate,
    selectedDateKey,
    todayKey,
    weekStart,

    isToday,
    isFutureDate,
    isPastDate,
    canCompleteTasks,

    changeWeek,
    selectDate,
    goToToday,

    tasks,
    dailyTasks,
    completedCount,
    newTask,
    setNewTask,
    addTask,
    toggleTask,
    deleteTask,

    editingId,
    editingTitle,
    setEditingTitle,
    startEditing,
    saveEdit,
    cancelEdit,

    resetTasks,

    isLoaded,
    storageError,

  };

}
