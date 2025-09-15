import { AuthState, User } from '@/types/auth';
import createContextHook from '@nkzw/create-context-hook';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

// Mock user data for demo purposes
const mockUser: User = {
  id: '1',
  name: 'Josias Manzur',
  email: 'josiasmanzur@gmail.com',
  streak: 5,
  profileImage: ''
};

export const [AuthContext, useAuth] = createContextHook(() => {
  const [state, setState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
  });

  useEffect(() => {
    // Check if user is already logged in
    const loadUser = async () => { 
      try {
        const userJson = await AsyncStorage.getItem('user');
        if (userJson) {
          const user = JSON.parse(userJson);
          setState({ user, isAuthenticated: true, isLoading: false });
        } else {
          setState({ ...state, isLoading: false });
        }
      } catch (error) {
        console.error('Error loading user:', error);
        setState({ ...state, isLoading: false });
      }
    };

    loadUser();
  }, []);

  const signIn = async (email: string, password: string) => {
    try {
      // In a real app, you would validate credentials with an API
      // For demo purposes, we'll just check if email contains "josias"
      if (email.toLowerCase().includes('josias')) {
        await AsyncStorage.setItem('user', JSON.stringify(mockUser));
        setState({ user: mockUser, isAuthenticated: true, isLoading: false });
        return { success: true };
      }
      return { success: false, error: 'Invalid credentials' };
    } catch (error) {
      console.error('Sign in error:', error);
      return { success: false, error: 'An error occurred during sign in' };
    }
  };

  const signUp = async (name: string, email: string, password: string) => {
    try {
      // In a real app, you would create a user with an API
      const newUser: User = {
        id: Date.now().toString(),
        name,
        email,
        streak: 0,
      };
      
      await AsyncStorage.setItem('user', JSON.stringify(newUser));
      setState({ user: newUser, isAuthenticated: true, isLoading: false });
      return { success: true };
    } catch (error) {
      console.error('Sign up error:', error);
      return { success: false, error: 'An error occurred during sign up' };
    }
  };

  const signOut = async () => {
    try {
      await AsyncStorage.removeItem('user');
      setState({ user: null, isAuthenticated: false, isLoading: false });
      return { success: true };
    } catch (error) {
      console.error('Sign out error:', error);
      return { success: false, error: 'An error occurred during sign out' };
    }
  };

  const resetPassword = async (email: string) => {
    // In a real app, you would trigger a password reset email
    return { success: true, message: 'Password reset link sent' };
  };

  const updateProfile = async (updates: Partial<User>) => {
    try {
      if (!state.user) return { success: false, error: 'No user logged in' };
      
      const updatedUser = { ...state.user, ...updates };
      await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
      setState({ ...state, user: updatedUser });
      return { success: true };
    } catch (error) {
      console.error('Update profile error:', error);
      return { success: false, error: 'An error occurred updating profile' };
    }
  };

  const deleteAccount = async () => {
    try {
      await AsyncStorage.removeItem('user');
      setState({ user: null, isAuthenticated: false, isLoading: false });
      return { success: true };
    } catch (error) {
      console.error('Delete account error:', error);
      return { success: false, error: 'An error occurred deleting account' };
    }
  };

  const updateStreak = async () => {
    try {
      if (!state.user) return { success: false };
      
      const today = new Date().toISOString().split('T')[0];
      const lastPrayerDate = state.user.lastPrayerDate;
      
      // If last prayer was not today, increment streak
      if (lastPrayerDate !== today) {
        const updatedUser = { 
          ...state.user, 
          streak: state.user.streak + 1,
          lastPrayerDate: today
        }; 
        
        await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
        setState({ ...state, user: updatedUser });
      }
      
      return { success: true };
    } catch (error) {
      console.error('Update streak error:', error);
      return { success: false };
    }
  };

  return {
    user: state.user,
    isAuthenticated: state.isAuthenticated,
    isLoading: state.isLoading,
    signIn,
    signUp,
    signOut,
    resetPassword,
    updateProfile,
    deleteAccount,
    updateStreak
  };
});