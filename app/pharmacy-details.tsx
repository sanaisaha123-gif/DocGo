import { router, useLocalSearchParams } from "expo-router";
import { ScrollView, Text, TouchableOpacity } from "react-native";
import { pharmacies } from "../data/pharmacies";

export default function PharmacyDetailsScreen() {
  const params = useLocalSearchParams();

  const id = Array.isArray(params.id)
    ? params.id[0]
    : params.id;

  const pharmacy = pharmacies.find(
    (item) => item.id === id
  );

  if (!pharmacy) {
    return (
      <ScrollView
        contentContainerStyle={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text
          style={{
            fontSize: 24,
            fontWeight: "bold",
          }}
        >
          Pharmacy Not Found
        </Text>
      </ScrollView>
    );
  }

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
          fontSize: 28,
          fontWeight: "bold",
          marginBottom: 20,
        }}
      >
        🏥 {pharmacy.name}
      </Text>

      <Text style={{ fontSize: 18, marginBottom: 10 }}>
        ⭐ {pharmacy.rating}
      </Text>

      <Text style={{ fontSize: 18, marginBottom: 10 }}>
        📍 {pharmacy.address}
      </Text>

      <Text style={{ fontSize: 18, marginBottom: 10 }}>
        📞 {pharmacy.phone}
      </Text>

      <Text
        style={{
          color: "green",
          fontSize: 18,
          marginBottom: 30,
        }}
      >
        {pharmacy.open}
      </Text>

      <TouchableOpacity
        onPress={() =>
          router.push({
            pathname: "/medicine-list",
            params: {
              pharmacy: pharmacy.name,
            },
          })
        }
        style={{
          backgroundColor: "#e53935",
          padding: 16,
          borderRadius: 12,
          alignItems: "center",
        }}
      >
        <Text
          style={{
            color: "#fff",
            fontSize: 18,
            fontWeight: "bold",
          }}
        >
          View Medicines
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}