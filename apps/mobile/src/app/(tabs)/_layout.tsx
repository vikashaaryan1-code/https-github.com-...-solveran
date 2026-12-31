import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { LUXURY_THEME } from '@/theme';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: LUXURY_THEME.obsidian },
        headerTintColor: LUXURY_THEME.gold,
        tabBarStyle: {
          backgroundColor: LUXURY_THEME.obsidian,
          borderTopColor: LUXURY_THEME.borderGold,
        },
        tabBarActiveTintColor: LUXURY_THEME.gold,
        tabBarInactiveTintColor: '#94A3B8',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'AURELION Estates',
          tabBarLabel: 'Marketplace',
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 16 }}>🏛️</Text>,
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: 'AI Concierge & Search',
          tabBarLabel: 'AI Search',
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 16 }}>✨</Text>,
        }}
      />
      <Tabs.Screen
        name="portals"
        options={{
          title: 'Business OS Portals',
          tabBarLabel: 'Portals',
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 16 }}>📊</Text>,
        }}
      />
      <Tabs.Screen
        name="account"
        options={{
          title: 'Role Login & Orders',
          tabBarLabel: 'Account',
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 16 }}>🔐</Text>,
        }}
      />
    </Tabs>
  );
}
