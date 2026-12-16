import { useCallback, useState } from 'react';

import { useFocusEffect } from 'expo-router';

import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import { Feather } from '@expo/vector-icons';

// Components

import AddTask from '@/components/AddTask';
import DailyEssentials from '@/components/DailyEssentials';
import DailyMessageCard from '@/components/DailyMessageCard';
import EmptyState from '@/components/EmptyState';
import Header from '@/components/Header';
import ProgressCard from '@/components/ProgressCard';
import TaskCard from '@/components/TaskCard';
import WeeklyCalendar from '@/components/WeeklyCalendar';

// Custom hooks

import { useDailyMessage } from '@/hooks/useDailyMessage';
import { useEssentials } from '@/hooks/useEssentials';
import { useTasks } from '@/hooks/useTasks';

// Storage service

import { getUserProfile } from '@/services/storage';

// Shared design system

import { Colors } from '@/constants/colors';

import {
  FontFamily,
  FontSize,
  Radius,
  Sizes,
  Spacing,
} from '@/constants/theme';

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

  // 2. Daily motivational message

  const dailyMessage = useDailyMessage();

  // 3. Task management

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

  // 4. Daily Essentials management

  const {
    enabledEssentials,
    isLoaded: isEssentialsLoaded,
    isToday: isEssentialsToday,
    error: essentialsError,
    completedEssentials,
    isEssentialCompleted,
    toggleEssentialCompletion,

  } = useEssentials(selectedDate);

  // 5. Refresh saved profile whenever
  // Dashboard receives focus

  useFocusEffect(
    useCallback(() => {

      let isActive = true;

      const loadUserProfile = async () => {

        try {

          const profile = await getUserProfile();

          if (!isActive) return;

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

  // 6. Loading screen

  if (!isLoaded || !isProfileLoaded) {

    return (

      <SafeAreaView style={styles.loadingContainer}>

        <Text
          style={styles.loadingTitle}
          accessibilityRole="header"
        >
          Winsanity.
        </Text>

        {!storageError && (

          <ActivityIndicator
            size="small"
            color={Colors.secondary}
            style={styles.loadingIndicator}
          />

        )}

        <Text
          style={[
            styles.loadingSubtitle,
            storageError && styles.loadingError,
          ]}
        >
          {storageError || 'Preparing your day...'}
        </Text>

      </SafeAreaView>

    );

  }

  // 7. Main application

  return (

    <SafeAreaView style={styles.container}>

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >

        {/* Personalized header */}

        <Header name={name} />

        {/* Daily motivational message */}

        <DailyMessageCard message={dailyMessage} />

        {/* Storage error message */}

        {!!storageError && (

          <View style={styles.errorContainer}>

            <Feather
              name="alert-circle"
              size={20}
              color={Colors.error}
            />

            <Text
              style={styles.errorText}
              accessibilityRole="alert"
            >
              {storageError}
            </Text>

          </View>

        )}

        {/* Personal goals */}

        {goals.length > 0 && (

          <View style={styles.goalsContainer}>

            <View style={styles.goalsHeader}>

              <Feather
                name="heart"
                size={20}
                color={Colors.secondary}
              />

              <Text
                style={styles.goalsTitle}
                accessibilityRole="header"
              >
                Your personal goals
              </Text>

            </View>

            <Text style={styles.goalsSubtitle}>
              A gentle reminder of what matters to you.
            </Text>

            {goals.map(goal => (

              <View
                key={goal}
                style={styles.goalRow}
              >

                <View style={styles.goalDot} />

                <Text style={styles.goalText}>
                  {goalLabels[goal] ?? goal}
                </Text>

              </View>

            ))}

          </View>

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

        {/* Daily Essentials */}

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

        <View style={styles.taskSection}>

          <Text
            style={styles.sectionTitle}
            accessibilityRole="header"
          >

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

        </View>

      </ScrollView>

    </SafeAreaView>

  );

}

// 8. Screen-level styling

const styles = StyleSheet.create({

  // Main layout

  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },

  content: {
    flexGrow: 1,
    paddingHorizontal: Sizes.screenPadding,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xxl,
  },

  // Loading screen

  loadingContainer: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Sizes.screenPadding,
  },

  loadingTitle: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.title,
    color: Colors.primary,
  },

  loadingIndicator: {
    marginTop: Spacing.lg,
  },

  loadingSubtitle: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.body,
    color: Colors.textMuted,
    marginTop: Spacing.md,
    textAlign: 'center',
    lineHeight: 24,
  },

  loadingError: {
    color: Colors.error,
  },

  // Personal goals

  goalsContainer: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    marginTop: Spacing.lg,
  },

  goalsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },

  goalsTitle: {
    flex: 1,
    fontFamily: FontFamily.bold,
    fontSize: FontSize.subtitle,
    color: Colors.primary,
  },

  goalsSubtitle: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.small,
    color: Colors.textSecondary,
    lineHeight: 22,
    marginTop: Spacing.sm,
    marginBottom: Spacing.md,
  },

  goalRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },

  goalDot: {
    width: 6,
    height: 6,
    borderRadius: Radius.round,
    backgroundColor: Colors.secondary,
    marginTop: Spacing.sm,
  },

  goalText: {
    flex: 1,
    fontFamily: FontFamily.regular,
    fontSize: FontSize.small,
    color: Colors.cardText,
    lineHeight: 22,
  },

  // Storage error

  errorContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.error,
    borderRadius: Radius.md,
    padding: Spacing.md,
    marginTop: Spacing.md,
  },

  errorText: {
    flex: 1,
    fontFamily: FontFamily.regular,
    fontSize: FontSize.small,
    color: Colors.error,
    lineHeight: 22,
  },

  // Task section

  taskSection: {
    marginTop: Spacing.sm,
  },

  sectionTitle: {
    fontFamily: FontFamily.bold,
    fontSize: FontSize.subtitle,
    color: Colors.primary,
    marginBottom: Spacing.md,
  },

  // Calendar date notices

  dateNotice: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
  },

  dateNoticeTitle: {
    fontFamily: FontFamily.semibold,
    fontSize: FontSize.body,
    color: Colors.primary,
    marginBottom: Spacing.sm,
  },

  dateNoticeText: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.small,
    color: Colors.textSecondary,
    lineHeight: 22,
  },

});