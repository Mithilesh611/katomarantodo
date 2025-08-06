import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="auto" />
      <Stack>
        <Stack.Screen
          name="index"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="auth"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="task-modal"
          options={{
            presentation: 'modal',
            title: 'Task Details',
          }}
        />
        <Stack.Screen
          name="profile-modal"
          options={{
            presentation: 'modal',
            title: 'Profile',
          }}
        />
      </Stack>
    </>
  );
} 