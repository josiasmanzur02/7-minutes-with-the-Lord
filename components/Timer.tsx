import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Button from './Button';

interface TimerProps {
  initialMinutes: number;
  initialSeconds: number;
  onComplete: () => void;
  testID?: string;
}

const Timer: React.FC<TimerProps> = ({
  initialMinutes,
  initialSeconds,
  onComplete,
  testID
}) => {
  const [minutes, setMinutes] = useState<number>(initialMinutes);
  const [seconds, setSeconds] = useState<number>(initialSeconds);
  const [isActive, setIsActive] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isActive && !isPaused) {
      intervalRef.current = setInterval(() => {
        if (seconds === 0) {
          if (minutes === 0) {
            clearInterval(intervalRef.current as NodeJS.Timeout);
            setIsActive(false);
            onComplete();
            return;
          }
          setMinutes(minutes - 1);
          setSeconds(59);
        } else {
          setSeconds(seconds - 1);
        }
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isActive, isPaused, minutes, seconds, onComplete]);

  const startTimer = () => {
    setIsActive(true);
    setIsPaused(false);
  };

  const pauseTimer = () => {
    setIsPaused(true);
  };

  const resumeTimer = () => {
    setIsPaused(false);
  };

  const resetTimer = () => {
    setIsActive(false);
    setIsPaused(false);
    setMinutes(initialMinutes);
    setSeconds(initialSeconds);
  };

  const formatTime = (time: number) => {
    return time < 10 ? `0${time}` : time;
  };

  return (
    <View style={styles.container} testID={testID}>
      <View style={styles.timerContainer}>
        <View style={styles.timeBlock}>
          <Text style={styles.timeValue}>{formatTime(minutes)}</Text>
          <Text style={styles.timeLabel}>Minute(s)</Text>
        </View>
        <View style={styles.timeBlock}>
          <Text style={styles.timeValue}>{formatTime(seconds)}</Text>
          <Text style={styles.timeLabel}>Seconds</Text>
        </View>
      </View>
      <View style={styles.buttonContainer}>
        {!isActive ? (
          <Button 
            title="Finish" 
            onPress={startTimer} 
            style={styles.finishButton}
            testID={`${testID}-start`}
          />
        ) : (
          <>
            <Button 
              title="Pause" 
              onPress={isPaused ? resumeTimer : pauseTimer} 
              variant="outline"
              style={styles.pauseButton}
              testID={`${testID}-${isPaused ? 'resume' : 'pause'}`}
            />
            <Button 
              title="Finish" 
              onPress={onComplete} 
              style={styles.finishButton}
              testID={`${testID}-finish`}
            />
          </>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    alignItems: 'center',
  },
  timerContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    width: '100%',
  },
  timeBlock: {
    alignItems: 'center',
    marginHorizontal: 20,
  }, 
  timeValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#000',
  },
  timeLabel: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 4,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 20,
  },
  pauseButton: {
    flex: 1,
    marginRight: 10,
  },
  finishButton: {
    flex: 1,
    marginLeft: 10,
  },
});

export default Timer;