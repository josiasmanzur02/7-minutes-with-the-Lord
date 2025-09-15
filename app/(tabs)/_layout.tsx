import colors from "@/constants/colors";
import { useAuth } from "@/hooks/auth-store";
import { Redirect, Tabs } from "expo-router";
import { Home, Settings as SettingsIcon } from "lucide-react-native";
import React from "react";

export default function TabLayout() {
  const { isAuthenticated, isLoading } = useAuth();

  // Wait for auth to load
  if (isLoading) {
    return null;
  }

  // Redirect to auth if not authenticated
  if (!isAuthenticated) {
    return <Redirect href="/(auth)/welcome" />;
  }

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: colors.primary,
        headerShown: true,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => <Home color={color} />,
        }}
      />
      <Tabs.Screen
        name="prayers"
        options={{
          title: "Prayers",
          tabBarIcon: ({ color }) => <SettingsIcon color={color} />,
        }}
      />
    </Tabs>
  );
}