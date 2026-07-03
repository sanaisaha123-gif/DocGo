import { router, useLocalSearchParams } from "expo-router";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

export default function LabBookingScreen() {
  const params = useLocalSearchParams();

  const lab = Array.isArray(params.lab)
    ? params.lab[0]
    : params.lab;

  const tests = [
    {
      id: "cbc",
      name: "CBC Test",
      price: 299,
    },
    {
      id: "blood-sugar",
      name: "Blood Sugar Test",
      price: 199,
    },
    {
      id: "thyroid-profile",
      name: "Thyroid Profile",
      price: 499,
    },
    {
      id: "lipid-profile",
      name: "Lipid Profile",
      price: 599,
    },
  ];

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
        🏥 {lab}
      </Text>

      <Text
        style={{
          fontSize: 20,
          fontWeight: "bold",
          marginBottom: 20,
        }}
      >
        Available Tests
      </Text>

      {tests.map((item) => (
        <View
          key={item.id}
          style={{
            backgroundColor: "#fff",
            padding: 15,
            borderRadius: 12,
            marginBottom: 15,
          }}
        >
          <Text
            style={{
              fontSize: 18,
              fontWeight: "bold",
            }}
          >
            {item.name}
          </Text>

          <Text
            style={{
              marginTop: 5,
              color: "green",
            }}
          >
            ₹{item.price}
          </Text>

          <TouchableOpacity
            style={{
              marginTop: 15,
              backgroundColor: "#e53935",
              padding: 12,
              borderRadius: 10,
              alignItems: "center",
            }}
            onPress={() =>
              router.push({
                pathname: "/book-test",
                params: {
                  id: item.id,
                },
              })
            }
          >
            <Text
              style={{
                color: "#fff",
                fontWeight: "bold",
              }}
            >
              Book Now
            </Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}