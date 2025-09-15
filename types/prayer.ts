export interface PrayerSession {
  id: string;
  type: PrayerType;
  duration: number;
  scripture: {
    reference: string;
    text: string;
  };
  completed: boolean;
  date: string;
}

export type PrayerType = 
  | 'call'
  | 'pray'
  | 'pray-read'
  | 'confession'
  | 'consecration'
  | 'thanks'
  | 'petition';

export interface Timer {
  minutes: number;
  seconds: number;
  isActive: boolean;
  isPaused: boolean;
}