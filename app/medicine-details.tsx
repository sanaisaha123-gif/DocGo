import { router, useLocalSearchParams } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

const medicines = [
  {
    id: "1",
    name: "Paracetamol 650",
    brand: "Dolo",
    price: 35,
  },
  {
    id: "2",
    name: "Azithromycin 500",
    brand: "Azee",
    price: 120,
  },
  {
    id: "3",
    name: "Vitamin C Tablets",
    brand: "Limcee",
    price: 65,
  },
  {
    id: "4",
    name: "ORS Powder",
    brand: "Electral",
    price: 28,
  },
];

export default function MedicineDetails() {
  const params = useLocalSearchParams();

  const id = Array.isArray(params.id)
    ? params.id[0]
    : params.id;

  const medicine = medicines.find((m) => m.id === id);

  if (!medicine) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text>Medicine Not Found</Text>
      </View>
    );
  }

  return (
    <View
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
        }}
      >
        {medicine.name}
      </Text>

      <Text
        style={{
          marginTop: 15,
          fontSize: 18,
        }}
      >
        Brand: {medicine.brand}
      </Text>

      <Text
        style={{
          marginTop: 10,
          fontSize: 18,
          color: "green",
        }}
      >
        Price: ₹{medicine.price}
      </Text>

      <TouchableOpacity
        onPress={() =>
          router.push({
            pathname: "/cart",
            params: {
              id: medicine.id,
            },
          })
        }
        style={{
          backgroundColor: "#e53935",
          padding: 15,
          borderRadius: 12,
          marginTop: 30,
          alignItems: "center",
        }}
      >
        <Text
          style={{
            color: "#fff",
            fontWeight: "bold",
            fontSize: 18,
          }}
        >
          Add to Cart
        </Text>
      </TouchableOpacity>
    </View>
  );
}