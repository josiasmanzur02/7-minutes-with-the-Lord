export interface User {
  id: string;
  name: string;
  email: string;
  streak: number;
  lastPrayerDate?: string;
  profileImage?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}