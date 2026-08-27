import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

const cities = [
  "Kolkata",
  "Howrah",
  "Durgapur",
  "Asansol",
  "Siliguri",
  "Murshidabad",
];

export default function SelectLocationScreen() {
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
        Select Location
      </Text>

      {cities.map((city) => (
        <TouchableOpacity
          key={city}
          onPress={() => router.back()}
          style={{
            backgroundColor: "white",
            padding: 18,
            borderRadius: 15,
            marginBottom: 12,
          }}
        >
          <Text
            style={{
              fontSize: 18,
            }}
          >
            📍 {city}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}