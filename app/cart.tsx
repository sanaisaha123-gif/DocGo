import { Alert, Text, TouchableOpacity, View } from "react-native";

export default function CartScreen() {
  return (
    <View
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
        🛒 Cart
      </Text>

      <Text
        style={{
          fontSize: 18,
          marginBottom: 10,
        }}
      >
        1 Medicine Added
      </Text>

      <Text
        style={{
          fontSize: 18,
          marginBottom: 30,
          color: "green",
        }}
      >
        Total: ₹35
      </Text>

      <TouchableOpacity
        onPress={() =>
          Alert.alert(
            "Order Placed",
            "Medicine order placed successfully."
          )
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
            color: "#fff",
            fontWeight: "bold",
            fontSize: 18,
          }}
        >
          Place Order
        </Text>
      </TouchableOpacity>
    </View>
  );
}