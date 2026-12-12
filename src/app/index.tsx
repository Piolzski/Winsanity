
import { Feather } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const STORAGE_KEY = 'winsanity_tasks';

// Task structure

type Task = {
  id: number;
  title: string;
  completed: boolean;
  date: string;
};

// Convert a date into YYYY-MM-DD using local time

function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

// Get the Monday of the selected week

function getStartOfWeek(date: Date): Date {
  const result = new Date(date);
  const day = result.getDay();
  const difference = (day + 6) % 7;

  result.setDate(result.getDate() - difference);

  return result;
}

// Generate seven calendar days

function getWeekDays(startDate: Date): Date[] {
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date(startDate);
    date.setDate(date.getDate() + index);

    return date;
  });
}

export default function Index() {

  // Calendar states

  const [selectedDate, setSelectedDate] = useState(new Date());

  const [weekStart, setWeekStart] = useState(
    getStartOfWeek(new Date())
  );

  const selectedDateKey = formatDate(selectedDate);
  const todayKey = formatDate(new Date());

  const weekDays = getWeekDays(weekStart);

  // Task states

  const [tasks, setTasks] = useState<Task[]>([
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

  // Editing states

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingTitle, setEditingTitle] = useState('');

  // Load saved tasks

  useEffect(() => {
    async function loadTasks() {
      try {
        const savedTasks = await AsyncStorage.getItem(STORAGE_KEY);

        if (savedTasks !== null) {
          const parsedTasks = JSON.parse(savedTasks);

          if (!Array.isArray(parsedTasks)) {
            throw new Error('Invalid saved tasks');
          }

          // Migrate older tasks without assigned dates

          const migratedTasks = parsedTasks.map(task => ({
            ...task,
            date: task.date || formatDate(new Date()),
          }));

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

  // Automatically save tasks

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

  // Filter tasks by selected date

  const dailyTasks = tasks.filter(
    task => task.date === selectedDateKey
  );

  // Daily progress

  const completedCount = dailyTasks.filter(
    task => task.completed
  ).length;

  const progress = dailyTasks.length > 0
    ? completedCount / dailyTasks.length
    : 0;

  // Calendar navigation

  function changeWeek(direction: number) {
    const nextWeek = new Date(weekStart);
    nextWeek.setDate(nextWeek.getDate() + direction * 7);

    const nextSelectedDate = new Date(selectedDate);
    nextSelectedDate.setDate(
      nextSelectedDate.getDate() + direction * 7
    );

    setWeekStart(nextWeek);
    setSelectedDate(nextSelectedDate);

    cancelEdit();
    setNewTask('');
  }

  // Select a calendar date

  function selectDate(date: Date) {
    setSelectedDate(date);
    cancelEdit();
    setNewTask('');
  }

  // Return to today

  function goToToday() {
    const today = new Date();

    setSelectedDate(today);
    setWeekStart(getStartOfWeek(today));

    cancelEdit();
    setNewTask('');
  }

  // Complete or uncomplete a task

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

  // Add a task to the selected date

  function addTask() {
    if (!isLoaded || !newTask.trim()) return;

    setTasks(previousTasks => [
      ...previousTasks,
      {
        id: Date.now(),
        title: newTask.trim(),
        completed: false,
        date: selectedDateKey,
      },
    ]);

    setNewTask('');
  }

  // Start editing

  function startEditing(task: Task) {
    setEditingId(task.id);
    setEditingTitle(task.title);
  }

  // Save edited task

  function saveEdit() {
    if (!isLoaded || !editingTitle.trim()) return;

    setTasks(previousTasks =>
      previousTasks.map(task =>
        task.id === editingId
          ? { ...task, title: editingTitle.trim() }
          : task
      )
    );

    cancelEdit();
  }

  // Cancel editing

  function cancelEdit() {
    setEditingId(null);
    setEditingTitle('');
  }

  // Delete task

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

  // Loading screen

  if (!isLoaded) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <Text style={styles.title}>Winsanity.</Text>

        <Text style={styles.subtitle}>
          {storageError || 'Preparing your day...'}
        </Text>
      </SafeAreaView>
    );
  }

  // Main application

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >

        {/* Header */}

        <Text style={styles.label}>
          YOUR DAILY COMPANION
        </Text>

        <Text style={styles.title}>
          Winsanity.
        </Text>

        <Text style={styles.subtitle}>
          One small step at a time.
        </Text>

        {storageError !== '' && (
          <Text style={styles.errorText}>
            {storageError}
          </Text>
        )}

        {/* Calendar */}

        <View style={styles.calendarContainer}>

          {/* Calendar header */}

          <View style={styles.calendarHeader}>

            <Text style={styles.monthTitle}>
              {selectedDate.toLocaleDateString('en-US', {
                month: 'long',
                year: 'numeric',
              })}
            </Text>

            <View style={styles.calendarNavigation}>

              <Pressable
                style={styles.navigationButton}
                onPress={() => changeWeek(-1)}
                accessibilityRole="button"
                accessibilityLabel="Previous week"
              >
                <Feather
                  name="chevron-left"
                  size={22}
                  color="#607A61"
                />
              </Pressable>

              <Pressable
                style={styles.navigationButton}
                onPress={() => changeWeek(1)}
                accessibilityRole="button"
                accessibilityLabel="Next week"
              >
                <Feather
                  name="chevron-right"
                  size={22}
                  color="#607A61"
                />
              </Pressable>

            </View>

          </View>

          {/* Seven calendar days */}

          <View style={styles.weekRow}>

            {weekDays.map(date => {

              const dateKey = formatDate(date);

              const isSelected =
                dateKey === selectedDateKey;

              const isToday =
                dateKey === todayKey;

              const hasTasks = tasks.some(
                task => task.date === dateKey
              );

              return (
                <Pressable
                  key={dateKey}
                  style={[
                    styles.dayButton,
                    isToday && styles.todayDay,
                    isSelected && styles.selectedDay,
                  ]}
                  onPress={() => selectDate(date)}
                  accessibilityRole="button"
                  accessibilityLabel={date.toLocaleDateString(
                    'en-US',
                    { dateStyle: 'full' }
                  )}
                  accessibilityState={{
                    selected: isSelected,
                  }}
                >

                  <Text
                    style={[
                      styles.dayLabel,
                      isSelected && styles.selectedDayText,
                    ]}
                  >
                    {date.toLocaleDateString('en-US', {
                      weekday: 'short',
                    })}
                  </Text>

                  <Text
                    style={[
                      styles.dayNumber,
                      isSelected && styles.selectedDayText,
                    ]}
                  >
                    {date.getDate()}
                  </Text>

                  <View
                    style={[
                      styles.taskDot,
                      hasTasks && styles.visibleDot,
                      hasTasks && isSelected &&
                        styles.selectedDot,
                    ]}
                  />

                </Pressable>
              );
            })}

          </View>

          {/* Selected date */}

          <View style={styles.selectedDateRow}>

            <Text style={styles.selectedDateText}>
              {selectedDate.toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'long',
                day: 'numeric',
              })}
            </Text>

            <Pressable
              onPress={goToToday}
              style={styles.todayButton}
              accessibilityRole="button"
            >
              <Text style={styles.todayText}>
                Today
              </Text>
            </Pressable>

          </View>

        </View>

        {/* Progress card */}

        <View style={styles.progressCard}>

          <Text style={styles.cardTitle}>
            Every little step counts.
          </Text>

          <Text style={styles.cardSubtitle}>
            {dailyTasks.length === 0
              ? 'Start whenever you feel ready.'
              : completedCount === dailyTasks.length
                ? 'Take a moment to appreciate your progress.'
                : "You don't have to do everything."}
          </Text>

          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                { width: `${progress * 100}%` },
              ]}
            />
          </View>

          <Text style={styles.progressText}>
            {completedCount} of {dailyTasks.length} small steps
          </Text>

        </View>

        {/* Task section */}

        <Text style={styles.sectionTitle}>
          {selectedDateKey === todayKey
            ? 'Small steps for today'
            : 'Small steps for this day'}
        </Text>

        {/* Empty state */}

        {dailyTasks.length === 0 && (
          <View style={styles.emptyState}>

            <Feather
              name="sun"
              size={28}
              color="#607A61"
            />

            <Text style={styles.emptyTitle}>
              A fresh start.
            </Text>

            <Text style={styles.emptyText}>
              Add a small step whenever you're ready.
            </Text>

          </View>
        )}

        {/* Daily task list */}

        {dailyTasks.map(task => (
          <View key={task.id} style={styles.taskCard}>

            {editingId === task.id ? (

              <View style={styles.editContainer}>

                <TextInput
                  style={styles.editInput}
                  value={editingTitle}
                  onChangeText={setEditingTitle}
                  onSubmitEditing={saveEdit}
                  autoFocus
                  returnKeyType="done"
                  accessibilityLabel="Edit small step"
                />

                <View style={styles.editActions}>

                  <Pressable
                    style={styles.cancelButton}
                    onPress={cancelEdit}
                    accessibilityRole="button"
                  >
                    <Text style={styles.cancelText}>
                      Cancel
                    </Text>
                  </Pressable>

                  <Pressable
                    style={styles.saveButton}
                    onPress={saveEdit}
                    accessibilityRole="button"
                  >
                    <Text style={styles.saveText}>
                      Save
                    </Text>
                  </Pressable>

                </View>

              </View>

            ) : (

              <>

                <Pressable
                  style={styles.taskMain}
                  onPress={() => toggleTask(task.id)}
                  accessibilityRole="checkbox"
                  accessibilityState={{
                    checked: task.completed,
                  }}
                >

                  <View
                    style={[
                      styles.checkbox,
                      task.completed && styles.checked,
                    ]}
                  >
                    {task.completed && (
                      <Feather
                        name="check"
                        size={14}
                        color="#FFFFFF"
                      />
                    )}
                  </View>

                  <Text
                    style={[
                      styles.taskText,
                      task.completed && styles.completedText,
                    ]}
                  >
                    {task.title}
                  </Text>

                </Pressable>

                {/* Edit button */}

                <Pressable
                  style={styles.iconButton}
                  onPress={() => startEditing(task)}
                  accessibilityRole="button"
                  accessibilityLabel={`Edit ${task.title}`}
                >
                  <Feather
                    name="edit-2"
                    size={17}
                    color="#647264"
                  />
                </Pressable>

                {/* Delete button */}

                <Pressable
                  style={styles.iconButton}
                  onPress={() => deleteTask(task.id)}
                  accessibilityRole="button"
                  accessibilityLabel={`Remove ${task.title}`}
                >
                  <Feather
                    name="trash-2"
                    size={17}
                    color="#888888"
                  />
                </Pressable>

              </>

            )}

          </View>
        ))}

        {/* Add a small step */}

        <TextInput
          style={styles.input}
          placeholder="Something small to do..."
          placeholderTextColor="#888888"
          value={newTask}
          onChangeText={setNewTask}
          onSubmitEditing={addTask}
          returnKeyType="done"
          accessibilityLabel="New small step"
        />

        <Pressable
          style={styles.button}
          onPress={addTask}
          accessibilityRole="button"
        >
          <Text style={styles.buttonText}>
            + Add a small step
          </Text>
        </Pressable>

        {/* Encouraging footer */}

        <Text style={styles.footerText}>
          Even one small step is worth celebrating.
        </Text>

      </ScrollView>
    </SafeAreaView>
  );
}

