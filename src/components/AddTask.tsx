
import {
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

import { Colors } from '@/constants/colors';
import { Feather } from '@expo/vector-icons';

type AddTaskProps = {
  newTask: string;
  onChangeText: (text: string) => void;
  onAddTask: () => void;
};

export default function AddTask({
  newTask,
  onChangeText,
  onAddTask,
}: AddTaskProps) {

  const isEmpty = newTask.trim().length === 0;

  return (
    <View style={styles.container}>

      {/* Gentle introduction */}

      <Text style={styles.title}>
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
          onSubmitEditing={() => {
            if (!isEmpty) {
              onAddTask();
            }
          }}
        />

      </View>

      {/* Add task button */}

      <Pressable
        style={({ pressed }) => [
          styles.button,
          isEmpty && styles.disabledButton,
          pressed && !isEmpty && styles.pressedButton,
        ]}
        onPress={onAddTask}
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
          size={14}
          color={Colors.secondary}
        />

        <Text style={styles.footerText}>
          Even one small step is worth celebrating.
        </Text>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    backgroundColor: '#F1F3ED',
    borderRadius: 24,
    padding: 20,
    marginTop: 16,
    marginBottom: 12,
  },

  title: {
    fontSize: 17,
    fontWeight: '600',
    color: Colors.cardText,
    lineHeight: 24,
  },

  subtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 21,
    marginTop: 6,
    marginBottom: 18,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: '#D5DDD1',
    borderRadius: 16,
    paddingHorizontal: 14,
    minHeight: 56,
    gap: 12,
  },

  input: {
    flex: 1,
    fontSize: 16,
    color: Colors.text,
    paddingVertical: 16,
  },

  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.secondary,
    borderRadius: 16,
    minHeight: 54,
    padding: 16,
    marginTop: 12,
    gap: 8,
  },

  buttonText: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.white,
  },

  disabledButton: {
    backgroundColor: '#596D55',
    opacity: 0.8,
  },

  pressedButton: {
    opacity: 0.85,
  },

  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    gap: 8,
  },

  footerText: {
    flexShrink: 1,
    fontSize: 12,
    fontStyle: 'italic',
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 19,
  },

});
