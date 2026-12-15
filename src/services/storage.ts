
import AsyncStorage from '@react-native-async-storage/async-storage';

import type { Task } from '@/types/task';

// Notification service

import {
  cancelAllDailyReminders,
} from '@/services/notificationService';

// Notification operation queue

import {
  queueNotificationOperation,
} from '@/services/notificationQueue';

// 1. Storage keys

export const STORAGE_KEYS = {
  USER_PROFILE: '@winsanity:user_profile',
  TASKS: 'winsanity_tasks',
  ESSENTIALS: '@winsanity:essentials',
  NOTIFICATIONS: '@winsanity:notifications',
};

// 2. User profile interface

export interface UserProfile {
  name: string;
  goals: string[];
  onboardingCompleted: boolean;
}

// 3. Storage operation queue

let storageQueue: Promise<void> = Promise.resolve();

// 4. Storage generation

let storageGeneration = 0;

// 5. Storage generation listeners

type StorageGenerationListener = () => void;

const generationListeners =
  new Set<StorageGenerationListener>();

// Get current storage generation

export const getStorageGeneration = (): number => {
  return storageGeneration;
};

// Subscribe to storage generation changes

export function subscribeToStorageGeneration(
  listener: StorageGenerationListener
): () => void {

  generationListeners.add(listener);

  return () => {
    generationListeners.delete(listener);
  };
}

// Notify subscribers

function notifyStorageGenerationChange(): void {

  generationListeners.forEach((listener) => {
    listener();
  });
}

// 6. Execute storage operations sequentially

export function queueOperation(
  operation: () => Promise<void>
): Promise<void> {

  const nextOperation = storageQueue.then(operation);

  storageQueue = nextOperation.catch(() => {});

  return nextOperation;
}

// Wait for pending storage operations

export const waitForStorage = async (): Promise<void> => {

  await storageQueue;

};

// 7. Save user profile

export const saveUserProfile = async (
  profile: UserProfile
): Promise<void> => {

  const generation = storageGeneration;

  await queueOperation(async () => {

    if (generation !== storageGeneration) return;

    await AsyncStorage.setItem(
      STORAGE_KEYS.USER_PROFILE,
      JSON.stringify(profile)
    );

  });
};

// 8. Retrieve user profile

export const getUserProfile =
  async (): Promise<UserProfile | null> => {

    await waitForStorage();

    const data = await AsyncStorage.getItem(
      STORAGE_KEYS.USER_PROFILE
    );

    return data ? JSON.parse(data) : null;
  };

// 9. Check onboarding completion

export const isOnboardingCompleted =
  async (): Promise<boolean> => {

    const profile = await getUserProfile();

    return profile?.onboardingCompleted === true;
  };

// 10. Clear user profile

export const clearUserProfile =
  async (): Promise<void> => {

    await queueOperation(async () => {

      await AsyncStorage.removeItem(
        STORAGE_KEYS.USER_PROFILE
      );

    });
  };

// 11. Retrieve saved tasks

export const getSavedTasks =
  async (): Promise<Task[] | null> => {

    await waitForStorage();

    const data = await AsyncStorage.getItem(
      STORAGE_KEYS.TASKS
    );

    if (data === null) return null;

    const parsedTasks = JSON.parse(data);

    if (!Array.isArray(parsedTasks)) {

      throw new Error('Invalid saved tasks');

    }

    return parsedTasks;
  };

// 12. Save tasks

export const saveTasks = async (
  tasks: Task[],
  generation: number
): Promise<void> => {

  await queueOperation(async () => {

    if (generation !== storageGeneration) return;

    await AsyncStorage.setItem(
      STORAGE_KEYS.TASKS,
      JSON.stringify(tasks)
    );

  });
};

// 13. Clear all Winsanity data

export const clearAllData = async (): Promise<void> => {

  // Invalidate previous storage sessions

  storageGeneration += 1;

  // Queue notification cleanup

  const notificationReset =
    queueNotificationOperation(async () => {

      await cancelAllDailyReminders();

    });

  // Queue storage cleanup separately

  const storageReset = queueOperation(async () => {

    await AsyncStorage.multiRemove(
      Object.values(STORAGE_KEYS)
    );

  });

  // Notify all subscribed components

  notifyStorageGenerationChange();

  // Wait for both cleanup operations

  await Promise.all([
    notificationReset,
    storageReset,
  ]);

};
