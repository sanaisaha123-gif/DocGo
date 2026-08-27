import { router } from "expo-router";
import { useState } from "react";
import {
    Alert,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
} from "react-native";

export default function PharmacyRegistrationScreen() {
  const [pharmacyName, setPharmacyName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [licenseNo, setLicenseNo] = useState("");
  const [address, setAddress] = useState("");

  const continueRegistration = () => {
    if (
      !pharmacyName ||
      !ownerName ||
      !licenseNo ||
      !address
    ) {
      Alert.alert(
        "Incomplete Details",
        "Please fill all fields."
      );
      return;
    }

    router.push("/pharmacy-dashboard");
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
        💊 Pharmacy Registration
      </Text>

      <TextInput
        placeholder="Pharmacy Name"
        value={pharmacyName}
        onChangeText={setPharmacyName}
        style={inputStyle}
      />

      <TextInput
        placeholder="Owner Name"
        value={ownerName}
        onChangeText={setOwnerName}
        style={inputStyle}
      />

      <TextInput
        placeholder="Drug License Number"
        value={licenseNo}
        onChangeText={setLicenseNo}
        style={inputStyle}
      />

      <TextInput
        placeholder="Pharmacy Address"
        value={address}
        onChangeText={setAddress}
        multiline
        style={[inputStyle, { height: 100 }]}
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