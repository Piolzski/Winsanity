
import AsyncStorage from '@react-native-async-storage/async-storage';

// Notification types and defaults

import {
    DEFAULT_NOTIFICATION_PREFERENCES,
} from '@/types/notification';

import type {
    NotificationPreferences,
} from '@/types/notification';

// Shared storage utilities

import {
    STORAGE_KEYS,
    getStorageGeneration,
    queueOperation,
    waitForStorage,
} from '@/services/storage';

// 1. Centralized storage key

const STORAGE_KEY = STORAGE_KEYS.NOTIFICATIONS;

// 2. Create default notification preferences

export function createDefaultNotificationPreferences():
  NotificationPreferences {

  return {

    ...DEFAULT_NOTIFICATION_PREFERENCES,

    reminderTime: {
      ...DEFAULT_NOTIFICATION_PREFERENCES.reminderTime,
    },

  };
}

// 3. Validate stored notification preferences

function isValidNotificationPreferences(
  value: unknown
): value is NotificationPreferences {

  if (!value || typeof value !== 'object') {
    return false;
  }

  const preferences =
    value as NotificationPreferences;

  return (

    typeof preferences.enabled === 'boolean' &&

    !!preferences.reminderTime &&

    Number.isInteger(
      preferences.reminderTime.hour
    ) &&

    preferences.reminderTime.hour >= 0 &&
    preferences.reminderTime.hour <= 23 &&

    Number.isInteger(
      preferences.reminderTime.minute
    ) &&

    preferences.reminderTime.minute >= 0 &&
    preferences.reminderTime.minute <= 59 &&

    (
      preferences.notificationId === null ||
      typeof preferences.notificationId === 'string'
    )

  );
}

// 4. Retrieve notification preferences

export async function getNotificationPreferences():
  Promise<NotificationPreferences> {

  // Wait for pending storage operations

  await waitForStorage();

  const storedData =
    await AsyncStorage.getItem(STORAGE_KEY);

  // Return defaults when no preferences exist

  if (!storedData) {

    return createDefaultNotificationPreferences();

  }

  try {

    const parsedData = JSON.parse(storedData);

    // Validate saved preferences

    if (!isValidNotificationPreferences(parsedData)) {

      return createDefaultNotificationPreferences();

    }

    return parsedData;

  } catch {

    // Recover from invalid JSON

    return createDefaultNotificationPreferences();

  }
}

// 5. Save notification preferences

export async function saveNotificationPreferences(
  preferences: NotificationPreferences,
  generation = getStorageGeneration()
): Promise<void> {

  // Validate preferences before saving

  if (!isValidNotificationPreferences(preferences)) {

    throw new Error(
      'Invalid notification preferences.'
    );

  }

  // Execute through the shared storage queue

  await queueOperation(async () => {

    // Prevent outdated writes after a data reset

    if (generation !== getStorageGeneration()) {
      return;
    }

    await AsyncStorage.setItem(

      STORAGE_KEY,

      JSON.stringify(preferences)

    );

  });
}

// 6. Clear notification preferences

export async function clearNotificationPreferences():
  Promise<void> {

  const generation = getStorageGeneration();

  await queueOperation(async () => {

    // Prevent outdated operations after reset

    if (generation !== getStorageGeneration()) {
      return;
    }

    await AsyncStorage.removeItem(STORAGE_KEY);

  });
}
