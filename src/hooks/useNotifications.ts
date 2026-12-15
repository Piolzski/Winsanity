
import {
    useEffect,
    useRef,
    useState,
    useSyncExternalStore,
} from 'react';

import { AppState } from 'react-native';

import type {
    NotificationPermissionStatus,
    NotificationPreferences,
    ReminderTime,
} from '@/types/notification';

// Notification service

import {
    cancelAllDailyReminders,
    getNotificationPermission,
    getScheduledDailyReminders,
    requestNotificationPermission,
    scheduleDailyReminder,
} from '@/services/notificationService';

// Notification storage

import {
    createDefaultNotificationPreferences,
    getNotificationPreferences,
    saveNotificationPreferences,
} from '@/services/notificationStorage';

// Notification operation queue

import {
    queueNotificationOperation,
} from '@/services/notificationQueue';

// Shared storage utilities

import {
    getStorageGeneration,
    subscribeToStorageGeneration,
} from '@/services/storage';

export function useNotifications() {

  // 1. Storage generation

  const generation = useSyncExternalStore(
    subscribeToStorageGeneration,
    getStorageGeneration,
    getStorageGeneration
  );

  // 2. States

  const [preferences, setPreferences] =
    useState<NotificationPreferences>(
      createDefaultNotificationPreferences
    );

  const [permission, setPermission] =
    useState<NotificationPermissionStatus>(
      'undetermined'
    );

  const [loadedGeneration, setLoadedGeneration] =
    useState<number | null>(null);

  const [isUpdating, setIsUpdating] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const isLoaded =
    loadedGeneration === generation;

  // 3. Operation references

  const operationInProgress = useRef(false);

  const mounted = useRef(false);

  // 4. Track component lifecycle

  useEffect(() => {

    mounted.current = true;

    return () => {
      mounted.current = false;
    };

  }, []);

  // 5. Load preferences and handle data resets

  useEffect(() => {

    let active = true;

    setLoadedGeneration(null);
    setError(null);

    setPreferences(
      createDefaultNotificationPreferences()
    );

    const isActiveSession = () =>
      active &&
      mounted.current &&
      generation === getStorageGeneration();

    async function loadPreferences() {

      try {

        await queueNotificationOperation(
          async () => {

            if (!isActiveSession()) return;

            const savedPreferences =
              await getNotificationPreferences();

            const currentPermission =
              await getNotificationPermission();

            if (!isActiveSession()) return;

            setPreferences(savedPreferences);
            setPermission(currentPermission);

          }
        );

      } catch {

        if (isActiveSession()) {

          setError(
            'Unable to load reminder settings.'
          );

        }

      } finally {

        if (isActiveSession()) {

          setLoadedGeneration(generation);

        }

      }
    }

    void loadPreferences();

    return () => {
      active = false;
    };

  }, [generation]);

  // 6. Update notification preferences

  async function updatePreferences(
    nextPreferences: NotificationPreferences
  ): Promise<boolean> {

    if (
      !isLoaded ||
      operationInProgress.current ||
      generation !== getStorageGeneration()
    ) {
      return false;
    }

    operationInProgress.current = true;

    setIsUpdating(true);
    setError(null);

    const operationGeneration = generation;

    const isActiveSession = () =>
      operationGeneration === getStorageGeneration();

    const canUpdateState = () =>
      mounted.current && isActiveSession();

    try {

      return await queueNotificationOperation(
        async () => {

          if (!isActiveSession()) {
            return false;
          }

          let scheduleChanged = false;

          try {

            let updatedPreferences = {
              ...nextPreferences,
            };

            // Enable daily reminders

            if (nextPreferences.enabled) {

              const granted =
                await requestNotificationPermission();

              const currentPermission =
                await getNotificationPermission();

              if (!isActiveSession()) {
                return false;
              }

              if (canUpdateState()) {

                setPermission(currentPermission);

              }

              if (!granted) {

                if (canUpdateState()) {

                  setError(
                    'Please allow notifications in your device settings.'
                  );

                }

                return false;

              }

              scheduleChanged = true;

              const notificationId =
                await scheduleDailyReminder(
                  nextPreferences.reminderTime
                );

              updatedPreferences = {

                ...nextPreferences,
                enabled: true,
                notificationId,

              };

            } else {

              // Disable daily reminders

              scheduleChanged = true;

              await cancelAllDailyReminders();

              updatedPreferences = {

                ...nextPreferences,
                enabled: false,
                notificationId: null,

              };

            }

            // Prevent outdated writes after reset

            if (!isActiveSession()) {
              return false;
            }

            // Save notification preferences

            await saveNotificationPreferences(
              updatedPreferences,
              operationGeneration
            );

            if (!isActiveSession()) {
              return false;
            }

            if (canUpdateState()) {

              setPreferences(updatedPreferences);

            }

            return true;

          } catch {

            // Recover from scheduling or storage errors

            if (
              scheduleChanged &&
              isActiveSession()
            ) {

              try {

                await cancelAllDailyReminders();

                const recoveredPreferences = {

                  ...preferences,
                  enabled: false,
                  notificationId: null,

                };

                await saveNotificationPreferences(
                  recoveredPreferences,
                  operationGeneration
                );

                if (canUpdateState()) {

                  setPreferences(
                    recoveredPreferences
                  );

                }

              } catch {

                if (canUpdateState()) {

                  setError(
                    'Reminder settings could not be synchronized. Please try again.'
                  );

                }

                return false;

              }

            }

            if (canUpdateState()) {

              setError(
                'Unable to update your daily reminder.'
              );

            }

            return false;

          }

        }
      );

    } finally {

      operationInProgress.current = false;

      if (mounted.current) {

        setIsUpdating(false);

      }

    }
  }

  // 7. Enable or disable reminders

  async function toggleNotifications(
    enabled: boolean
  ): Promise<boolean> {

    return updatePreferences({

      ...preferences,
      enabled,

    });

  }

  // 8. Change reminder time

  async function updateReminderTime(
    reminderTime: ReminderTime
  ): Promise<boolean> {

    return updatePreferences({

      ...preferences,
      reminderTime,

    });

  }

  // 9. Refresh notification permission

  async function refreshPermission() {

    const currentGeneration =
      getStorageGeneration();

    try {

      const currentPermission =
        await getNotificationPermission();

      if (
        mounted.current &&
        currentGeneration === getStorageGeneration()
      ) {

        setPermission(currentPermission);

      }

      return currentPermission;

    } catch {

      if (
        mounted.current &&
        currentGeneration === getStorageGeneration()
      ) {

        setError(
          'Unable to check notification permission.'
        );

      }

      return null;

    }

  }

  // 10. Refresh permission when returning to app

  useEffect(() => {

    let active = true;

    const subscription = AppState.addEventListener(
      'change',
      async (nextState) => {

        if (nextState !== 'active') return;

        try {

          const currentPermission =
            await getNotificationPermission();

          if (
            active &&
            mounted.current &&
            generation === getStorageGeneration()
          ) {

            setPermission(currentPermission);

          }

        } catch {

          if (
            active &&
            mounted.current &&
            generation === getStorageGeneration()
          ) {

            setError(
              'Unable to check notification permission.'
            );

          }

        }

      }
    );

    return () => {

      active = false;

      subscription.remove();

    };

  }, [generation]);

  // 11. Retrieve scheduled reminders

  async function checkScheduledReminders() {

    return queueNotificationOperation(
      getScheduledDailyReminders
    );

  }

  // 12. Clear error message

  function clearError() {

    setError(null);

  }

  // 13. Expose hook functionality

  return {

    preferences,
    permission,

    isLoaded,
    isUpdating,
    error,

    toggleNotifications,
    updateReminderTime,
    refreshPermission,
    checkScheduledReminders,
    clearError,

  };

}
