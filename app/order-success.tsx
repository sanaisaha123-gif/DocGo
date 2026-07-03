import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

export default function OrderSuccessScreen() {
  const orderId =
    "DG" + Math.floor(100000 + Math.random() * 900000);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#f5f5f5",
        justifyContent: "center",
        alignItems: "center",
        padding: 25,
      }}
    >
      <Text
        style={{
          fontSize: 80,
          marginBottom: 20,
        }}
      >
        ✅
      </Text>

      <Text
        style={{
          fontSize: 28,
          fontWeight: "bold",
          textAlign: "center",
        }}
      >
        Order Placed Successfully
      </Text>

      <Text
        style={{
          fontSize: 18,
          color: "gray",
          marginTop: 15,
          textAlign: "center",
        }}
      >
        Thank you for ordering with DocGo.
      </Text>

      <View
        style={{
          backgroundColor: "#fff",
          width: "100%",
          padding: 20,
          borderRadius: 15,
          marginTop: 30,
        }}
      >
        <Text
          style={{
            fontSize: 18,
            fontWeight: "bold",
            marginBottom: 10,
          }}
        >
          📦 Order Details
        </Text>

        <Text
          style={{
            marginBottom: 8,
          }}
        >
          Order ID: {orderId}
        </Text>

        <Text
          style={{
            marginBottom: 8,
          }}
        >
          Status: Order Confirmed
        </Text>

        <Text
          style={{
            marginBottom: 8,
          }}
        >
          Payment: Successful
        </Text>

        <Text
          style={{
            marginBottom: 8,
          }}
        >
          Estimated Delivery: 30-60 Minutes
        </Text>
      </View>

      <TouchableOpacity
        onPress={() => router.push("/track-order")}
        style={{
          backgroundColor: "#e53935",
          width: "100%",
          padding: 16,
          borderRadius: 12,
          alignItems: "center",
          marginTop: 25,
        }}
      >
        <Text
          style={{
            color: "#fff",
            fontSize: 18,
            fontWeight: "bold",
          }}
        >
          📍 Track Order
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => router.replace("/(tabs)")}
        style={{
          backgroundColor: "#ffffff",
          borderWidth: 2,
          borderColor: "#e53935",
          width: "100%",
          padding: 16,
          borderRadius: 12,
          alignItems: "center",
          marginTop: 15,
        }}
      >
        <Text
          style={{
            color: "#e53935",
            fontSize: 18,
            fontWeight: "bold",
          }}
        >
          🏠 Back to Home
        </Text>
      </TouchableOpacity>
    </View>
  );
}