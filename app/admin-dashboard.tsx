import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

export default function DoctorDashboard() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 30,
          fontWeight: "bold",
        }}
      >
        ⚙️ Admin Dashboard
      </Text>

      <TouchableOpacity
        onPress={() => router.push("/switch-role")}
        style={{
          marginTop: 30,
          backgroundColor: "#E53935",
          padding: 16,
          borderRadius: 15,
          width: "100%",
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
          🔄 Switch Role
        </Text>
      </TouchableOpacity>
    </View>
  );
}
     
    
    