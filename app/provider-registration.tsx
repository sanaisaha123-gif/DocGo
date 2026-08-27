import { router } from "expo-router";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

const providers = [
  {
    title: "Doctor",
    icon: "👨‍⚕️",
    route: "/doctor-registration",
  },
  {
    title: "Hospital",
    icon: "🏥",
    route: "",
  },
  {
    title: "Nursing Home",
    icon: "🏨",
    route: "",
  },
  {
    title: "Pharmacy",
    icon: "💊",
    route: "",
  },
  {
    title: "Lab",
    icon: "🧪",
    route: "",
  },
  {
    title: "Ambulance",
    icon: "🚑",
    route: "",
  },
];

export default function ProviderRegistration() {
  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: "#F5F7FA",
      }}
      contentContainerStyle={{
        padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 30,
          fontWeight: "bold",
          marginBottom: 10,
        }}
      >
        Register as Provider
      </Text>

      <Text
        style={{
          color: "#666",
          marginBottom: 25,
          fontSize: 16,
        }}
      >
        Choose your healthcare service
      </Text>

      {providers.map((item) => (
        <TouchableOpacity
          key={item.title}
          onPress={() => {
            if (item.route) {
              router.push(item.route as any);
            }
          }}
          style={{
            backgroundColor: "white",
            padding: 20,
            borderRadius: 18,
            marginBottom: 18,
            flexDirection: "row",
            alignItems: "center",
            elevation: 3,
          }}
        >
          <Text
            style={{
              fontSize: 34,
              marginRight: 18,
            }}
          >
            {item.icon}
          </Text>

          <View>
            <Text
              style={{
                fontSize: 20,
                fontWeight: "bold",
              }}
            >
              {item.title}
            </Text>

            <Text
              style={{
                color: "gray",
              }}
            >
              Register your {item.title}
            </Text>
          </View>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}