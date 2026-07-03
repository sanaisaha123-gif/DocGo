import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

export default function OpdScreen() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#f8f9fa",
        padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 28,
          fontWeight: "bold",
          textAlign: "center",
          marginBottom: 10,
        }}
      >
        🎟️ OPD Services
      </Text>

      <Text
        style={{
          textAlign: "center",
          color: "gray",
          marginBottom: 30,
        }}
      >
        Select OPD Type
      </Text>

      <TouchableOpacity 
        style={card}
        onPress={() => router.push("/govt-opd")}
        >
        <Text style={title}>🏛️ Government Hospital OPD</Text>
        <Text style={subtitle}>সরকারি হাসপাতাল</Text>
      </TouchableOpacity>

      <TouchableOpacity style={card}>
        <Text style={title}>🏥 Private Hospital OPD</Text>
        <Text style={subtitle}>বেসরকারি হাসপাতাল</Text>
      </TouchableOpacity>

      <TouchableOpacity style={card}>
        <Text style={title}>🏠 Clinic OPD</Text>
        <Text style={subtitle}>ক্লিনিক</Text>
      </TouchableOpacity>

      <TouchableOpacity style={card}>
        <Text style={title}>🏨 Nursing Home OPD</Text>
        <Text style={subtitle}>নার্সিং হোম</Text>
      </TouchableOpacity>

      <TouchableOpacity style={card}>
        <Text style={title}>💊 Pharmacy Chamber OPD</Text>
        <Text style={subtitle}>ফার্মেসি চেম্বার</Text>
      </TouchableOpacity>
    </View>
  );
}

const card = {
  backgroundColor: "white",
  padding: 18,
  borderRadius: 15,
  marginBottom: 15,
};

const title = {
  fontSize: 18,
  fontWeight: "bold" as const,
};

const subtitle = {
  color: "gray",
  marginTop: 5,
};