import { router } from "expo-router";
import { useState } from "react";
import {
    Alert,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function AdminLoginScreen() {
  const [adminId, setAdminId] = useState("");
  const [password, setPassword] = useState("");

  const login = () => {
    if (!adminId || !password) {
      Alert.alert("Missing Details", "Please fill all fields.");
      return;
    }

    router.push("/admin-dashboard");
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#F5F7FA",
        justifyContent: "center",
        padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 30,
          fontWeight: "bold",
          marginBottom: 30,
          textAlign: "center",
        }}
      >
        ⚙️ Admin Login
      </Text>

      <TextInput
        placeholder="Admin ID"
        value={adminId}
        onChangeText={setAdminId}
        style={inputStyle}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={inputStyle}
      />

      <TouchableOpacity
        onPress={login}
        style={{
          backgroundColor: "#E53935",
          padding: 18,
          borderRadius: 15,
          alignItems: "center",
        }}
      >
        <Text
          style={{
            color: "white",
            fontSize: 20,
            fontWeight: "bold",
          }}
        >
          Login
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const inputStyle = {
  backgroundColor: "white",
  borderRadius: 15,
  padding: 15,
  marginBottom: 18,
  fontSize: 17,
};