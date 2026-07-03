import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

export default function HospitalListScreen() {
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
          marginBottom: 20,
        }}
      >
        🏥 Hospitals
      </Text>

      <TouchableOpacity
        onPress={() => router.push("/hospital-details")}
        style={{
          backgroundColor: "white",
          padding: 18,
          borderRadius: 15,
          marginBottom: 15,
        }}
      >
        <Text style={{ fontSize: 18, fontWeight: "bold" }}>
          Durgapur SD Hospital
        </Text>
        <Text>📍 Durgapur</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => router.push("/hospital-details")}
        style={{
          backgroundColor: "white",
          padding: 18,
          borderRadius: 15,
          marginBottom: 15,
        }}
      >
        <Text style={{ fontSize: 18, fontWeight: "bold" }}>
          Burdwan Medical College
        </Text>
        <Text>📍 Burdwan</Text>
      </TouchableOpacity>
    </View>
  );
}