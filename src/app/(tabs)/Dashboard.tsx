import { useCallback, useState } from 'react';

import { useFocusEffect } from 'expo-router';

import {
    ScrollView,
    StyleSheet,
    Text,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

// Components
import AddTask from '@/components/AddTask';
import EmptyState from '@/components/EmptyState';
import Header from '@/components/Header';
import ProgressCard from '@/components/ProgressCard';
import TaskCard from '@/components/TaskCard';
import WeeklyCalendar from '@/components/WeeklyCalendar';

// Custom hook
import { useTasks } from '@/hooks/useTasks';

// Storage service
import { getUserProfile } from '@/services/storage';

// Shared colors
import { Colors } from '@/constants/colors';

// Goal labels
const goalLabels: Record<string, string> = {
  routine: 'Build healthier daily routines',
  confidence: 'Improve my self-confidence',
  comfort: 'Step outside my comfort zone',
  wellbeing: 'Manage overwhelming feelings',
  productivity: 'Become more productive',
  achievements: 'Celebrate my small achievements',
};

// Component function
export default function DashboardScreen() {

  // User profile states

  const [name, setName] = useState('');
  const [goals, setGoals] = useState<string[]>([]);
  const [isProfileLoaded, setIsProfileLoaded] = useState(false);

  // Application states and functions

  const {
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
  } = useTasks();

  // Refresh saved profile whenever Dashboard receives focus

  useFocusEffect(
    useCallback(() => {

      let isActive = true;

      const loadUserProfile = async () => {

        try {

          const profile = await getUserProfile();

          if (!isActive) {
            return;
          }

          if (profile) {

            setName(profile.name ?? '');
            setGoals(profile.goals ?? []);

          } else {

            setName('');
            setGoals([]);

            console.warn('No saved user profile found.');

          }

        } catch (error) {

          console.error('Error loading user profile:', error);

        } finally {

          if (isActive) {
            setIsProfileLoaded(true);
          }

        }
      };

      loadUserProfile();

      // Cleanup when leaving the Dashboard
      return () => {
        isActive = false;
      };

    }, [])
  );

  // Loading screen

  if (!isLoaded || !isProfileLoaded) {
    return (
      <SafeAreaView style={styles.loadingContainer}>

        <Text style={styles.loadingTitle}>
          Winsanity.
        </Text>

        <Text style={styles.loadingSubtitle}>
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
        showsVerticalScrollIndicator={false}
      >

        {/* Personalized header */}

        <Header name={name} />

        {/* Selected goals */}

        {goals.length > 0 && (
          <>
            <Text style={styles.goalsTitle}>
              Your personal goals
            </Text>

            {goals.map(goal => (
              <Text
                key={goal}
                style={styles.goalText}
              >
                • {goalLabels[goal] ?? goal}
              </Text>
            ))}
          </>
        )}

        {/* Storage error message */}

        {storageError !== '' && (
          <Text style={styles.errorText}>
            {storageError}
          </Text>
        )}

        {/* Weekly calendar */}

        <WeeklyCalendar
          selectedDate={selectedDate}
          weekStart={weekStart}
          tasks={tasks}
          onSelectDate={selectDate}
          onChangeWeek={changeWeek}
          onGoToToday={goToToday}
        />

        {/* Daily progress */}

        <ProgressCard
          completedCount={completedCount}
          totalCount={dailyTasks.length}
        />

        {/* Task section */}

        <Text style={styles.sectionTitle}>
          {selectedDateKey === todayKey
            ? 'Small steps for today'
            : 'Small steps for this day'}
        </Text>

        {/* Empty state */}

        {dailyTasks.length === 0 && (
          <EmptyState />
        )}

        {/* Daily task list */}

        {dailyTasks.map(task => (
          <TaskCard
            key={task.id}
            task={task}
            isEditing={editingId === task.id}
            editingTitle={editingTitle}
            onToggle={toggleTask}
            onEdit={startEditing}
            onDelete={deleteTask}
            onEditingTitleChange={setEditingTitle}
            onSaveEdit={saveEdit}
            onCancelEdit={cancelEdit}
          />
        ))}

        {/* Add a small step */}

        <AddTask
          newTask={newTask}
          onChangeText={setNewTask}
          onAddTask={addTask}
        />

      </ScrollView>

    </SafeAreaView>
  );
}

// Screen-level styling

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

  loadingTitle: {
    fontSize: 38,
    fontWeight: '700',
    color: Colors.text,
  },

  loadingSubtitle: {
    fontSize: 15,
    color: Colors.textMuted,
    marginTop: 8,
    textAlign: 'center',
  },

  goalsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
    marginTop: 24,
    marginBottom: 12,
  },

  goalText: {
    fontSize: 14,
    color: Colors.textMuted,
    lineHeight: 22,
    marginBottom: 6,
  },

  errorText: {
    fontSize: 13,
    color: Colors.error,
    marginTop: 12,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: Colors.text,
    marginTop: 28,
    marginBottom: 16,
  },

});