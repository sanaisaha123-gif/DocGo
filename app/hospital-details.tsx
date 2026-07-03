import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

export default function HospitalDetailsScreen() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#f8f9fa",
        padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 28,
          fontWeight: "bold",
          marginBottom: 15,
        }}
      >
        🏥 Durgapur SD Hospital
      </Text>

      <Text style={{ marginBottom: 10 }}>
        📍 Durgapur, West Bengal
      </Text>

      <Text style={{ marginBottom: 10 }}>
        🕒 OPD Time: 9:00 AM - 3:00 PM
      </Text>

      <Text style={{ marginBottom: 10 }}>
        👨‍⚕️ Available Doctors: 12
      </Text>

      <Text style={{ marginBottom: 20 }}>
        🟢 Live Token Available
      </Text>

      <Text
        style={{
          fontSize: 20,
          fontWeight: "bold",
          marginBottom: 10,
        }}
      >
        Departments
      </Text>

      <Text>🫀 Cardiology</Text>
      <Text>🧠 Neurology</Text>
      <Text>🦴 Orthopedic</Text>
      <Text>👂 ENT</Text>

      <TouchableOpacity
        onPress={() => router.push("/doctor-list")}
        style={{
          backgroundColor: "#e53935",
          padding: 15,
          borderRadius: 12,
          alignItems: "center",
          marginTop: 25,
        }}
      >
        <Text
          style={{
            color: "white",
            fontSize: 18,
            fontWeight: "bold",
          }}
        >
          👨‍⚕️ View Doctors
        </Text>
      </TouchableOpacity>
    </View>
  );
}