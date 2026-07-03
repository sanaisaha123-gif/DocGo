import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

export default function TreatmentTypeScreen() {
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
          marginBottom: 20,
        }}
      >
        Choose Treatment Type
      </Text>

      <TouchableOpacity
        style={card}
        onPress={() => router.push("/allopathy")}
      >
        <Text style={title}>🩺 Allopathy</Text>
        <Text style={subtitle}>অ্যালোপ্যাথি</Text>
      </TouchableOpacity>

      <TouchableOpacity style={card}>
        <Text style={title}>🌿 Homeopathy</Text>
        <Text style={subtitle}>হোমিওপ্যাথি</Text>
      </TouchableOpacity>

      <TouchableOpacity style={card}>
        <Text style={title}>🍃 Ayurvedic</Text>
        <Text style={subtitle}>আয়ুর্বেদ</Text>
      </TouchableOpacity>

      <TouchableOpacity style={card}>
        <Text style={title}>🦷 Dental</Text>
        <Text style={subtitle}>দন্ত চিকিৎসা</Text>
      </TouchableOpacity>

      <TouchableOpacity style={card}>
        <Text style={title}>👓 Optometry</Text>
        <Text style={subtitle}>চক্ষু চিকিৎসা</Text>
      </TouchableOpacity>

      <TouchableOpacity style={card}>
        <Text style={title}>💪 Physiotherapy</Text>
        <Text style={subtitle}>ফিজিওথেরাপি</Text>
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