import { useEffect, useState } from 'react';
import { View, ActivityIndicator, Text, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { useTodoStore } from '../src/store/todoStore';
import { authService } from '../src/services/authService';

export default function Index() {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user, setUser } = useTodoStore();

  useEffect(() => {
    checkAuthAndRedirect();
  }, []);

  const checkAuthAndRedirect = async () => {
    try {
      console.log('Checking authentication status...');
      const storedUser = await authService.getStoredUser();
      console.log('Stored user found:', storedUser);
      
      if (storedUser && !user) {
        console.log('Setting user from stored data:', storedUser);
        setUser(storedUser);
      }
    } catch (error) {
      console.error('Auth check error:', error);
      setError('Failed to check authentication status');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!isLoading) {
      try {
        // Redirect based on authentication status
        if (user) {
          console.log('User authenticated, redirecting to main app');
          router.replace('/(tabs)');
        } else {
          console.log('User not authenticated, redirecting to auth');
          router.replace('/auth');
        }
      } catch (error) {
        console.error('Navigation error:', error);
        setError('Failed to navigate to the correct screen');
      }
    }
  }, [user, isLoading]);

  if (error) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 }}>
        <Text style={{ fontSize: 16, color: '#FF3B30', textAlign: 'center', marginBottom: 20 }}>
          {error}
        </Text>
        <TouchableOpacity
          style={{
            backgroundColor: '#007AFF',
            paddingHorizontal: 20,
            paddingVertical: 10,
            borderRadius: 8,
          }}
          onPress={() => {
            setError(null);
            setIsLoading(true);
            checkAuthAndRedirect();
          }}
        >
          <Text style={{ color: '#ffffff', fontWeight: '600' }}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Show loading while checking auth
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator size="large" color="#007AFF" />
    </View>
  );
} 