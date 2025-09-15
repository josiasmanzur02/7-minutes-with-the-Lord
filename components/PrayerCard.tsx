import colors from '@/constants/colors';
import { PrayerType } from '@/types/prayer';
import { useRouter } from 'expo-router';
import { X } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface PrayerCardProps {
  type: PrayerType;
  title: string;
  minutes: number;
  seconds: number;
  testID?: string;
}

const PrayerCard: React.FC<PrayerCardProps> = ({
  type,
  title,
  minutes,
  seconds,
  testID
}) => {
  const router = useRouter();

  const handlePress = () => {
    router.push(`/prayer/${type}`);
  };

  const formatTime = (min: number, sec: number) => {
    if (min === 0) {
      return `${sec} seconds`;
    } else if (sec === 0) {
      return `${min} minute${min > 1 ? 's' : ''}`;
    } else {
      return `${min}:${sec < 10 ? '0' : ''}${sec}`;
    }
  };

  return (
    <TouchableOpacity 
      style={styles.container} 
      onPress={handlePress}
      testID={testID}
    >
      <View style={styles.header}>
        <X size={16} color="#000" />
        <Text style={styles.time}>{formatTime(minutes, seconds)}</Text>
      </View>
      <Text style={styles.title}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.cardBackground,
    borderRadius: 12,
    padding: 16, 
    marginBottom: 16,
    width: '100%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  time: {
    fontSize: 14,
    color: '#8E8E93',
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
});

export default PrayerCard;