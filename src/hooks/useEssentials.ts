
import { DAILY_ESSENTIALS } from '@/constants/essentials';

import { useEssentialsContext } from '@/contexts/EssentialsContext';

import { formatDate } from '@/utils/dateUtils';

import { saveEssentialData } from '@/services/essentialStorage';

import { getStorageGeneration } from '@/services/storage';

export function useEssentials(selectedDate: Date = new Date()) {

  // 1. Shared essentials state

  const {
    data,
    setData,
    isLoaded,
    error,
    generation,
    isActiveSession,
  } = useEssentialsContext();

  // 2. Date management

  const selectedDateKey = formatDate(selectedDate);

  const todayKey = formatDate(new Date());

  const isToday = selectedDateKey === todayKey;

  // 3. Get enabled essentials

  const enabledEssentials = DAILY_ESSENTIALS.filter(
    (essential) =>
      data.preferences.some(
        (preference) =>
          preference.essentialId === essential.id &&
          preference.enabled
      )
  );

  // 4. Check completion status

  function isEssentialCompleted(essentialId: string) {

    return data.completions.some(
      (completion) =>
        completion.essentialId === essentialId &&
        completion.date === selectedDateKey &&
        completion.completed
    );
  }

  // 5. Toggle essential completion

  function toggleEssentialCompletion(essentialId: string) {

    if (!isActiveSession() || !isToday) return;

    setData((previous) => {

      const isEnabled = previous.preferences.some(
        (preference) =>
          preference.essentialId === essentialId &&
          preference.enabled
      );

      if (!isEnabled) return previous;

      const existingCompletion = previous.completions.find(
        (completion) =>
          completion.essentialId === essentialId &&
          completion.date === selectedDateKey
      );

      if (existingCompletion) {

        return {
          ...previous,

          completions: previous.completions.map(
            (completion) =>
              completion.essentialId === essentialId &&
              completion.date === selectedDateKey
                ? {
                    ...completion,
                    completed: !completion.completed,
                  }
                : completion
          ),
        };
      }

      return {
        ...previous,

        completions: [
          ...previous.completions,
          {
            essentialId,
            date: selectedDateKey,
            completed: true,
          },
        ],
      };
    });
  }

  // 6. Enable or disable individual essentials

  function toggleEssentialPreference(essentialId: string) {

    if (!isActiveSession()) return;

    const isValidEssential = DAILY_ESSENTIALS.some(
      (essential) => essential.id === essentialId
    );

    if (!isValidEssential) return;

    setData((previous) => {

      const existingPreference = previous.preferences.find(
        (preference) =>
          preference.essentialId === essentialId
      );

      if (!existingPreference) {

        return {
          ...previous,

          preferences: [
            ...previous.preferences,
            {
              essentialId,
              enabled: true,
            },
          ],
        };
      }

      return {
        ...previous,

        preferences: previous.preferences.map(
          (preference) =>
            preference.essentialId === essentialId
              ? {
                  ...preference,
                  enabled: !preference.enabled,
                }
              : preference
        ),
      };
    });
  }

  // 7. Update multiple essential preferences
  // Used during onboarding

  async function updateEssentialPreferences(
    selectedIds: string[]
  ): Promise<void> {

    // Verify active storage session

    if (!isActiveSession()) {
      throw new Error(
        'Daily essentials are not ready.'
      );
    }

    // Create updated preferences while
    // preserving completion history

    const updatedData = {
      ...data,

      preferences: DAILY_ESSENTIALS.map(
        (essential) => ({
          essentialId: essential.id,
          enabled: selectedIds.includes(essential.id),
        })
      ),
    };

    // Persist preferences before continuing

    await saveEssentialData(
      updatedData,
      generation
    );

    // Prevent outdated storage session updates

    if (generation !== getStorageGeneration()) {
      throw new Error(
        'The storage session has changed.'
      );
    }

    // Update shared application state

    setData(updatedData);
  }

  // 8. Calculate daily progress

  const totalEssentials = enabledEssentials.length;

  const completedEssentials = enabledEssentials.filter(
    (essential) => isEssentialCompleted(essential.id)
  ).length;

  const progress =
    totalEssentials > 0
      ? Math.round(
          (completedEssentials / totalEssentials) * 100
        )
      : 0;

  // 9. Export functionality

  return {
    data,
    isLoaded,
    error,
    isToday,
    allEssentials: DAILY_ESSENTIALS,
    enabledEssentials,
    totalEssentials,
    completedEssentials,
    progress,
    isEssentialCompleted,
    toggleEssentialCompletion,
    toggleEssentialPreference,
    updateEssentialPreferences,
  };
}
