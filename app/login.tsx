import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useUser } from "./context/UserContext";

export default function HomeScreen() {
  const [phone, setPhone] = useState("");
  const { user, setUser } = useUser();
  
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "white",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      {/* Logo */}
      <Image
        source={require("../assets/images/DocGo.jpeg")}
        style={{
          width: 150,
          height: 150,
          marginBottom: 30,
        }}
        resizeMode="contain"
      />

      {/* Title */}
      <Text
        style={{
          fontSize: 28,
          fontWeight: "bold",
          marginBottom: 10,
        }}
      >
        Welcome to DocGo
      </Text>

      {/* Subtitle */}
      <Text
        style={{
          fontSize: 16,
          color: "gray",
          marginBottom: 30,
        }}
      >
        Enter your phone number
      </Text>

      {/* Phone Input */}
      <View
        style={{
          flexDirection: "row",
          width: "100%",
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 10,
          marginBottom: 20,
          alignItems: "center",
        }}
      >
        <Text
          style={{
            paddingHorizontal: 15,
            fontSize: 16,
            fontWeight: "bold",
          }}
        >
          +91
        </Text>

        <TextInput
          placeholder="Enter mobile number"
          keyboardType="phone-pad"
          maxLength={10}
          value={phone}
          onChangeText={setPhone}
          style={{
            flex: 1,
            padding: 15,
            fontSize: 16,
          }}
        />
      </View>

      {/* Continue Button */}
      <TouchableOpacity
        onPress={() => {
          const phoneRegex = /^[6-9]\d{9}$/;

          if (!phoneRegex.test(phone)) {
            Alert.alert(
              "Invalid Mobile Number",
              "Please enter a valid Indian mobile number."
            );
            return;
          }

          setUser({
            ...user,
            phone,
          });

          router.push("/otp");
        }}
        style={{
          backgroundColor: "#E53935",
          width: "100%",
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
          Continue
        </Text>
      </TouchableOpacity>
    </View>
  );
}