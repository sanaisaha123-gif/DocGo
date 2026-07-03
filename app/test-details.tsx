import { router, useLocalSearchParams } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import { tests } from "../data/tests";

export default function TestDetailsScreen() {
  const params = useLocalSearchParams();

  const id = Array.isArray(params.id) ? params.id[0] : params.id;

  const test = tests.find((item) => item.id === String(id));
   if (!test) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          padding: 20,
        }}
      >
        <Text style={{ fontSize: 22, fontWeight: "bold" }}>
          Test Not Found
        </Text>
      </View>
    );
  }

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
        🧪 {test.name}
      </Text>

      <Text style={{ fontSize: 18, marginBottom: 10 }}>
        🏥 Lab: {test.lab}
      </Text>

      <Text style={{ fontSize: 18, marginBottom: 10 }}>
        💰 Price: ₹{test.price}
      </Text>

      <Text style={{ fontSize: 18, marginBottom: 10 }}>
        ⏰ Report Time: {test.reportTime}
      </Text>

      <Text style={{ fontSize: 18, marginBottom: 30 }}>
        {test.homeCollection
          ? "🏠 Home Collection Available"
          : "🏥 Visit Lab for Sample Collection"}
      </Text>

      <TouchableOpacity
        onPress={() =>
          router.push({
            pathname: "/book-test",
            params: {
              id: test.id,
            },
          })
        }
        style={{
          backgroundColor: "#e53935",
          padding: 15,
          borderRadius: 12,
          alignItems: "center",
        }}
      >
        <Text
          style={{
            color: "white",
            fontSize: 18,
            fontWeight: "bold",
          }}
        >
          Book Now
        </Text>
      </TouchableOpacity>
    </View>
  );
}