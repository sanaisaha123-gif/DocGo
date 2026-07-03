import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function OtpScreen() {
  const [otp, setOtp] = useState("");

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "white",
        justifyContent: "center",
        padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 28,
          fontWeight: "bold",
          textAlign: "center",
          marginBottom: 10,
        }}
      >
        Verify OTP
      </Text>

      <Text
        style={{
          textAlign: "center",
          color: "gray",
          marginBottom: 30,
        }}
      >
        Enter the 6-digit OTP sent to your mobile number
      </Text>

      <TextInput
        placeholder="Enter OTP"
        keyboardType="number-pad"
        maxLength={6}
        value={otp}
        onChangeText={setOtp}
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 10,
          padding: 15,
          fontSize: 18,
          marginBottom: 20,
        }}
      />

      <TouchableOpacity
        onPress={() => {
          if (otp.length !== 6) {
            Alert.alert(
              "Invalid OTP",
              "Please enter a valid 6-digit OTP"
            );
            return;
          }

          router.push("/profile-setup");
        }}
        style={{
          backgroundColor: "#e53935",
          padding: 15,
          borderRadius: 10,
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
          Verify OTP
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={{
          marginTop: 20,
          alignItems: "center",
        }}
      >
        <Text
          style={{
            color: "#e53935",
            fontWeight: "bold",
          }}
        >
          Resend OTP
        </Text>
      </TouchableOpacity>
    </View>
  );
}