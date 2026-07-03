import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  Alert,
  ScrollView,
  Text,
  TouchableOpacity,
} from "react-native";

export default function PaymentScreen() {
  const params = useLocalSearchParams();

  const pharmacy = Array.isArray(params.pharmacy)
    ? params.pharmacy[0]
    : params.pharmacy;

  const deliveryCharge = Array.isArray(params.deliveryCharge)
    ? params.deliveryCharge[0]
    : params.deliveryCharge;

  const [method, setMethod] = useState("Cash on Delivery");

  const paymentMethods = [
    "Cash on Delivery",
    "UPI",
    "Credit Card",
    "Debit Card",
    "Net Banking",
  ];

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
          fontSize: 30,
          fontWeight: "bold",
          marginBottom: 20,
        }}
      >
        💳 Payment
      </Text>

      <Text
        style={{
          fontSize: 20,
          fontWeight: "bold",
          marginBottom: 15,
        }}
      >
        Pharmacy
      </Text>

      <Text
        style={{
          marginBottom: 20,
          fontSize: 18,
        }}
      >
        🏥 {pharmacy}
      </Text>

      <Text
        style={{
          fontSize: 20,
          fontWeight: "bold",
          marginBottom: 15,
        }}
      >
        Select Payment Method
      </Text>

      {paymentMethods.map((item) => (
        <TouchableOpacity
          key={item}
          onPress={() => setMethod(item)}
          style={{
            backgroundColor:
              method === item ? "#e53935" : "#ffffff",
            padding: 16,
            borderRadius: 12,
            marginBottom: 12,
          }}
        >
          <Text
            style={{
              color: method === item ? "#fff" : "#000",
              fontSize: 17,
              fontWeight: "bold",
            }}
          >
            {item}
          </Text>
        </TouchableOpacity>
      ))}

      <Text
        style={{
          fontSize: 18,
          marginTop: 20,
          marginBottom: 8,
        }}
      >
        🚚 Delivery Charge : ₹{deliveryCharge}
      </Text>

      <Text
        style={{
          fontSize: 18,
          color: "green",
          marginBottom: 30,
        }}
      >
        Medicine Price: Will be updated after pharmacist review
      </Text>

      <TouchableOpacity
        style={{
          backgroundColor: "#e53935",
          padding: 18,
          borderRadius: 12,
          alignItems: "center",
        }}
        onPress={() => {
          Alert.alert(
            "Order Placed",
            "Your medicine order has been placed successfully."
          );

          router.replace({
            pathname: "/order-success",
        });
        }}
      >
        <Text
          style={{
            color: "#fff",
            fontSize: 18,
            fontWeight: "bold",
          }}
        >
          Place Order
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}