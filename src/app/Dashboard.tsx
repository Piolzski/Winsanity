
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

// Shared colors
import { Colors } from '@/constants/colors';

export default function DashboardScreen() {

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

  // Loading screen

  if (!isLoaded) {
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

        {/* Header */}

        <Header />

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
