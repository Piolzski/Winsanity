
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { Colors } from '@/constants/colors';

import {
  FontFamily,
  FontSize,
  Radius,
  Sizes,
  Spacing,
} from '@/constants/theme';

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

  const canSave = editingTitle.trim().length > 0;

  return (
    <View style={styles.container}>

      {isEditing && canEdit ? (

        <View style={styles.editContainer}>

          {/* Task editing field */}

          <TextInput
            style={styles.editInput}
            value={editingTitle}
            onChangeText={onEditingTitleChange}
            placeholder="Edit your small step"
            placeholderTextColor={Colors.placeholder}
            accessibilityLabel="Edit task"
            autoFocus
            returnKeyType="done"
            onSubmitEditing={() => {
              if (canSave && canEdit) {
                onSaveEdit();
              }
            }}
          />

          <View style={styles.editActions}>

            {/* Cancel editing */}

            <Pressable
              style={({ pressed }) => [
                styles.cancelButton,
                pressed && styles.pressedButton,
              ]}
              onPress={onCancelEdit}
              accessibilityRole="button"
              accessibilityLabel="Cancel editing"
            >
              <Text style={styles.cancelText}>
                Cancel
              </Text>
            </Pressable>

            {/* Save changes */}

            <Pressable
              style={({ pressed }) => [
                styles.saveButton,
                !canSave && styles.disabledButton,
                pressed && styles.pressedButton,
              ]}
              onPress={onSaveEdit}
              disabled={!canSave}
              accessibilityRole="button"
              accessibilityLabel="Save task changes"
              accessibilityState={{
                disabled: !canSave,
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
            style={({ pressed }) => [
              styles.taskMain,
              pressed && canComplete &&
                styles.pressedButton,
            ]}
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
              style={({ pressed }) => [
                styles.iconButton,
                pressed && styles.pressedButton,
              ]}
              onPress={() => onEdit(task)}
              accessibilityRole="button"
              accessibilityLabel={`Edit ${task.title}`}
            >
              <Feather
                name="edit-2"
                size={18}
                color={Colors.textSecondary}
              />
            </Pressable>

          )}

          {/* Delete task */}

          <Pressable
            style={({ pressed }) => [
              styles.iconButton,
              pressed && styles.pressedButton,
            ]}
            onPress={() => onDelete(task.id)}
            accessibilityRole="button"
            accessibilityLabel={`Remove ${task.title}`}
          >
            <Feather
              name="trash-2"
              size={18}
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
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: Radius.lg,
    padding: Spacing.sm,
    marginBottom: Spacing.sm,
    minHeight: 66,
  },

  taskMain: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: Sizes.minTouchTarget,
    paddingLeft: Spacing.sm,
  },

  checkbox: {
    width: 24,
    height: 24,
    borderRadius: Radius.round,
    borderWidth: 1.5,
    borderColor: Colors.textMuted,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.sm,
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
    fontFamily: FontFamily.regular,
    fontSize: FontSize.body,
    color: Colors.text,
    lineHeight: 24,
  },

  completedText: {
    textDecorationLine: 'line-through',
    color: Colors.textMuted,
  },

  iconButton: {
    width: Sizes.minTouchTarget,
    height: Sizes.minTouchTarget,
    borderRadius: Radius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },

  editContainer: {
    flex: 1,
    padding: Spacing.xs,
  },

  editInput: {
    minHeight: Sizes.inputHeight,
    borderWidth: 1,
    borderColor: Colors.textSecondary,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    fontFamily: FontFamily.regular,
    fontSize: FontSize.body,
    color: Colors.text,
    backgroundColor: Colors.white,
  },

  editActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-end',
    marginTop: Spacing.md,
    gap: Spacing.sm,
  },

  cancelButton: {
    minHeight: Sizes.minTouchTarget,
    minWidth: Sizes.minTouchTarget,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },

  cancelText: {
    fontFamily: FontFamily.medium,
    color: Colors.textMuted,
    fontSize: FontSize.small,
  },

  saveButton: {
    minHeight: Sizes.minTouchTarget,
    minWidth: Sizes.minTouchTarget,
    backgroundColor: Colors.secondary,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    borderRadius: Radius.md,
    justifyContent: 'center',
    alignItems: 'center',
  },

  saveText: {
    fontFamily: FontFamily.semibold,
    color: Colors.white,
    fontSize: FontSize.small,
  },

  disabledButton: {
    opacity: 0.5,
  },

  pressedButton: {
    opacity: 0.7,
  },

});
