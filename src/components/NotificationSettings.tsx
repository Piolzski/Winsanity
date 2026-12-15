
import { useState } from 'react';

import {
    ActivityIndicator,
    Linking,
    Platform,
    Pressable,
    StyleSheet,
    Switch,
    Text,
    View,
} from 'react-native';

import DateTimePicker from '@react-native-community/datetimepicker';

import type {
    DateTimePickerEvent,
} from '@react-native-community/datetimepicker';

import { Ionicons } from '@expo/vector-icons';

// Shared colors
import { Colors } from '@/constants/colors';

// Notification hook
import { useNotifications } from '@/hooks/useNotifications';

export default function NotificationSettings() {

  // 1. Notification functionality

  const {
    preferences,
    permission,
    isLoaded,
    isUpdating,
    error,
    toggleNotifications,
    updateReminderTime,
  } = useNotifications();

  // 2. Time picker states

  const [showTimePicker, setShowTimePicker] =
    useState(false);

  const [draftTime, setDraftTime] =
    useState<Date>(new Date());

  // 3. Convert reminder time into a Date

  const reminderDate = new Date();

  reminderDate.setHours(
    preferences.reminderTime.hour,
    preferences.reminderTime.minute,
    0,
    0
  );

  // 4. Format reminder time

  const formattedTime =
    reminderDate.toLocaleTimeString(
      undefined,
      {
        hour: 'numeric',
        minute: '2-digit',
      }
    );

  // 5. Handle reminder toggle

  async function handleToggle(
    enabled: boolean
  ) {

    if (!enabled) {
      setShowTimePicker(false);
    }

    await toggleNotifications(enabled);

  }

  // 6. Open time picker

  function openTimePicker() {

    setDraftTime(reminderDate);
    setShowTimePicker(true);

  }

  // 7. Handle time selection

  async function handleTimeChange(
    event: DateTimePickerEvent,
    selectedDate?: Date
  ) {

    // iOS: Update draft without saving immediately

    if (Platform.OS === 'ios') {

      if (selectedDate) {
        setDraftTime(selectedDate);
      }

      return;

    }

    // Android: Save after confirmation

    setShowTimePicker(false);

    if (
      event.type === 'dismissed' ||
      !selectedDate
    ) {
      return;
    }

    await updateReminderTime({

      hour: selectedDate.getHours(),
      minute: selectedDate.getMinutes(),

    });

  }

  // 8. Confirm iOS reminder time

  async function confirmReminderTime() {

    setShowTimePicker(false);

    await updateReminderTime({

      hour: draftTime.getHours(),
      minute: draftTime.getMinutes(),

    });

  }

  // 9. Cancel time selection

  function cancelTimeSelection() {

    setShowTimePicker(false);

  }

  // 10. Loading state

  if (!isLoaded) {

    return (

      <View style={styles.loadingContainer}>

        <ActivityIndicator
          color={Colors.primary}
        />

        <Text style={styles.description}>
          Loading reminder settings...
        </Text>

      </View>

    );

  }

  // 11. Main interface

  return (

    <View style={styles.container}>

      {/* Daily reminder toggle */}

      <View style={styles.row}>

        <View style={styles.iconContainer}>

          <Ionicons
            name="notifications-outline"
            size={22}
            color={Colors.primary}
          />

        </View>

        <View style={styles.textContainer}>

          <Text style={styles.title}>
            Daily Reminder
          </Text>

          <Text style={styles.description}>
            A little encouragement every day.
          </Text>

        </View>

        <Switch
          value={preferences.enabled}
          onValueChange={handleToggle}
          disabled={isUpdating}
          accessibilityLabel="Enable daily reminders"
          trackColor={{
            false: Colors.border,
            true: Colors.primary,
          }}
          thumbColor={Colors.white}
        />

      </View>

      <View style={styles.divider} />

      {/* Reminder time */}

      <Pressable

        style={[
          styles.row,

          (!preferences.enabled || isUpdating) &&
            styles.disabledRow,
        ]}

        disabled={
          !preferences.enabled ||
          isUpdating
        }

        onPress={openTimePicker}

        accessibilityRole="button"

        accessibilityLabel={
          `Change reminder time, ${formattedTime}`
        }

      >

        <View style={styles.iconContainer}>

          <Ionicons
            name="time-outline"
            size={22}
            color={Colors.primary}
          />

        </View>

        <View style={styles.textContainer}>

          <Text style={styles.title}>
            Reminder Time
          </Text>

          <Text style={styles.description}>
            Choose a time that works for you.
          </Text>

        </View>

        <Text style={styles.timeText}>
          {formattedTime}
        </Text>

        <Ionicons
          name="chevron-forward"
          size={18}
          color={Colors.textMuted}
        />

      </Pressable>

      {/* Native time picker */}

      {showTimePicker && preferences.enabled && (

        <View style={styles.pickerContainer}>

                <DateTimePicker
            value={draftTime}
            mode="time"
            display={
                Platform.OS === 'ios'
                ? 'spinner'
                : 'default'
            }
            themeVariant="light"
            textColor={Colors.text}
            onChange={handleTimeChange}
            />

          {/* iOS confirmation buttons */}

          {Platform.OS === 'ios' && (

            <View style={styles.pickerActions}>

              <Pressable
                style={styles.pickerButton}
                onPress={cancelTimeSelection}
                accessibilityRole="button"
              >

                <Text style={styles.cancelText}>
                  Cancel
                </Text>

              </Pressable>

              <Pressable
                style={styles.pickerButton}
                onPress={confirmReminderTime}
                accessibilityRole="button"
              >

                <Text style={styles.doneText}>
                  Done
                </Text>

              </Pressable>

            </View>

          )}

        </View>

      )}

      {/* Updating indicator */}

      {isUpdating && (

        <View style={styles.statusContainer}>

          <ActivityIndicator
            size="small"
            color={Colors.primary}
          />

          <Text style={styles.description}>
            Updating reminder...
          </Text>

        </View>

      )}

      {/* Error message */}

      {error && (

        <Text
          style={styles.errorText}
          accessibilityLiveRegion="polite"
        >
          {error}
        </Text>

      )}

      {/* Permission settings */}

      {permission === 'denied' && (

        <Pressable

          style={styles.permissionButton}

          accessibilityRole="button"

          onPress={() => {
            void Linking.openSettings().catch(() => {});
          }}

        >

          <Text style={styles.permissionText}>
            Open Device Settings
          </Text>

        </Pressable>

      )}

      {/* Supportive message */}

      <View style={styles.footer}>

        <Ionicons
          name="heart-outline"
          size={18}
          color={Colors.primary}
        />

        <Text style={styles.footerText}>
          Small steps matter. Choose a time
          that feels right for you.
        </Text>

      </View>

    </View>

  );

}

