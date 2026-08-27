import { Stack } from "expo-router";

export default function DoctorRegistrationLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: "#E53935",
        },
        headerTintColor: "#fff",
        headerTitleStyle: {
          fontWeight: "700",
          fontSize: 18,
        },
        animation: "slide_from_right",
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen
        name="step1"
        options={{
          title: "Doctor Registration • Step 1 of 3",
        }}
      />

      <Stack.Screen
        name="step2"
        options={{
          title: "Doctor Registration • Step 2 of 3",
        }}
      />

      <Stack.Screen
        name="step3"
        options={{
          title: "Doctor Registration • Step 3 of 3",
        }}
      />
    </Stack>
  );
}