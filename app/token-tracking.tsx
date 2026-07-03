import { Text, View } from "react-native";

export default function TokenTrackingScreen() {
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
          textAlign: "center",
          marginBottom: 20,
        }}
      >
        🎟️ Live Token Tracking
      </Text>

      <View
        style={{
          backgroundColor: "white",
          padding: 20,
          borderRadius: 15,
        }}
      >
        <Text style={{ fontSize: 20, marginBottom: 15 }}>
          🟢 Status: Live
        </Text>

        <Text style={{ fontSize: 18, marginBottom: 10 }}>
          Current Token: 24
        </Text>

        <Text style={{ fontSize: 18, marginBottom: 10 }}>
          Your Token: 35
        </Text>

        <Text style={{ fontSize: 18, marginBottom: 10 }}>
          Patients Ahead: 11
        </Text>

        <Text style={{ fontSize: 18, marginBottom: 10 }}>
          Estimated Wait: 55 Minutes
        </Text>

        <Text
          style={{
            marginTop: 20,
            color: "gray",
          }}
        >
          Last Updated: 2 mins ago
        </Text>
      </View>
    </View>
  );
}