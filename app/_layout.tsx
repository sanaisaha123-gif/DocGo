import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";

import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { useColorScheme } from "@/hooks/use-color-scheme";

import { AppointmentProvider } from "./context/AppointmentContext";
import { DoctorRegistrationProvider } from "./context/DoctorRegistrationContext";
import { LocationProvider } from "./context/LocationContext";
import { UserProvider } from "./context/UserContext";

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider
      value={
        colorScheme === "dark"
          ? DarkTheme
          : DefaultTheme
      }
    >
      <UserProvider>
        <LocationProvider>
          <AppointmentProvider>
            <DoctorRegistrationProvider>

              <Stack
                screenOptions={{
                  headerShown: false,
                }}
              >
                <Stack.Screen name="index" />
                <Stack.Screen name="login" />
                <Stack.Screen name="otp" />
                <Stack.Screen name="profile-setup" />
                <Stack.Screen name="role-selection" />
                <Stack.Screen name="switch-role" />
                <Stack.Screen name="(tabs)" />
              </Stack>

              <StatusBar style="auto" />

            </DoctorRegistrationProvider>
          </AppointmentProvider>
        </LocationProvider>
      </UserProvider>
    </ThemeProvider>
  );
}