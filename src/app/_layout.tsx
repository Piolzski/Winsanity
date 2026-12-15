
import { Stack } from 'expo-router';

import {
  Nunito_400Regular,
  Nunito_500Medium,
  Nunito_600SemiBold,
  Nunito_700Bold,
  useFonts,
} from '@expo-google-fonts/nunito';

// Shared context
import { EssentialsProvider } from '@/contexts/EssentialsContext';

export default function RootLayout() {

  // 1. Load application fonts

  const [fontsLoaded, fontError] = useFonts({
    Nunito_400Regular,
    Nunito_500Medium,
    Nunito_600SemiBold,
    Nunito_700Bold,
  });

  // 2. Wait for fonts to load

  if (!fontsLoaded && !fontError) {
    return null;
  }

  // 3. Application navigation and shared providers

  return (
    <EssentialsProvider>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      />
    </EssentialsProvider>
  );
}
