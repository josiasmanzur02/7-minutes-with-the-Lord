import colors from '@/constants/colors';
import { ChevronRight } from 'lucide-react-native';
import React from 'react';
import { StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';

interface SettingsItemProps {
  title: string;
  onPress?: () => void;
  rightElement?: React.ReactNode;
  showChevron?: boolean;
  testID?: string;
}

const SettingsItem: React.FC<SettingsItemProps> = ({
  title,
  onPress,
  rightElement,
  showChevron = false,
  testID
}) => {
  return (
    <TouchableOpacity 
      style={styles.container} 
      onPress={onPress}
      disabled={!onPress}
      testID={testID}
    >
      <Text style={styles.title}>{title}</Text>
      <View style={styles.rightContainer}>
        {rightElement}
        {showChevron && <ChevronRight size={20} color="#8E8E93" />}
      </View>
    </TouchableOpacity>
  );
};

export const SettingsSwitch: React.FC<{
  value: boolean;
  onValueChange: () => void;
  testID?: string;
}> = ({ value, onValueChange, testID }) => (
  <Switch
    value={value}
    onValueChange={onValueChange}
    trackColor={{ false: '#E5E5EA', true: colors.primary }} 
    testID={testID}
  />
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    fontSize: 16,
    color: '#000',
  },
  rightContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default SettingsItem;