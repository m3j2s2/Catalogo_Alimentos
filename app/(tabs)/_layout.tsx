import type { ComponentProps } from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

import Colors from '@/constants/Colors';
import { useColorScheme } from '@/src/hooks/useColorScheme';
import { useClientOnlyValue } from '@/src/hooks/useClientOnlyValue';

type NombreIcono = ComponentProps<typeof Ionicons>['name'];

function IconoTab({ nombre, color, size }: { nombre: NombreIcono; color: string; size: number }) {
  return <Ionicons name={nombre} color={color} size={size} />;
}

export default function TabLayout() {
  const esquemaColor = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[esquemaColor].tint,
        headerShown: useClientOnlyValue(false, true),
        tabBarStyle: {
          backgroundColor: Colors[esquemaColor === 'dark' ? 'dark' : 'light'].background,
          borderTopColor: '#E0E0E0',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Inicio',
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <IconoTab nombre="home" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="search"
        options={{
          title: 'Buscar',
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <IconoTab nombre="search" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          title: 'Favoritos',
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <IconoTab nombre="heart" color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}
