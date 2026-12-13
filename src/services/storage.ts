import AsyncStorage from '@react-native-async-storage/async-storage';



// Storage keys
const STORAGE_KEYS = {
  USER_PROFILE: '@winsanity:user_profile',
};

// User profile interface
export interface UserProfile {
  name: string;
  goals: string[];
  onboardingCompleted: boolean;
}

// Save user profile
export const saveUserProfile = async (
  profile: UserProfile
): Promise<void> => {
  await AsyncStorage.setItem(
    STORAGE_KEYS.USER_PROFILE,
    JSON.stringify(profile)
  );
};

// Retrieve user profile
export const getUserProfile = async (): Promise<UserProfile | null> => {
  const data = await AsyncStorage.getItem(
    STORAGE_KEYS.USER_PROFILE
  );

  return data ? JSON.parse(data) : null;
};

// Check onboarding completion
export const isOnboardingCompleted = async (): Promise<boolean> => {
  const profile = await getUserProfile();

  return profile?.onboardingCompleted === true;
};

// Clear user profile
export const clearUserProfile = async (): Promise<void> => {
  await AsyncStorage.removeItem(
    STORAGE_KEYS.USER_PROFILE
  );
};