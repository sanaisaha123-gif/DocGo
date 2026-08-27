import { router } from "expo-router";
import { useState } from "react";
import {
    Alert,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
} from "react-native";

export default function HospitalRegistrationScreen() {
  const [hospitalName, setHospitalName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [licenseNo, setLicenseNo] = useState("");
  const [address, setAddress] = useState("");

  const continueRegistration = () => {
    if (!hospitalName || !ownerName || !licenseNo || !address) {
      Alert.alert("Incomplete Details", "Please fill all fields.");
      return;
    }

    router.push("/hospital-dashboard");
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
        🏥 Hospital Registration
      </Text>

      <TextInput
        placeholder="Hospital Name"
        value={hospitalName}
        onChangeText={setHospitalName}
        style={inputStyle}
      />

      <TextInput
        placeholder="Owner / Authority Name"
        value={ownerName}
        onChangeText={setOwnerName}
        style={inputStyle}
      />

      <TextInput
        placeholder="Hospital License Number"
        value={licenseNo}
        onChangeText={setLicenseNo}
        style={inputStyle}
      />

      <TextInput
        placeholder="Hospital Address"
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
          marginTop: 25,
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