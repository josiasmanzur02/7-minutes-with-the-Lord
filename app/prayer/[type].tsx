import Button from '@/components/Button';
import Timer from '@/components/Timer';
import colors from '@/constants/colors';
import { prayerCategories } from '@/constants/prayers';
import { usePrayer } from '@/hooks/prayer-store';
import { PrayerType } from '@/types/prayer';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { X } from 'lucide-react-native';
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function PrayerScreen() {
  const { type } = useLocalSearchParams<{ type: PrayerType }>();
  const router = useRouter();
  const { createSession, completeSession } = usePrayer();
  
  const [isCompleted, setIsCompleted] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  
  const category = prayerCategories.find(cat => cat.type === type);
  
  useEffect(() => {
    if (!category) {
      router.replace('/prayers');
      return;
    }
    
    const initSession = async () => {
      const totalSeconds = (category.defaultMinutes * 60) + category.defaultSeconds;
      const session = await createSession(type, totalSeconds);
      if (session) {
        setSessionId(session.id);
      }
    };
    
    initSession();
  }, [type]);

  const handleComplete = async () => {
    if (sessionId) {
      await completeSession(sessionId);
      setIsCompleted(true);
    }
  };

  const handleFinish = () => {
    router.replace('/prayers');
  };

  if (!category) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Stack.Screen 
        options={{
          title: category.title,
          headerRight: () => (
            <X 
              size={24} 
              color="#000" 
              onPress={() => router.back()}
              style={{ marginRight: 16 }}
            />
          ),
        }} 
      />
      
      <ScrollView contentContainerStyle={styles.content}>
        {!isCompleted ? (
          <>
            <Timer
              initialMinutes={category.defaultMinutes}
              initialSeconds={category.defaultSeconds}
              onComplete={handleComplete}
              testID={`prayer-timer-${type}`}
            />
            
            <View style={styles.scriptureContainer}>
              <Text style={styles.scriptureText}>{category.scripture.text}</Text>
              <Text style={styles.scriptureReference}>{category.scripture.reference}</Text>
            </View>
          </>
        ) : (
          <View style={styles.completedContainer}>
            <Text style={styles.completedTitle}>Prayer Completed</Text>
            <Text style={styles.completedMessage}>
              Great job! You've completed your prayer session.
            </Text>
            
            <Button
              title="Finish"
              onPress={handleFinish}
              style={styles.finishButton}
              testID={`prayer-finish-button-${type}`}
            />
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 24,
    flexGrow: 1,
    justifyContent: 'space-between',
  },
  scriptureContainer: {
    marginTop: 40,
    padding: 16,
    backgroundColor: colors.cardBackground,
    borderRadius: 12,
  },
  scriptureText: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 16,
  },
  scriptureReference: {
    fontSize: 14,
    textAlign: 'right',
    color: '#8E8E93',
  },
  completedContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  completedTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  completedMessage: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 40,
    color: '#8E8E93',
  },
  finishButton: {
    width: '100%',
  },
});