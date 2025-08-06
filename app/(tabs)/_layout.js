import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { TouchableOpacity, Image, View, Text } from 'react-native';
import { useTodoStore } from '../../src/store/todoStore';

export default function TabLayout() {
  const { user } = useTodoStore();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#8E8E93',
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopWidth: 1,
          borderTopColor: '#E5E5EA',
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        headerStyle: {
          backgroundColor: '#ffffff',
        },
        headerTitleStyle: {
          fontWeight: '600',
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
          headerRight: () => (
            <ProfileButton />
          ),
        }}
      />
      <Tabs.Screen
        name="progress"
        options={{
          title: 'Progress',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="analytics" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="settings" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}

function ProfileButton() {
  const { user } = useTodoStore();
  const { router } = require('expo-router');

  return (
    <TouchableOpacity
      onPress={() => router.push('/profile-modal')}
      style={{
        marginRight: 16,
        width: 32,
        height: 32,
        borderRadius: 16,
        overflow: 'hidden',
      }}
    >
      {user?.picture ? (
        <Image
          source={{ uri: user.picture }}
          style={{ width: 32, height: 32 }}
        />
      ) : (
        <View
          style={{
            width: 32,
            height: 32,
            borderRadius: 16,
            backgroundColor: '#007AFF',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Text style={{ color: '#ffffff', fontSize: 14, fontWeight: '600' }}>
            {user?.name?.charAt(0) || 'U'}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
} 