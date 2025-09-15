import { prayerCategories } from '@/constants/prayers';
import { PrayerSession, PrayerType } from '@/types/prayer';
import createContextHook from '@nkzw/create-context-hook';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { useAuth } from './auth-store';

export const [PrayerContext, usePrayer] = createContextHook(() => {
  const [sessions, setSessions] = useState<PrayerSession[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const { user, updateStreak } = useAuth();

  useEffect(() => {
    loadSessions();
  }, [user?.id]);

  const loadSessions = async () => {
    if (!user) return;
    
    try {
      setIsLoading(true);
      const key = `prayer_sessions_${user.id}`;
      const storedSessions = await AsyncStorage.getItem(key);
      
      if (storedSessions) {
        setSessions(JSON.parse(storedSessions));
      }
    } catch (error) {
      console.error('Error loading prayer sessions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveSessions = async (updatedSessions: PrayerSession[]) => {
    if (!user) return;
    
    try {
      const key = `prayer_sessions_${user.id}`;
      await AsyncStorage.setItem(key, JSON.stringify(updatedSessions));
      setSessions(updatedSessions);
    } catch (error) {
      console.error('Error saving prayer sessions:', error);
    }
  };

  const createSession = async (type: PrayerType, duration: number) => {
    if (!user) return null;
    
    try {
      const category = prayerCategories.find(cat => cat.type === type);
      if (!category) return null;
      
      const newSession: PrayerSession = {
        id: Date.now().toString(),
        type,
        duration,
        scripture: category.scripture,
        completed: false,
        date: new Date().toISOString()
      };
      
      const updatedSessions = [...sessions, newSession];
      await saveSessions(updatedSessions);
      return newSession;
    } catch (error) {
      console.error('Error creating prayer session:', error);
      return null;
    }
  };

  const completeSession = async (sessionId: string) => {
    if (!user) return false;
    
    try {
      const updatedSessions = sessions.map(session => 
        session.id === sessionId 
          ? { ...session, completed: true } 
          : session
      );
      
      await saveSessions(updatedSessions);
      await updateStreak();
      return true;
    } catch (error) {
      console.error('Error completing prayer session:', error);
      return false;
    }
  };

  const getSessionsByDate = (date: string) => {
    return sessions.filter(session => 
      session.date.startsWith(date) && session.completed
    );
  };

  const getTodaySessions = () => {
    const today = new Date().toISOString().split('T')[0];
    return getSessionsByDate(today);
  };

  return {
    sessions,
    isLoading,
    createSession,
    completeSession,
    getTodaySessions,
    getSessionsByDate
  };
});