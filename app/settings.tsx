import SettingsItem, { SettingsSwitch } from '@/components/SettingsItem';
import colors from '@/constants/colors';
import { useAuth } from '@/hooks/auth-store';
import { useSettings } from '@/hooks/settings-store';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function SettingsScreen() {
  const router = useRouter();
  const { user, signOut, deleteAccount } = useAuth();
  const { settings, toggleNotifications, toggleTheme } = useSettings();

  const handleSignOut = async () => {
    await signOut();
    router.replace('/(auth)/welcome');
  };

  const handleDeleteAccount = async () => {
    await deleteAccount();
    router.replace('/(auth)/welcome');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.profileSection}>
        <Image 
          source={{ 
            uri: user?.profileImage || 'https://images.unsplash.com/photo-1599566150163-29194dcaad36' 
          }}
          style={styles.profileImage}
        />
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>{user?.name || 'User'}</Text>
          <Text style={styles.profileEmail}>{user?.email || 'user@example.com'}</Text>
        </View>
      </View>

      <View style={styles.settingsSection}>
        <Text style={styles.sectionTitle}>Notifications</Text>
        <SettingsItem
          title="Notifications"
          rightElement={
            <SettingsSwitch
              value={settings.notifications}
              onValueChange={toggleNotifications}
              testID="settings-notifications-switch"
            />
          }
          testID="settings-notifications"
        />
        <SettingsItem
          title="Daily Reminder"
          rightElement={
            <Text style={styles.reminderTime}>{settings.dailyReminder} AM</Text>
          }
          showChevron
          testID="settings-daily-reminder"
        />
      </View>

      <View style={styles.settingsSection}>
        <Text style={styles.sectionTitle}>Theme</Text>
        <SettingsItem
          title="Theme"
          rightElement={
            <Text style={styles.themeText}>
              Switch between light and dark mode
            </Text>
          }
          showChevron
          onPress={toggleTheme}
          testID="settings-theme"
        />
      </View>

      <View style={styles.settingsSection}>
        <Text style={styles.sectionTitle}>Support</Text>
        <SettingsItem
          title="Support & Feedback"
          showChevron
          testID="settings-support"
        />
      </View>

      <View style={styles.settingsSection}>
        <SettingsItem
          title="Log Out"
          onPress={handleSignOut}
          showChevron
          testID="settings-logout"
        />
        <SettingsItem
          title="Delete Account"
          onPress={handleDeleteAccount}
          showChevron
          testID="settings-delete-account"
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 24,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  profileImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 16,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  profileEmail: { 
    fontSize: 14,
    color: '#8E8E93',
  },
  settingsSection: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 16,
  },
  reminderTime: {
    fontSize: 14,
    color: '#8E8E93',
    marginRight: 8,
  },
  themeText: {
    fontSize: 14,
    color: '#8E8E93',
    marginRight: 8,
    flex: 1,
    textAlign: 'right',
  },
});