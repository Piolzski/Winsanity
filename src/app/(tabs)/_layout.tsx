
import { Tabs } from 'expo-router';

import { Ionicons } from '@expo/vector-icons';

import { Colors } from '@/constants/colors';

export default function TabLayout() {

  return (

    <Tabs
      screenOptions={{
        headerShown: false,

        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.textMuted,

        tabBarStyle: {
          backgroundColor: Colors.white,
          borderTopColor: Colors.border,
          borderTopWidth: 1,
          paddingTop: 8,
        },

        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
      }}
    >

      {/* Dashboard tab */}

      <Tabs.Screen
        name="Dashboard"
        options={{
          title: 'Home',

          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="home-outline"
              size={size}
              color={
                focused
                  ? Colors.primary
                  : Colors.textMuted
              }
            />
          ),
        }}
      />

      {/* Progress tab */}

      <Tabs.Screen
        name="Progress"
        options={{
          title: 'Progress',

          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="stats-chart-outline"
              size={size}
              color={
                focused
                  ? Colors.primary
                  : Colors.textMuted
              }
            />
          ),
        }}
      />

      {/* Settings tab */}

      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',

          tabBarIcon: ({ focused, size }) => (
            <Ionicons
              name="settings-outline"
              size={size}
              color={
                focused
                  ? Colors.primary
                  : Colors.textMuted
              }
            />
          ),
        }}
      />

      {/* Hidden Profile screen */}

      <Tabs.Screen
        name="Profile"
        options={{
          href: null,
        }}
      />

    </Tabs>

  );
}
