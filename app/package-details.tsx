import { router } from "expo-router";
import { ScrollView, Text, TouchableOpacity } from "react-native";

export default function PackageDetailsScreen() {
  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: "#f5f5f5",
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
        📦 Basic Health Checkup
      </Text>

      <Text
        style={{
          fontSize: 18,
          marginBottom: 10,
        }}
      >
        💰 Price: ₹799
      </Text>

      <Text
        style={{
          fontSize: 18,
          marginBottom: 10,
        }}
      >
        🧪 Includes:
      </Text>

      <Text style={{ marginBottom: 5 }}>
        • CBC Test
      </Text>

      <Text style={{ marginBottom: 5 }}>
        • Blood Sugar Test
      </Text>

      <Text style={{ marginBottom: 5 }}>
        • Urine Routine Test
      </Text>

      <Text
        style={{
          marginTop: 20,
          marginBottom: 30,
          color: "#1976d2",
        }}
      >
        🏠 Home Collection Available
      </Text>

      <TouchableOpacity
        onPress={() => router.push("/book-package")}
        style={{
          backgroundColor: "#e53935",
          padding: 15,
          borderRadius: 12,
          alignItems: "center",
        }}
      >
        <Text
          style={{
            color: "#ffffff",
            fontSize: 18,
            fontWeight: "bold",
          }}
        >
          Book Package
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}