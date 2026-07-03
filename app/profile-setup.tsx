import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function ProfileSetupScreen() {
  const [name, setName] = useState("");
  const [gender, setGender] = useState("");
  const [dob, setDob] = useState("");

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "white",
        padding: 20,
        justifyContent: "center",
      }}
    >
      <Text
        style={{
          fontSize: 28,
          fontWeight: "bold",
          textAlign: "center",
          marginBottom: 30,
        }}
      >
        Complete Your Profile
      </Text>

      <TextInput
        placeholder="Full Name"
        value={name}
        onChangeText={setName}
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 10,
          padding: 15,
          marginBottom: 15,
        }}
      />

      <TextInput
        placeholder="Gender (Male/Female/Other)"
        value={gender}
        onChangeText={setGender}
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 10,
          padding: 15,
          marginBottom: 15,
        }}
      />

      <TextInput
        placeholder="Date of Birth (DD/MM/YYYY)"
        value={dob}
        onChangeText={setDob}
        style={{
          borderWidth: 1,
          borderColor: "#ccc",
          borderRadius: 10,
          padding: 15,
          marginBottom: 25,
        }}
      />

      <TouchableOpacity
        onPress={() => {
          if (!/^[A-Za-z ]+$/.test(name)) {
            Alert.alert(
              "Invalid Name",
              "Name should contain letters only"
            );
            return;
          }

          if (
            gender.toLowerCase() !== "male" &&
            gender.toLowerCase() !== "female" &&
            gender.toLowerCase() !== "other"
            ) {
              Alert.alert(
                "Invalid Gender",
                "Please enter Male, Female, or Other"
              );
              return;
            }
            
            if (!/^\d{2}\/\d{2}\/\d{4}$/.test(dob)) {
              Alert.alert(
                "Invalid Date",
                "Use format DD/MM/YYYY"
              );
              return;
            }
          

          router.push("/home");
        }}
        style={{
          backgroundColor: "red",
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