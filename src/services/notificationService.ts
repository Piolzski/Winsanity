
import * as Notifications from 'expo-notifications';

import { Platform } from 'react-native';

import type {
    NotificationMessage,
    NotificationPermissionStatus,
    ReminderTime,
} from '@/types/notification';

// 1. Notification constants

const CHANNEL_ID = 'winsanity-reminders';

const REMINDER_TYPE = 'winsanity-daily-reminder';

// 2. Default notification message

const DEFAULT_MESSAGE: NotificationMessage = {
  title: 'One small win at a time.',
  body: 'Take a moment for yourself today. Every little effort counts.',
};

// 3. Configure foreground notification behavior

Notifications.setNotificationHandler({

  handleNotification: async () => ({

    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,

  }),

});

// 4. Configure Android notification channel

export async function configureNotificationChannel() {

  if (Platform.OS !== 'android') {
    return;
  }

  await Notifications.setNotificationChannelAsync(
    CHANNEL_ID,
    {
      name: 'Daily Reminders',
      importance: Notifications.AndroidImportance.DEFAULT,
      vibrationPattern: [0, 250],
      sound: null,
    }
  );
}

// 5. Check notification permission

export async function getNotificationPermission():
  Promise<NotificationPermissionStatus> {

  const permissions =
    await Notifications.getPermissionsAsync();

  if (permissions.granted) {
    return 'granted';
  }

  if (permissions.status === 'undetermined') {
    return 'undetermined';
  }

  return 'denied';
}

// 6. Request notification permission

export async function requestNotificationPermission():
  Promise<boolean> {

  await configureNotificationChannel();

  const existingPermission =
    await Notifications.getPermissionsAsync();

  if (existingPermission.granted) {
    return true;
  }

  if (!existingPermission.canAskAgain) {
    return false;
  }

  const permission =
    await Notifications.requestPermissionsAsync();

  return permission.granted;
}

// 7. Validate reminder time

function validateReminderTime(
  time: ReminderTime
) {

  const validHour =
    Number.isInteger(time.hour) &&
    time.hour >= 0 &&
    time.hour <= 23;

  const validMinute =
    Number.isInteger(time.minute) &&
    time.minute >= 0 &&
    time.minute <= 59;

  if (!validHour || !validMinute) {
    throw new Error('Invalid reminder time.');
  }
}

// 8. Schedule daily reminder

export async function scheduleDailyReminder(
  time: ReminderTime,
  message: NotificationMessage = DEFAULT_MESSAGE
): Promise<string> {

  validateReminderTime(time);

  await configureNotificationChannel();

  const permission =
    await getNotificationPermission();

  if (permission !== 'granted') {
    throw new Error(
      'Notification permission has not been granted.'
    );
  }

  // Prevent duplicate daily reminders

  await cancelAllDailyReminders();

  const notificationId =
    await Notifications.scheduleNotificationAsync({

      content: {

        title: message.title,
        body: message.body,

        data: {
          type: REMINDER_TYPE,
        },

      },

      trigger: {

        type:
          Notifications.SchedulableTriggerInputTypes.DAILY,

        hour: time.hour,
        minute: time.minute,

        ...(Platform.OS === 'android'
          ? { channelId: CHANNEL_ID }
          : {}),

      },

    });

  return notificationId;
}

// 9. Cancel a specific notification

export async function cancelNotification(
  notificationId: string
): Promise<void> {

  await Notifications.cancelScheduledNotificationAsync(
    notificationId
  );
}

// 10. Cancel all Winsanity daily reminders

export async function cancelAllDailyReminders():
  Promise<void> {

  const scheduledNotifications =
    await Notifications.getAllScheduledNotificationsAsync();

  const dailyReminders =
    scheduledNotifications.filter(
      notification =>
        notification.content.data?.type === REMINDER_TYPE
    );

  for (const reminder of dailyReminders) {

    await cancelNotification(
      reminder.identifier
    );

  }
}

// 11. Retrieve scheduled daily reminders

export async function getScheduledDailyReminders() {

  const scheduledNotifications =
    await Notifications.getAllScheduledNotificationsAsync();

  return scheduledNotifications.filter(
    notification =>
      notification.content.data?.type === REMINDER_TYPE
  );
}
