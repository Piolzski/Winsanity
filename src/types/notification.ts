
// 1. Notification permission status

export type NotificationPermissionStatus =
  | 'granted'
  | 'denied'
  | 'undetermined';

// 2. Reminder time

export interface ReminderTime {
  hour: number;
  minute: number;
}

// 3. Notification preferences

export interface NotificationPreferences {
  enabled: boolean;
  reminderTime: ReminderTime;
  notificationId: string | null;
}

// 4. Notification message

export interface NotificationMessage {
  title: string;
  body: string;
}

// 5. Default notification preferences

export const DEFAULT_NOTIFICATION_PREFERENCES:
  NotificationPreferences = {

    enabled: false,

    reminderTime: {
      hour: 9,
      minute: 0,
    },

    notificationId: null,

  };
