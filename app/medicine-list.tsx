import { router, useLocalSearchParams } from "expo-router";
import {
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export default function MedicineListScreen() {
  const params = useLocalSearchParams();

  const pharmacy = Array.isArray(params.pharmacy)
    ? params.pharmacy[0]
    : params.pharmacy;

  const medicines = [
    {
      id: "1",
      name: "Paracetamol 650",
      company: "Dolo",
      price: 35,
    },
    {
      id: "2",
      name: "Azithromycin 500",
      company: "Azee",
      price: 120,
    },
    {
      id: "3",
      name: "Vitamin C Tablets",
      company: "Limcee",
      price: 65,
    },
    {
      id: "4",
      name: "ORS Powder",
      company: "Electral",
      price: 28,
    },
    {
      id: "5",
      name: "Crocin Advance",
      company: "GSK",
      price: 42,
    },
    {
      id: "6",
      name: "Cetirizine",
      company: "Cetzine",
      price: 55,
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
          marginBottom: 5,
        }}
      >
        💊 Medicines
      </Text>

      <Text
        style={{
          fontSize: 18,
          color: "gray",
          marginBottom: 20,
        }}
      >
        {pharmacy}
      </Text>

      {medicines.map((item) => (
        <View
          key={item.id}
          style={{
            backgroundColor: "#fff",
            padding: 18,
            borderRadius: 12,
            marginBottom: 15,
          }}
        >
          <Text
            style={{
              fontSize: 19,
              fontWeight: "bold",
            }}
          >
            {item.name}
          </Text>

          <Text
            style={{
              color: "gray",
              marginTop: 5,
            }}
          >
            {item.company}
          </Text>

          <Text
            style={{
              color: "green",
              marginTop: 8,
              fontWeight: "bold",
            }}
          >
            ₹{item.price}
          </Text>

          <TouchableOpacity
            onPress={() =>
              router.push({
                pathname: "/medicine-details",
                params: {
                  id: item.id,
                },
              })
            }
            style={{
              marginTop: 15,
              backgroundColor: "#e53935",
              padding: 12,
              borderRadius: 10,
              alignItems: "center",
            }}
          >
            <Text
              style={{
                color: "#fff",
                fontWeight: "bold",
              }}
            >
              Buy Now
            </Text>
          </TouchableOpacity> 
        </View>
      ))}
    </ScrollView>
  );
}