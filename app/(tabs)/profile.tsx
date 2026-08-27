import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import { useUser } from "../context/UserContext";

export default function ProfileScreen() {
  const { user } = useUser();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#F5F5F5",
        padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 28,
          fontWeight: "bold",
          marginBottom: 25,
        }}
      >
        My Profile
      </Text>

      <View
        style={{
          backgroundColor: "white",
          padding: 20,
          borderRadius: 15,
          marginBottom: 20,
        }}
      >
        <Text style={{ fontSize: 20, fontWeight: "bold" }}>
          {user.name || "User"}
        </Text>

        <Text style={{ marginTop: 8 }}>
          📞 {user.phone}
        </Text>

        <Text style={{ marginTop: 5 }}>
          👤 {user.gender || "Not set"}
        </Text>
      </View>

      <TouchableOpacity
        style={buttonStyle}
        onPress={() => router.push("/book-appointment")}
      >
        <Text style={buttonText}>📅 Book Appointment</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={buttonStyle}
        onPress={() => router.push("/my-reports")}
      >
        <Text style={buttonText}>🧪 My Reports</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={buttonStyle}
        onPress={() => router.push("/add-family-member")}
      >
        <Text style={buttonText}>👨‍👩‍👧 Family Members</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[buttonStyle, { backgroundColor: "#E53935" }]}
        onPress={() => router.push("/role-selection")}
      >
        <Text style={[buttonText, { color: "white" }]}>
          ➕ Become a Provider
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={buttonStyle}
        onPress={() => router.push("/switch-role")}
      >
        <Text style={buttonText}>🔄 Switch Role</Text>
      </TouchableOpacity>
    </View>
  );
}

const buttonStyle = {
  backgroundColor: "white",
  padding: 18,
  borderRadius: 15,
  marginBottom: 15,
};

const buttonText = {
  fontSize: 18,
  fontWeight: "600" as const,
};