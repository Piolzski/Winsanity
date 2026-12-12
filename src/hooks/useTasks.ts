
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { Alert } from 'react-native';

import type { Task } from '@/types/task';
import {
    formatDate,
    getStartOfWeek,
} from '@/utils/dateUtils';

const STORAGE_KEY = 'winsanity_tasks';

export function useTasks() {

  // 1. Calendar states

  const [selectedDate, setSelectedDate] = useState(
    () => new Date()
  );

  const [weekStart, setWeekStart] = useState(
    () => getStartOfWeek(new Date())
  );

  const selectedDateKey = formatDate(selectedDate);
  const todayKey = formatDate(new Date());

  // 2. Task states

  const [tasks, setTasks] = useState<Task[]>(() => [
    {
      id: 1,
      title: 'Drink a glass of water',
      completed: false,
      date: todayKey,
    },
    {
      id: 2,
      title: 'Take a short walk',
      completed: false,
      date: todayKey,
    },
    {
      id: 3,
      title: 'Make your bed',
      completed: false,
      date: todayKey,
    },
  ]);

  const [newTask, setNewTask] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);
  const [storageError, setStorageError] = useState('');

  // 3. Editing states

  const [editingId, setEditingId] =
    useState<number | null>(null);

  const [editingTitle, setEditingTitle] = useState('');

  // 4. Load saved tasks

  useEffect(() => {
    async function loadTasks() {
      try {
        const savedTasks = await AsyncStorage.getItem(
          STORAGE_KEY
        );

        if (savedTasks !== null) {
          const parsedTasks = JSON.parse(savedTasks);

          if (!Array.isArray(parsedTasks)) {
            throw new Error('Invalid saved tasks');
          }

          const migratedTasks: Task[] = parsedTasks.map(
            task => ({
              ...task,
              date: task.date || formatDate(new Date()),
            })
          );

          setTasks(migratedTasks);
        }

        setIsLoaded(true);

      } catch (error) {
        console.error('Failed to load tasks:', error);
        setStorageError('Unable to load saved tasks.');
      }
    }

    loadTasks();
  }, []);

  // 5. Automatically save tasks

  useEffect(() => {
    if (!isLoaded) return;

    async function saveTasks() {
      try {
        await AsyncStorage.setItem(
          STORAGE_KEY,
          JSON.stringify(tasks)
        );

        setStorageError('');

      } catch (error) {
        console.error('Failed to save tasks:', error);
        setStorageError('Unable to save your tasks.');
      }
    }

    saveTasks();
  }, [tasks, isLoaded]);

  // 6. Filter daily tasks

  const dailyTasks = tasks.filter(
    task => task.date === selectedDateKey
  );

  const completedCount = dailyTasks.filter(
    task => task.completed
  ).length;

  // 7. Cancel editing

  function cancelEdit() {
    setEditingId(null);
    setEditingTitle('');
  }

  // 8. Calendar navigation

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

  // 9. Complete or uncomplete a task

  function toggleTask(id: number) {
    if (!isLoaded) return;

    setTasks(previousTasks =>
      previousTasks.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }

  // 10. Create a task

  function addTask() {
    const title = newTask.trim();

    if (!isLoaded || !title) return;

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

  // 11. Edit a task

  function startEditing(task: Task) {
    setEditingId(task.id);
    setEditingTitle(task.title);
  }

  function saveEdit() {
    const title = editingTitle.trim();

    if (!isLoaded || !title || editingId === null) {
      return;
    }

    setTasks(previousTasks =>
      previousTasks.map(task =>
        task.id === editingId
          ? { ...task, title }
          : task
      )
    );

    cancelEdit();
  }

  // 12. Delete a task

  function deleteTask(id: number) {
    if (!isLoaded) return;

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
            setTasks(previousTasks =>
              previousTasks.filter(task => task.id !== id)
            );

            if (editingId === id) {
              cancelEdit();
            }
          },
        },
      ]
    );
  }

  // 13. Export states and functions

  return {
    selectedDate,
    selectedDateKey,
    todayKey,
    weekStart,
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

    isLoaded,
    storageError,
  };
}
