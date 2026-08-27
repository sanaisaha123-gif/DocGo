import { router } from "expo-router";
import { useState } from "react";
import {
    Alert,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
} from "react-native";

export default function AmbulanceRegistrationScreen() {
  const [driverName, setDriverName] = useState("");
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceArea, setServiceArea] = useState("");

  const continueRegistration = () => {
    if (!driverName || !vehicleNumber || !phone || !serviceArea) {
      Alert.alert("Incomplete Details", "Please fill all fields.");
      return;
    }

    router.push("/ambulance-dashboard");
  };

  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: "#F5F7FA",
        padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 30,
          fontWeight: "bold",
          marginBottom: 25,
        }}
      >
        🚑 Ambulance Registration
      </Text>

      <TextInput
        placeholder="Driver Name"
        value={driverName}
        onChangeText={setDriverName}
        style={inputStyle}
      />

      <TextInput
        placeholder="Ambulance Vehicle Number"
        value={vehicleNumber}
        onChangeText={setVehicleNumber}
        style={inputStyle}
      />

      <TextInput
        placeholder="Mobile Number"
        keyboardType="phone-pad"
        value={phone}
        onChangeText={setPhone}
        style={inputStyle}
      />

      <TextInput
        placeholder="Service Area (City/District)"
        value={serviceArea}
        onChangeText={setServiceArea}
        style={inputStyle}
      />

      <TouchableOpacity
        onPress={continueRegistration}
        style={{
          backgroundColor: "#E53935",
          padding: 18,
          borderRadius: 15,
          alignItems: "center",
          marginTop: 20,
        }}
      >
        <Text
          style={{
            color: "white",
            fontSize: 20,
            fontWeight: "bold",
          }}
        >
          Continue
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const inputStyle = {
  backgroundColor: "white",
  borderRadius: 15,
  padding: 15,
  marginBottom: 18,
  fontSize: 17,
};