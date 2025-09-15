import createContextHook from '@nkzw/create-context-hook';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { useAuth } from './auth-store';

interface Settings {
  notifications: boolean;
  dailyReminder: string; // Time in format "HH:MM"
  theme: 'light' | 'dark';
}

const defaultSettings: Settings = {
  notifications: true,
  dailyReminder: '6:30',
  theme: 'light'
};

export const [SettingsContext, useSettings] = createContextHook(() => {
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const { user } = useAuth();

  useEffect(() => {
    loadSettings();
  }, [user?.id]);

  const loadSettings = async () => {
    if (!user) return;
    
    try {
      setIsLoading(true);
      const key = `settings_${user.id}`;
      const storedSettings = await AsyncStorage.getItem(key);
      
      if (storedSettings) {
        setSettings(JSON.parse(storedSettings));
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    } finally {
      setIsLoading(false);
    }
  }; 

  const saveSettings = async (updatedSettings: Partial<Settings>) => {
    if (!user) return false;
    
    try {
      const newSettings = { ...settings, ...updatedSettings };
      const key = `settings_${user.id}`;
      await AsyncStorage.setItem(key, JSON.stringify(newSettings));
      setSettings(newSettings);
      return true;
    } catch (error) {
      console.error('Error saving settings:', error);
      return false;
    }
  }; 

  const toggleNotifications = async () => {
    return saveSettings({ notifications: !settings.notifications });
  };

  const updateDailyReminder = async (time: string) => {
    return saveSettings({ dailyReminder: time });
  };

  const toggleTheme = async () => {
    return saveSettings({ theme: settings.theme === 'light' ? 'dark' : 'light' });
  };

  return {
    settings,
    isLoading,
    toggleNotifications,
    updateDailyReminder,
    toggleTheme
  };
});