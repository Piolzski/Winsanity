
import { useCallback, useState } from 'react';

import { useFocusEffect } from 'expo-router';

import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

// Components
import AddTask from '@/components/AddTask';
import DailyEssentials from '@/components/DailyEssentials';
import EmptyState from '@/components/EmptyState';
import Header from '@/components/Header';
import ProgressCard from '@/components/ProgressCard';
import TaskCard from '@/components/TaskCard';
import WeeklyCalendar from '@/components/WeeklyCalendar';

// Custom hooks
import { useEssentials } from '@/hooks/useEssentials';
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

  // 1. User profile states

  const [name, setName] = useState('');
  const [goals, setGoals] = useState<string[]>([]);

  const [isProfileLoaded, setIsProfileLoaded] =
    useState(false);

  // 2. Task management

  const {
    selectedDate,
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

    isLoaded,
    storageError,

  } = useTasks();

  // 3. Daily essentials management

  const {
    enabledEssentials,
    isLoaded: isEssentialsLoaded,
    isToday: isEssentialsToday,
    error: essentialsError,
    completedEssentials,
    isEssentialCompleted,
    toggleEssentialCompletion,

  } = useEssentials(selectedDate);

  // 4. Refresh saved profile whenever
  // Dashboard receives focus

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

            console.warn(
              'No saved user profile found.'
            );

          }

        } catch (error) {

          console.error(
            'Error loading user profile:',
            error
          );

        } finally {

          if (isActive) {

            setIsProfileLoaded(true);

          }

        }
      };

      loadUserProfile();

      return () => {
        isActive = false;
      };

    }, [])
  );

  // 5. Loading screen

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

  // 6. Main application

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

        {/* Daily task progress */}

        <ProgressCard
          completedCount={completedCount}
          totalCount={dailyTasks.length}
        />

        {/* Daily essentials */}

        <DailyEssentials
          essentials={enabledEssentials}
          isLoaded={isEssentialsLoaded}
          isToday={isEssentialsToday}
          error={essentialsError}
          completedEssentials={completedEssentials}
          isEssentialCompleted={isEssentialCompleted}
          onToggle={toggleEssentialCompletion}
        />

        {/* Task section */}

        <Text style={styles.sectionTitle}>

          {isToday
            ? 'Small steps for today'
            : isFutureDate
              ? 'Small steps ahead'
              : 'Small steps from this day'}

        </Text>

        {/* Future date information */}

        {isFutureDate && (

          <View style={styles.dateNotice}>

            <Text style={styles.dateNoticeTitle}>
              Planning ahead
            </Text>

            <Text style={styles.dateNoticeText}>
              You can plan your small steps in advance.
              They'll be ready for you when the day
              arrives. There's no need to rush.
            </Text>

          </View>

        )}

        {/* Past date information */}

        {isPastDate && (

          <View style={styles.dateNotice}>

            <Text style={styles.dateNoticeTitle}>
              Looking back
            </Text>

            <Text style={styles.dateNoticeText}>
              Every small effort matters, even on
              difficult days. You can review your
              previous steps here.
            </Text>

          </View>

        )}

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

              canComplete={canCompleteTasks}
              canEdit={!isPastDate}

              onToggle={toggleTask}
              onEdit={startEditing}
              onDelete={deleteTask}
              onEditingTitleChange={setEditingTitle}
              onSaveEdit={saveEdit}
              onCancelEdit={cancelEdit}
            />
          ))}

        {/* Add a small step */}

        {!isPastDate && (

          <AddTask
            newTask={newTask}
            onChangeText={setNewTask}
            onAddTask={addTask}
          />

        )}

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

  // Calendar date notice

  dateNotice: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
  },

  dateNoticeTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 6,
  },

  dateNoticeText: {
    fontSize: 13,
    color: Colors.textMuted,
    lineHeight: 21,
  },

});
