import { router } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

export default function GovtOpdScreen() {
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
        🏛️ Government Hospital OPD
      </Text>

      <Text
        style={{
          textAlign: "center",
          color: "gray",
          marginBottom: 25,
        }}
      >
        Select a Government Hospital
      </Text>

      <TouchableOpacity style={card}
      onPress={() => router.push("/treatment-type")}
      >
        <Text style={title}>🏥 Durgapur SD Hospital</Text>
        <Text style={subtitle}>দুর্গাপুর মহকুমা হাসপাতাল</Text>
      </TouchableOpacity>

      <TouchableOpacity style={card}>
        <Text style={title}>🏥 Burdwan Medical College</Text>
        <Text style={subtitle}>বর্ধমান মেডিকেল কলেজ</Text>
      </TouchableOpacity>

      <TouchableOpacity style={card}>
        <Text style={title}>🏥 Bankura Medical College</Text>
        <Text style={subtitle}>বাঁকুড়া মেডিকেল কলেজ</Text>
      </TouchableOpacity>

      <TouchableOpacity style={card}>
        <Text style={title}>🏥 RG Kar Medical College</Text>
        <Text style={subtitle}>আর.জি. কর মেডিকেল কলেজ</Text>
      </TouchableOpacity>

      <TouchableOpacity style={card}>
        <Text style={title}>🏥 SSKM Hospital</Text>
        <Text style={subtitle}>এস.এস.কে.এম হাসপাতাল</Text>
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