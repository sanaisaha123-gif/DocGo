import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";
import { useUser } from "./context/UserContext";

export default function SwitchRoleScreen() {
  const { user, setUser } = useUser();

  const roleIcons: any = {
    patient: "👤",
    doctor: "👨‍⚕️",
    hospital: "🏥",
    pharmacy: "💊",
    lab: "🧪",
    ambulance: "🚑",
    admin: "⚙️",
  };

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#F5F7FA",
        padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 28,
          fontWeight: "bold",
          marginBottom: 10,
        }}
      >
        Switch Role
      </Text>

      <Text
        style={{
          color: "gray",
          marginBottom: 25,
        }}
      >
        Current Role : {user.currentRole.toUpperCase()}
      </Text>

      {user.roles.map((role) => (
        <TouchableOpacity
          key={role}
          onPress={() => {
            setUser({
              ...user,
              currentRole: role,
            });

            router.replace("/(tabs)");
          }}
          style={{
            backgroundColor:
              role === user.currentRole
                ? "#E53935"
                : "white",

            padding: 18,
            borderRadius: 18,
            marginBottom: 15,

            elevation: 3,
          }}
        >
          <Text
            style={{
              fontSize: 22,
            }}
          >
            {roleIcons[role]}
          </Text>

          <Text
            style={{
              fontSize: 18,
              fontWeight: "bold",
              marginTop: 5,
              color:
                role === user.currentRole
                  ? "white"
                  : "black",
            }}
          >
            {role.toUpperCase()}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}