import { router, useLocalSearchParams } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

export default function LabDetailsScreen() {
  const params = useLocalSearchParams();

  const id = Array.isArray(params.id)
    ? params.id[0]
    : params.id;

  let labName = "";
  let rating = "";
  let address = "";

  if (id === "apollo") {
    labName = "Apollo Diagnostics";
    rating = "⭐ 4.8";
    address = "Kolkata";
  } else if (id === "lal") {
    labName = "Dr Lal PathLabs";
    rating = "⭐ 4.7";
    address = "Howrah";
  } else if (id === "srl") {
    labName = "SRL Diagnostics";
    rating = "⭐ 4.6";
    address = "Durgapur";
  } else {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text>No Lab Found</Text>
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
          marginBottom: 20,
        }}
      >
        🏥 {labName}
      </Text>

      <Text
        style={{
          fontSize: 18,
          marginBottom: 10,
        }}
      >
        Rating: {rating}
      </Text>

      <Text
        style={{
          fontSize: 18,
          marginBottom: 10,
        }}
      >
        Address: {address}
      </Text>

      <Text
        style={{
          fontSize: 18,
          marginTop: 20,
        }}
      >
        Home Collection Available
      </Text>
      <TouchableOpacity
        onPress={() => 
          router.push({
            pathname: "/lab-booking",
            params: {
              lab: labName,
            },
          })
        }
        
        style={{
          backgroundColor: "#e53935",
          padding: 15,
          borderRadius: 12,
          alignItems: "center",
          marginTop: 20,
        }}
      >
        <Text
          style={{
            color: "#fff",
            fontSize: 18,
            fontWeight: "bold",
          }}
        >
          Book Test
        </Text>
      </TouchableOpacity>
    </View>
  );
}



