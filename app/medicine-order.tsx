import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
} from "react-native";

export default function MedicineOrderScreen() {
  const params = useLocalSearchParams();

  const pharmacy = Array.isArray(params.pharmacy)
    ? params.pharmacy[0]
    : params.pharmacy;

  const [patientName, setPatientName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");

  const [deliveryType, setDeliveryType] = useState("Visit Pharmacy");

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
        💊 Medicine Order
      </Text>

      <Text
        style={{
          fontSize: 20,
          fontWeight: "bold",
          marginBottom: 20,
        }}
      >
        🏥 {pharmacy}
      </Text>

      <Text
        style={{
          fontWeight: "bold",
          marginBottom: 8,
        }}
      >
        Patient Name
      </Text>

      <TextInput
        placeholder="Enter patient name"
        value={patientName}
        onChangeText={setPatientName}
        style={{
          backgroundColor: "#fff",
          padding: 15,
          borderRadius: 10,
          marginBottom: 15,
        }}
      />

      <Text
        style={{
          fontWeight: "bold",
          marginBottom: 8,
        }}
      >
        Mobile Number
      </Text>

      <TextInput
        placeholder="Enter mobile number"
        value={phone}
        onChangeText={(text) => {
          const numbersOnly = text.replace(/[^0-9]/g, "");
          setPhone(numbersOnly);
        }}
        keyboardType="numeric"
        maxLength={10}
        autoComplete="tel"
        style={{
          backgroundColor: "#fff",
          padding: 15,
          borderRadius: 10,
          marginBottom: 15,
        }}
      />

      

      {deliveryType !== "Visit Pharmacy" && (
  <>
    <Text
      style={{
        fontWeight: "bold",
        marginBottom: 8,
      }}
    >
      Delivery Address
    </Text>

    <TextInput
      placeholder="Enter complete address"
      multiline
      value={address}
      onChangeText={setAddress}
      style={{
        backgroundColor: "#fff",
        padding: 15,
        borderRadius: 10,
        height: 100,
        textAlignVertical: "top",
        marginBottom: 20,
      }}
    />
  </>
)}

      <Text
        style={{
          fontWeight: "bold",
          marginBottom: 10,
        }}
      >
        Delivery Type
      </Text>

      <TouchableOpacity
        onPress={() => setDeliveryType("Visit Pharmacy")}
        style={{
          backgroundColor:
            deliveryType === "Visit Pharmacy"
              ? "#e53935"
              : "#ffffff",
            padding: 15,
            borderRadius: 10,
            marginBottom: 10,
        }}
      >
        <Text
          style={{
            color:
              deliveryType === "Visit Pharmacy"
                ? "#fff"
                : "#000",
              fontWeight: "bold",
          }}
        >
    🏪 Visit Pharmacy (No Delivery Charge)
  </Text>
</TouchableOpacity>

{/* Normal Delivery */}

<TouchableOpacity
  onPress={() => setDeliveryType("Normal")}
  style={{
    backgroundColor:
      deliveryType === "Normal"
        ? "#e53935"
        : "#ffffff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  }}
>
  <Text
    style={{
      color:
        deliveryType === "Normal"
          ? "#fff"
          : "#000",
      fontWeight: "bold",
    }}
  >
    🚚 Normal Delivery
  </Text>
</TouchableOpacity>

{/* Express Delivery */}

<TouchableOpacity
  onPress={() => setDeliveryType("Express")}
  style={{
    backgroundColor:
      deliveryType === "Express"
        ? "#e53935"
        : "#ffffff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  }}
>
  <Text
    style={{
      color:
        deliveryType === "Express"
          ? "#fff"
          : "#000",
      fontWeight: "bold",
    }}
  >
    ⚡ Express Delivery
  </Text>
</TouchableOpacity>
      <Text
        style={{
          fontWeight: "bold",
          marginBottom: 8,
        }}
      >
        Additional Notes (Optional)
      </Text>

      <TextInput
        placeholder="Any special instructions..."
        multiline
        value={notes}
        onChangeText={setNotes}
        style={{
          backgroundColor: "#fff",
          padding: 15,
          borderRadius: 10,
          height: 100,
          textAlignVertical: "top",
          marginBottom: 30,
        }}
      />

      <TouchableOpacity
        style={{
          backgroundColor: "#e53935",
          padding: 16,
          borderRadius: 12,
          alignItems: "center",
        }}
        onPress={() => {
  if (patientName.trim() === "") {
    alert("Please enter patient name.");
    return;
  }

  if (phone.length !== 10) {
    alert("Please enter a valid 10-digit mobile number.");
    return;
  }

  if (
    deliveryType !== "Visit Pharmacy" &&
    address.trim() === ""
  ) {
    alert("Please enter delivery address.");
    return;
  }

  router.push({
    pathname: "/order-summary",
    params: {
      pharmacy,
      patientName,
      phone,
      address,
      deliveryType,
    },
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
          Continue
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}