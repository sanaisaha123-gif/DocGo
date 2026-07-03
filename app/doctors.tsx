import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

export default function DoctorsScreen() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "white",
        padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 28,
          fontWeight: "bold",
          textAlign: "center",
          marginBottom: 30,
        }}
      >
        Choose Treatment Type
      </Text>

      <TouchableOpacity
        onPress={() => router.push("/allopathy")}
        style={{
          backgroundColor: "#f5f5f5",
          padding: 20,
          borderRadius: 10,
          marginBottom: 15,
        }}
      >
        <Text style={{ fontSize: 18 }}>🩺 Allopathy</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={{
          backgroundColor: "#f5f5f5",
          padding: 20,
          borderRadius: 10,
          marginBottom: 15,
        }}
      >
        <Text style={{ fontSize: 18 }}>🌿 Homeopathy</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={{
          backgroundColor: "#f5f5f5",
          padding: 20,
          borderRadius: 10,
          marginBottom: 15,
        }}
      >
        <Text style={{ fontSize: 18 }}>🍃 Ayurvedic</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={{
          backgroundColor: "#f5f5f5",
          padding: 20,
          borderRadius: 10,
          marginBottom: 15,
        }}
      >
        <Text style={{ fontSize: 18 }}>🦷 Dental</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={{
          backgroundColor: "#f5f5f5",
          padding: 20,
          borderRadius: 10,
          marginBottom: 15,
        }}
      >
        <Text style={{ fontSize: 18 }}>💪 Physiotherapy</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={{
          backgroundColor: "#f5f5f5",
          padding: 20,
          borderRadius: 10,
        }}
      >
        <Text style={{ fontSize: 18 }}>👓 Optometry</Text>
      </TouchableOpacity>
    </View>
  );
}