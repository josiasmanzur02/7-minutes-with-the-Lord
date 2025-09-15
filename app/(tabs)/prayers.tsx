import Button from '@/components/Button';
import ProgressBar from '@/components/ProgressBar';
import colors from '@/constants/colors';
import { quotes } from '@/constants/prayers';
import { useAuth } from '@/hooks/auth-store';
import { usePrayer } from '@/hooks/prayer-store';
import { useRouter } from 'expo-router';
import { Settings } from 'lucide-react-native';
import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { getTodaySessions } = usePrayer();
  
  const todaySessions = getTodaySessions();
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

  const navigateToSettings = () => {
    router.push('/settings');
  };

  const startPrayer = () => {
    router.push('/prayers');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.welcomeText}>Welcome, {user?.name?.split(' ')[0] || 'Friend'}</Text>
          <View style={styles.streakContainer}>
            <Text style={styles.streakText}>Your Streak</Text>
            <Text style={styles.streakDays}>{user?.streak || 0} Days</Text>
          </View>
        </View>
        <TouchableOpacity 
          onPress={navigateToSettings}
          style={styles.settingsButton}
          testID="home-settings-button"
        >
          <Settings size={24} color="#000" />
        </TouchableOpacity>
      </View>

      <ProgressBar 
        progress={0.7} 
        height={8}
        testID="home-progress-bar"
      />

      <View style={styles.actionContainer}>
        <Button 
          title="Start 7 Minutes" 
          onPress={startPrayer}
          testID="home-start-prayer-button"
        />
      </View>

      <View style={styles.statsContainer}>
        <Text style={styles.statsTitle}>Today's Progress</Text>
        <View style={styles.statsContent}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{todaySessions.length}</Text>
            <Text style={styles.statLabel}>Sessions</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>
              {todaySessions.reduce((total, session) => total + session.duration, 0) / 60}
            </Text>
            <Text style={styles.statLabel}>Minutes</Text>
          </View>
        </View>
      </View>

      <View style={styles.quoteContainer}>
        <Text style={styles.quoteText}>{randomQuote.text}</Text>
        {randomQuote.reference && (
          <Text style={styles.quoteReference}>— {randomQuote.reference}</Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 16,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  streakContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  streakText: {
    fontSize: 16,
    color: '#000',
    marginRight: 8,
  },
  streakDays: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  settingsButton: {
    padding: 8,
  },
  actionContainer: {
    paddingHorizontal: 24,
    paddingVertical: 24,
  },
  statsContainer: {
    marginHorizontal: 24,
    marginBottom: 24,
    padding: 16,
    backgroundColor: colors.cardBackground,
    borderRadius: 12,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  statsContent: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: '#8E8E93',
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: colors.border,
  },
  quoteContainer: {
    marginHorizontal: 24,
    marginBottom: 24,
    padding: 16,
    backgroundColor: colors.cardBackground,
    borderRadius: 12,
  },
  quoteText: {
    fontSize: 16,
    lineHeight: 24,
    fontStyle: 'italic',
    marginBottom: 8,
  },
  quoteReference: {
    fontSize: 14,
    textAlign: 'right',
    color: '#8E8E93',
  },
});