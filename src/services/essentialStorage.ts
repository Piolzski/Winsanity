import AsyncStorage from '@react-native-async-storage/async-storage';

import {
    DAILY_ESSENTIALS,
    DEFAULT_ESSENTIAL_IDS,
} from '@/constants/essentials';

import type {
    EssentialData,
    EssentialPreference,
} from '@/types/essential';

import {
    STORAGE_KEYS,
    getStorageGeneration,
    queueOperation,
    waitForStorage,
} from '@/services/storage';

// Storage key

export const ESSENTIAL_STORAGE_KEY = STORAGE_KEYS.ESSENTIALS;

// Create default essential data

export function createDefaultEssentialData(): EssentialData {

  const preferences: EssentialPreference[] =
    DAILY_ESSENTIALS.map((essential) => ({
      essentialId: essential.id,
      enabled: DEFAULT_ESSENTIAL_IDS.includes(essential.id),
    }));

  return {
    preferences,
    completions: [],
  };
}

// Retrieve saved essential data

export async function getEssentialData(): Promise<EssentialData> {

  await waitForStorage();

  const savedData = await AsyncStorage.getItem(
    ESSENTIAL_STORAGE_KEY
  );

  if (savedData === null) {
    return createDefaultEssentialData();
  }

  const data = JSON.parse(savedData) as EssentialData;

  if (
    !data ||
    !Array.isArray(data.preferences) ||
    !Array.isArray(data.completions)
  ) {
    throw new Error('Invalid essential data.');
  }

  return data;
}

// Save essential preferences and completion history

export async function saveEssentialData(
  data: EssentialData,
  generation: number
): Promise<void> {

  await queueOperation(async () => {

    // Reject outdated storage sessions

    if (generation !== getStorageGeneration()) return;

    await AsyncStorage.setItem(
      ESSENTIAL_STORAGE_KEY,
      JSON.stringify(data)
    );

  });
}

// Remove all essential data

export async function clearEssentialData(): Promise<void> {

  await queueOperation(async () => {

    await AsyncStorage.removeItem(
      ESSENTIAL_STORAGE_KEY
    );

  });
}