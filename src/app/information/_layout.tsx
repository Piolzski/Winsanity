
import { Stack } from 'expo-router';

import { Colors } from '@/constants/colors';

export default function InformationLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: true,

        headerStyle: {
          backgroundColor: Colors.background,
        },

        headerTintColor: Colors.primary,

        headerTitleStyle: {
          fontSize: 18,
          fontWeight: '600',
          color: Colors.text,
        },

        headerShadowVisible: false,

        contentStyle: {
          backgroundColor: Colors.background,
        },
      }}
    >

      <Stack.Screen
        name="about"
        options={{
          title: 'About Winsanity',
        }}
      />

      <Stack.Screen
        name="privacy"
        options={{
          title: 'Privacy Policy',
        }}
      />

      <Stack.Screen
        name="disclaimer"
        options={{
          title: 'Mental Health Disclaimer',
        }}
      />

    </Stack>
  );
}
