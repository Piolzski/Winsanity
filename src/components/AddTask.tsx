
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

import { Feather } from '@expo/vector-icons';

// 1. Component properties

type AddTaskProps = {
  newTask: string;
  onChangeText: (text: string) => void;
  onAddTask: () => void;
};

// 2. Component function

export default function AddTask({
  newTask,
  onChangeText,
  onAddTask,
}: AddTaskProps) {

  const isEmpty = newTask.trim().length === 0;

  // Validate before adding a task

  const handleAddTask = () => {

    if (isEmpty) return;

    onAddTask();

  };

  return (
    <View style={styles.container}>

      {/* Gentle introduction */}

      <Text
        style={styles.title}
        accessibilityRole="header"
      >
        Make a little space for yourself.
      </Text>

      <Text style={styles.subtitle}>
        What's one small thing you'd like to do?
      </Text>

      {/* Task input */}

      <View style={styles.inputContainer}>

        <Feather
          name="edit-3"
          size={18}
          color={Colors.secondary}
        />

        <TextInput
          style={styles.input}
          value={newTask}
          onChangeText={onChangeText}
          placeholder="Something small..."
          placeholderTextColor={Colors.placeholder}
          accessibilityLabel="Enter a small step"
          returnKeyType="done"
          onSubmitEditing={handleAddTask}
        />

      </View>

      {/* Add task button */}

      <Pressable
        style={({ pressed }) => [
          styles.button,
          isEmpty && styles.disabledButton,
          pressed && !isEmpty &&
            styles.pressedButton,
        ]}
        onPress={handleAddTask}
        disabled={isEmpty}
        accessibilityRole="button"
        accessibilityLabel="Add a small step"
        accessibilityState={{
          disabled: isEmpty,
        }}
      >

        <Feather
          name="plus"
          size={20}
          color={Colors.white}
        />

        <Text style={styles.buttonText}>
          Add a small step
        </Text>

      </Pressable>

      {/* Gentle reminder */}

      <View style={styles.footer}>

        <Feather
          name="heart"
          size={16}
          color={Colors.secondary}
        />

        <Text style={styles.footerText}>
          Even one small step is worth celebrating.
        </Text>

      </View>

    </View>
  );
}

// 3. Component styling

const styles = StyleSheet.create({

  container: {
    backgroundColor: Colors.card,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    marginTop: Spacing.md,
    marginBottom: Spacing.md,
  },

  title: {
    fontFamily: FontFamily.semibold,
    fontSize: FontSize.subtitle,
    color: Colors.cardText,
    lineHeight: 28,
  },

  subtitle: {
    fontFamily: FontFamily.regular,
    fontSize: FontSize.small,
    color: Colors.textSecondary,
    lineHeight: 22,
    marginTop: Spacing.sm,
    marginBottom: Spacing.md,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.textSecondary,
    borderRadius: Radius.lg,
    paddingHorizontal: Spacing.md,
    minHeight: Sizes.inputHeight,
    gap: Spacing.sm,
  },

  input: {
    flex: 1,
    minHeight: Sizes.inputHeight,
    fontFamily: FontFamily.regular,
    fontSize: FontSize.body,
    color: Colors.text,
    paddingVertical: Spacing.sm,
  },

  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.secondary,
    borderRadius: Radius.lg,
    minHeight: Sizes.buttonHeight,
    padding: Spacing.md,
    marginTop: Spacing.md,
    gap: Spacing.sm,
  },

  buttonText: {
    flexShrink: 1,
    fontFamily: FontFamily.semibold,
    fontSize: FontSize.body,
    color: Colors.white,
    textAlign: 'center',
  },

  disabledButton: {
    opacity: 0.5,
  },

  pressedButton: {
    opacity: 0.7,
  },

  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.lg,
    gap: Spacing.sm,
  },

  footerText: {
    flexShrink: 1,
    fontFamily: FontFamily.regular,
    fontSize: FontSize.small,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },

});