// 12. Component styles

const styles = StyleSheet.create({

  container: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
  },

  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
  },

  iconContainer: {
    width: 36,
    height: 36,
    justifyContent: 'center',
    alignItems: 'center',
  },

  textContainer: {
    flex: 1,
    gap: 4,
  },

  title: {
    fontFamily: 'Nunito_600SemiBold',
    fontSize: 15,
    color: Colors.text,
  },

  description: {
    fontFamily: 'Nunito_400Regular',
    fontSize: 12,
    color: Colors.textMuted,
  },

  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: 12,
  },

  timeText: {
    fontFamily: 'Nunito_600SemiBold',
    fontSize: 14,
    color: Colors.primary,
  },

  disabledRow: {
    opacity: 0.5,
  },

  pickerContainer: {
    marginTop: 12,
  },

  pickerActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 16,
    marginTop: 8,
  },

  pickerButton: {
    paddingVertical: 10,
    paddingHorizontal: 12,
  },

  cancelText: {
    fontFamily: 'Nunito_600SemiBold',
    color: Colors.textMuted,
    fontSize: 14,
  },

  doneText: {
    fontFamily: 'Nunito_700Bold',
    color: Colors.primary,
    fontSize: 14,
  },

  loadingContainer: {
    padding: 20,
    alignItems: 'center',
    gap: 10,
  },

  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
  },

  errorText: {
    fontFamily: 'Nunito_400Regular',
    fontSize: 12,
    color: Colors.error,
    marginTop: 12,
  },

  permissionButton: {
    paddingVertical: 12,
  },

  permissionText: {
    fontFamily: 'Nunito_600SemiBold',
    fontSize: 13,
    color: Colors.primary,
  },

  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 16,
    marginTop: 16,
  },

  footerText: {
    flex: 1,
    fontFamily: 'Nunito_400Regular',
    fontSize: 12,
    lineHeight: 18,
    color: Colors.textMuted,
  },

});
