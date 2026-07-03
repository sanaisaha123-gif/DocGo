import { Text, TouchableOpacity, View } from "react-native";

export default function DepartmentsScreen() {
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
        🏥 Departments
      </Text>

      <TouchableOpacity style={card}>
        <Text style={title}>🫀 Cardiology</Text>
        <Text style={subtitle}>হৃদরোগ বিভাগ</Text>
      </TouchableOpacity>

      <TouchableOpacity style={card}>
        <Text style={title}>🧠 Neurology</Text>
        <Text style={subtitle}>স্নায়ুরোগ বিভাগ</Text>
      </TouchableOpacity>

      <TouchableOpacity style={card}>
        <Text style={title}>🦴 Orthopedics</Text>
        <Text style={subtitle}>হাড়ের বিভাগ</Text>
      </TouchableOpacity>

      <TouchableOpacity style={card}>
        <Text style={title}>👶 Pediatrics</Text>
        <Text style={subtitle}>শিশু বিভাগ</Text>
      </TouchableOpacity>

      <TouchableOpacity style={card}>
        <Text style={title}>👂 ENT</Text>
        <Text style={subtitle}>কান-নাক-গলা বিভাগ</Text>
      </TouchableOpacity>

      <TouchableOpacity style={card}>
        <Text style={title}>🩺 General Medicine</Text>
        <Text style={subtitle}>সাধারণ চিকিৎসা</Text>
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