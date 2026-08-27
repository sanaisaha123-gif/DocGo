import { router } from "expo-router";
import React, { useState } from "react";
import {
  SafeAreaView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useUser } from "./context/UserContext";

export default function RoleSelectionScreen() {
  const [selectedRole, setSelectedRole] = useState("");
  const { user, setUser } = useUser();

  const roles = [
    {
      id: "doctor",
      emoji: "👨‍⚕️",
      title: "Doctor",
      subtitle: "Manage appointments and patients",
    },
    {
      id: "hospital",
      emoji: "🏥",
      title: "Hospital",
      subtitle: "Manage hospital services",
    },
    {
      id: "pharmacy",
      emoji: "💊",
      title: "Pharmacy",
      subtitle: "Sell medicines online",
    },
    {
      id: "lab",
      emoji: "🧪",
      title: "Lab",
      subtitle: "Manage diagnostic tests",
    },
    {
      id: "ambulance",
      emoji: "🚑",
      title: "Ambulance",
      subtitle: "Receive emergency requests",
    },
    {
      id: "admin",
      emoji: "⚙️",
      title: "Admin",
      subtitle: "Manage entire DocGo platform",
    },
  ];

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "#F5F7FA",
      }}
    >
      <View
        style={{
          padding: 25,
        }}
      >
        <Text
          style={{
            fontSize: 30,
            fontWeight: "bold",
          }}
        >
          Welcome to DocGo
        </Text>

        <Text
          style={{
            marginTop: 8,
            color: "gray",
            fontSize: 17,
          }}
        >
          Continue as
        </Text>

        <View
          style={{
            marginTop: 25,
          }}
        >
          {roles.map((role) => (
            <TouchableOpacity
              key={role.id}
              onPress={() => setSelectedRole(role.id)}
              style={{
                backgroundColor:
                  selectedRole === role.id
                    ? "#E53935"
                    : "white",

                padding: 18,
                borderRadius: 18,

                marginBottom: 15,

                elevation: 3,
              }}
            >
              <Text
                style={{
                  fontSize: 24,
                }}
              >
                {role.emoji}
              </Text>

              <Text
                style={{
                  marginTop: 8,
                  fontSize: 20,
                  fontWeight: "bold",
                  color:
                    selectedRole === role.id
                      ? "white"
                      : "black",
                }}
              >
                {role.title}
              </Text>

              <Text
                style={{
                  marginTop: 4,
                  color:
                    selectedRole === role.id
                      ? "white"
                      : "gray",
                }}
              >
                {role.subtitle}
              </Text>
              {user.roles.includes(role.id) && (
                <Text
                  style={{
                    marginTop: 6,
                    color:
                      selectedRole === role.id
                        ? "#D4FFCC"
                        : "green",
                    fontWeight: "bold",
                  }}
                >
                    ✓ Already Added
                </Text>
              )}
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          disabled={!selectedRole}
          onPress={() => {
            if (!selectedRole) return;

  if (user.roles.includes(selectedRole)) {
    setUser({
      ...user,
      currentRole: selectedRole,
    });

    switch (selectedRole) {
      case "doctor":
        router.replace("/doctor-dashboard");
        break;

      case "hospital":
        router.replace("/hospital-dashboard");
        break;

      case "pharmacy":
        router.replace("/pharmacy-dashboard");
        break;

      case "lab":
        router.replace("/lab-dashboard");
        break;

      case "ambulance":
        router.replace("/ambulance-dashboard");
        break;

      case "admin":
        router.replace("/admin-dashboard");
        break;
    }

    return;
  }

  setUser({
    ...user,
    roles: [...user.roles, selectedRole],
    currentRole: selectedRole,
  });

  router.replace("/otp");
}}
        
          style={{
            marginTop: 20,
            backgroundColor: selectedRole ? "#E53935" : "#BDBDBD",
            padding: 18,
            borderRadius: 18,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              color: "white",
              fontSize: 20,
              fontWeight: "bold",
            }}
          >
            Continue
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
