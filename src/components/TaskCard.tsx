
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { Colors } from '@/constants/colors';
import type { Task } from '@/types/task';
import { Feather } from '@expo/vector-icons';

// 1. Component properties

type TaskCardProps = {
  task: Task;
  isEditing: boolean;
  editingTitle: string;

  // Calendar restrictions

  canComplete: boolean;
  canEdit: boolean;

  onToggle: (id: number) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
  onEditingTitleChange: (title: string) => void;
  onSaveEdit: () => void;
  onCancelEdit: () => void;
};

// 2. Component function

export default function TaskCard({
  task,
  isEditing,
  editingTitle,

  canComplete,
  canEdit,

  onToggle,
  onEdit,
  onDelete,
  onEditingTitleChange,
  onSaveEdit,
  onCancelEdit,
}: TaskCardProps) {

  return (
    <View style={styles.container}>

      {isEditing && canEdit ? (

        <View style={styles.editContainer}>

          <TextInput
            style={styles.editInput}
            value={editingTitle}
            onChangeText={onEditingTitleChange}
            placeholder="Edit your small step"
            placeholderTextColor={Colors.placeholder}
            accessibilityLabel="Edit task"
            autoFocus
            returnKeyType="done"
            onSubmitEditing={onSaveEdit}
          />

          <View style={styles.editActions}>

            <Pressable
              style={styles.cancelButton}
              onPress={onCancelEdit}
              accessibilityRole="button"
            >
              <Text style={styles.cancelText}>
                Cancel
              </Text>
            </Pressable>

            <Pressable
              style={[
                styles.saveButton,
                !editingTitle.trim() &&
                  styles.disabledButton,
              ]}
              onPress={onSaveEdit}
              disabled={!editingTitle.trim()}
              accessibilityRole="button"
              accessibilityState={{
                disabled: !editingTitle.trim(),
              }}
            >
              <Text style={styles.saveText}>
                Save
              </Text>
            </Pressable>

          </View>

        </View>

      ) : (

        <>

          {/* Task completion */}

          <Pressable
            style={styles.taskMain}
            onPress={() => {

              if (!canComplete) return;

              onToggle(task.id);

            }}
            disabled={!canComplete}
            accessibilityRole="checkbox"
            accessibilityLabel={task.title}
            accessibilityState={{
              checked: task.completed,
              disabled: !canComplete,
            }}
          >

            <View
              style={[
                styles.checkbox,
                task.completed && styles.checked,
                !canComplete &&
                  styles.disabledCheckbox,
              ]}
            >

              {task.completed && (
                <Feather
                  name="check"
                  size={14}
                  color={Colors.white}
                />
              )}

            </View>

            <Text
              style={[
                styles.taskText,
                task.completed &&
                  styles.completedText,
              ]}
            >
              {task.title}
            </Text>

          </Pressable>

          {/* Edit task */}

          {canEdit && (

            <Pressable
              style={styles.iconButton}
              onPress={() => onEdit(task)}
              accessibilityRole="button"
              accessibilityLabel={`Edit ${task.title}`}
            >
              <Feather
                name="edit-2"
                size={17}
                color={Colors.textSecondary}
              />
            </Pressable>

          )}

          {/* Delete task */}

          <Pressable
            style={styles.iconButton}
            onPress={() => onDelete(task.id)}
            accessibilityRole="button"
            accessibilityLabel={`Remove ${task.title}`}
          >
            <Feather
              name="trash-2"
              size={17}
              color={Colors.textMuted}
            />
          </Pressable>

        </>

      )}

    </View>
  );
}

// 3. Component styling

const styles = StyleSheet.create({

  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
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
    backgroundColor: Colors.secondary,
    borderColor: Colors.secondary,
  },

  // Disabled checkbox for past and future dates

  disabledCheckbox: {
    opacity: 0.45,
  },

  taskText: {
    flex: 1,
    fontSize: 15,
    color: Colors.text,
  },

  completedText: {
    textDecorationLine: 'line-through',
    color: Colors.textMuted,
  },

  iconButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },

  editContainer: {
    flex: 1,
  },

  editInput: {
    borderWidth: 1,
    borderColor: Colors.progressTrack,
    borderRadius: 10,
    padding: 12,
    fontSize: 15,
    color: Colors.text,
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
    color: Colors.textMuted,
    fontSize: 14,
  },

  saveButton: {
    backgroundColor: Colors.secondary,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
  },

  saveText: {
    color: Colors.white,
    fontWeight: '600',
    fontSize: 14,
  },

  disabledButton: {
    opacity: 0.5,
  },

});