// Application styling

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FAFAF8',
  },

  loadingContainer: {
    flex: 1,
    backgroundColor: '#FAFAF8',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },

  content: {
    padding: 24,
    paddingBottom: 40,
  },

  label: {
    fontSize: 11,
    letterSpacing: 1.5,
    color: '#777777',
    marginTop: 16,
  },

  title: {
    fontSize: 38,
    fontWeight: '700',
    color: '#242424',
    marginTop: 8,
  },

  subtitle: {
    fontSize: 15,
    color: '#777777',
    marginTop: 6,
  },

  errorText: {
    fontSize: 13,
    color: '#A33A3A',
    marginTop: 12,
  },

  // Calendar styling

  calendarContainer: {
    marginTop: 28,
  },

  calendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  monthTitle: {
    fontSize: 19,
    fontWeight: '600',
    color: '#293B30',
  },

  calendarNavigation: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  navigationButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },

  weekRow: {
    flexDirection: 'row',
    gap: 4,
  },

  dayButton: {
    flex: 1,
    minHeight: 76,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'transparent',
    backgroundColor: '#EBEFE8',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
  },

  todayDay: {
    borderColor: '#607A61',
  },

  selectedDay: {
    backgroundColor: '#293B30',
    borderColor: '#293B30',
  },

  dayLabel: {
    fontSize: 10,
    color: '#647264',
    marginBottom: 6,
  },

  dayNumber: {
    fontSize: 17,
    fontWeight: '600',
    color: '#293B30',
  },

  selectedDayText: {
    color: '#FFFFFF',
  },

  taskDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'transparent',
    marginTop: 6,
  },

  visibleDot: {
    backgroundColor: '#607A61',
  },

  selectedDot: {
    backgroundColor: '#D5DDD1',
  },

  selectedDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
  },

  selectedDateText: {
    flex: 1,
    fontSize: 13,
    color: '#647264',
  },

  todayButton: {
    paddingVertical: 12,
    paddingHorizontal: 10,
  },

  todayText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#607A61',
  },

  // Progress card

  progressCard: {
    backgroundColor: '#EBEFE8',
    borderRadius: 20,
    padding: 20,
    marginTop: 16,
  },

  cardTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#435644',
  },

  cardSubtitle: {
    fontSize: 13,
    color: '#647264',
    marginTop: 8,
    lineHeight: 20,
  },

  progressTrack: {
    height: 6,
    backgroundColor: '#D5DDD1',
    borderRadius: 10,
    marginTop: 20,
    overflow: 'hidden',
  },

  progressFill: {
    height: '100%',
    backgroundColor: '#607A61',
    borderRadius: 10,
  },

  progressText: {
    fontSize: 12,
    color: '#647264',
    marginTop: 10,
  },

  // Task list

  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#242424',
    marginTop: 28,
    marginBottom: 16,
  },

  taskCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E5E5E0',
    borderRadius: 14,
    padding: 12,
    marginBottom: 12,
    minHeight: 60,
  },

  taskMain: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 44,
  },

  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: '#A0A0A0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },

  checked: {
    backgroundColor: '#607A61',
    borderColor: '#607A61',
  },

  taskText: {
    flex: 1,
    fontSize: 15,
    color: '#242424',
  },

  completedText: {
    textDecorationLine: 'line-through',
    color: '#777777',
  },

  iconButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },

  // Editing

  editContainer: {
    flex: 1,
  },

  editInput: {
    borderWidth: 1,
    borderColor: '#D5DDD1',
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    color: '#242424',
  },

  editActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 12,
    gap: 10,
  },

  cancelButton: {
    padding: 12,
    borderRadius: 10,
  },

  cancelText: {
    color: '#777777',
    fontSize: 14,
  },

  saveButton: {
    backgroundColor: '#607A61',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
  },

  saveText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },

  // Empty state

  emptyState: {
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#EBEFE8',
    borderRadius: 14,
    marginBottom: 12,
  },

  emptyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#435644',
    marginTop: 12,
  },

  emptyText: {
    fontSize: 13,
    color: '#647264',
    textAlign: 'center',
    marginTop: 6,
  },

  // Add task

  input: {
    borderWidth: 1,
    borderColor: '#E5E5E0',
    borderRadius: 14,
    padding: 16,
    fontSize: 15,
    color: '#242424',
    marginTop: 12,
    marginBottom: 12,
  },

  button: {
    backgroundColor: '#293B30',
    borderRadius: 14,
    padding: 18,
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },

  footerText: {
    fontSize: 13,
    color: '#647264',
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 24,
    lineHeight: 20,
  },

});
