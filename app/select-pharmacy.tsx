import { router } from "expo-router";
import { ScrollView, Text, TouchableOpacity } from "react-native";

const pharmacies = [
  {
    id: "apollo",
    name: "Apollo Pharmacy",
    rating: "⭐ 4.9",
    address: "Kolkata",
  },
  {
    id: "medplus",
    name: "MedPlus",
    rating: "⭐ 4.8",
    address: "Howrah",
  },
  {
    id: "wellness",
    name: "Wellness Forever",
    rating: "⭐ 4.7",
    address: "Durgapur",
  },
  {
    id: "tata",
    name: "Tata 1mg Pharmacy",
    rating: "⭐ 4.8",
    address: "Asansol",
  },
];

export default function SelectPharmacyScreen() {
  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: "#f5f5f5",
        padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 30,
          fontWeight: "bold",
          marginBottom: 20,
        }}
      >
        🏥 Select Pharmacy
      </Text>

      {pharmacies.map((item) => (
        <TouchableOpacity
          key={item.id}
          onPress={() =>
            router.push({
              pathname: "/medicine-order",
              params: {
                pharmacy: item.name,
              },
            })
          }
          style={{
            backgroundColor: "#fff",
            padding: 18,
            borderRadius: 15,
            marginBottom: 15,
          }}
        >
          <Text
            style={{
              fontSize: 20,
              fontWeight: "bold",
            }}
          >
            {item.name}
          </Text>

          <Text
            style={{
              marginTop: 5,
              color: "gray",
            }}
          >
            {item.rating}
          </Text>

          <Text
            style={{
              marginTop: 5,
            }}
          >
            📍 {item.address}
          </Text>

          <Text
            style={{
              marginTop: 10,
              color: "#e53935",
              fontWeight: "bold",
            }}
          >
            Select Pharmacy →
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}