import { router, useLocalSearchParams } from "expo-router";
import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function OrderSummaryScreen() {
  const params = useLocalSearchParams();

  const pharmacy = Array.isArray(params.pharmacy)
    ? params.pharmacy[0]
    : params.pharmacy;

  const patientName = Array.isArray(params.patientName)
    ? params.patientName[0]
    : params.patientName;

  const phone = Array.isArray(params.phone)
    ? params.phone[0]
    : params.phone;

  const address = Array.isArray(params.address)
    ? params.address[0]
    : params.address;

  const deliveryType = Array.isArray(params.deliveryType)
    ? params.deliveryType[0]
    : params.deliveryType;

  // Delivery charge
  const deliveryCharge =
    deliveryType === "Visit Pharmacy"
      ? 0
      : deliveryType === "Express"
      ? 100
      : 40;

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
        📋 Order Summary
      </Text>

      {/* Pharmacy */}

      <View
        style={{
          backgroundColor: "#fff",
          borderRadius: 15,
          padding: 20,
          marginBottom: 20,
        }}
      >
        <Text
          style={{
            fontSize: 20,
            fontWeight: "bold",
            marginBottom: 15,
          }}
        >
          🏥 Selected Pharmacy
        </Text>

        <Text>{pharmacy}</Text>
      </View>

      {/* Patient */}

      <View
        style={{
          backgroundColor: "#fff",
          borderRadius: 15,
          padding: 20,
          marginBottom: 20,
        }}
      >
        <Text
          style={{
            fontSize: 20,
            fontWeight: "bold",
            marginBottom: 15,
          }}
        >
          👤 Patient Details
        </Text>

        <Text>Name : {patientName}</Text>

        <Text style={{ marginTop: 8 }}>
          Phone : {phone}
        </Text>

        {deliveryType !== "Visit Pharmacy" && (
          <>
            <Text style={{ marginTop: 8 }}>
              Address :
            </Text>

            <Text>{address}</Text>
          </>
        )}
      </View>

      {/* Delivery */}

      <View
        style={{
          backgroundColor: "#fff",
          borderRadius: 15,
          padding: 20,
          marginBottom: 20,
        }}
      >
        <Text
          style={{
            fontSize: 20,
            fontWeight: "bold",
            marginBottom: 15,
          }}
        >
          🚚 Delivery Details
        </Text>

        <Text>
          Delivery Type : {deliveryType}
        </Text>

        <Text style={{ marginTop: 8 }}>
          Delivery Charge :{" "}
          {deliveryCharge === 0 ? "Free" : `₹${deliveryCharge}`}
        </Text>

        <Text
          style={{
            marginTop: 8,
            color: "green",
            fontWeight: "bold",
          }}
        >
          Medicine Cost: Will be confirmed after pharmacist verification.
        </Text>
      </View>

      {/* Estimated Charges */}

      <View
        style={{
          backgroundColor: "#fff",
          borderRadius: 15,
          padding: 20,
          marginBottom: 30,
        }}
      >
        <Text
          style={{
            fontSize: 20,
            fontWeight: "bold",
            marginBottom: 15,
          }}
        >
          💰 Estimated Charges
        </Text>

        <Text>
          Medicine Cost : Pending Pharmacist Verification
        </Text>

        <Text style={{ marginTop: 8 }}>
          Delivery Charge :{" "}
          {deliveryCharge === 0 ? "Free" : `₹${deliveryCharge}`}
        </Text>

        <Text
          style={{
            marginTop: 15,
            color: "#e53935",
            fontWeight: "bold",
            fontSize: 18,
          }}
        >
          {deliveryCharge === 0
            ? "Total: Medicine cost only (Pay at Pharmacy)"
            : "Total: Medicine cost + Delivery charge (Final amount after pharmacist review)"}
        </Text>
      </View>

      <TouchableOpacity
        style={{
          backgroundColor: "#e53935",
          padding: 16,
          borderRadius: 12,
          alignItems: "center",
          marginBottom: 30,
        }}
        onPress={() =>
          router.push({
            pathname: "/payment",
            params: {
              pharmacy,
              patientName,
              phone,
              address,
              deliveryType,
              deliveryCharge,
            },
          })
        }
      >
        <Text
          style={{
            color: "#fff",
            fontSize: 18,
            fontWeight: "bold",
          }}
        >
          Proceed to Payment
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}