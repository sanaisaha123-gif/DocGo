import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { doctors } from "./data/doctors";

export default function DoctorDetailsScreen() {
  const { id } = useLocalSearchParams();

  const doctor = doctors.find(
    (d) => d.id === Number(id)
  );

  const [selectedMode, setSelectedMode] = useState("");

  if (!doctor) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text>Doctor not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: "#F5F7FA",
      }}
    >
      {/* Header */}

      <View
        style={{
          backgroundColor: "#E53935",
          paddingTop: 60,
          paddingBottom: 35,
          alignItems: "center",
        }}
      >
        <Image
          source={doctor.image}
          style={{
            width: 120,
            height: 120,
            borderRadius: 60,
            marginBottom: 15,
          }}
        />

        <Text
          style={{
            color: "white",
            fontSize: 28,
            fontWeight: "bold",
          }}
        >
          {doctor.name}
        </Text>

        <Text
          style={{
            color: "white",
            fontSize: 17,
            marginTop: 5,
          }}
        >
          {doctor.specialty}
        </Text>

        <Text
          style={{
            color: "#A5D6A7",
            marginTop: 8,
            fontWeight: "bold",
            fontSize: 16,
          }}
        >
          🟢 Available Now
        </Text>
      </View>
            {/* Information Card */}

      <View
        style={{
          backgroundColor: "white",
          margin: 20,
          borderRadius: 20,
          padding: 20,
          elevation: 3,
        }}
      >
        <Text
          style={{
            fontSize: 17,
            fontWeight: "bold",
          }}
        >
          ⭐ {doctor.rating} (2,340 Reviews)
        </Text>

        <Text style={{ marginTop: 10 }}>
          🎓 {doctor.qualification}
        </Text>

        <Text style={{ marginTop: 10 }}>
          💼 {doctor.experience} Years Experience
        </Text>

        <Text style={{ marginTop: 10 }}>
          🏥 {doctor.hospital}
        </Text>

        <Text style={{ marginTop: 10 }}>
          📍 {doctor.distance}
        </Text>

        <Text style={{ marginTop: 10 }}>
          💰 Consultation Fee ₹{doctor.fee}
        </Text>

        <Text style={{ marginTop: 10 }}>
          🗣 Languages: {doctor.language.join(", ")}
        </Text>
      </View>
            {/* Consultation Modes */}

      <Text
        style={{
          marginLeft: 20,
          fontWeight: "bold",
          fontSize: 22,
          marginBottom: 15,
        }}
      >
        Consultation Modes
      </Text>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-evenly",
          marginBottom: 25,
        }}
      >
        <TouchableOpacity
          onPress={() => setSelectedMode("Video")}
          style={[
            modeCard,
            selectedMode === "Video" && {
              borderWidth: 2,
              borderColor: "#E53935",
              backgroundColor: "#FFECEC",
            },
          ]}
        >
          <Text style={modeIcon}>📹</Text>
          <Text>Video</Text>
          <Text style={{ color: "#E53935" }}>₹499</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setSelectedMode("Voice")}
          style={[
            modeCard,
            selectedMode === "Voice" && {
              borderWidth: 2,
              borderColor: "#E53935",
              backgroundColor: "#FFECEC",
            },
          ]}
        >
          <Text style={modeIcon}>📞</Text>
          <Text>Voice</Text>
          <Text style={{ color: "#E53935" }}>₹299</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setSelectedMode("Chat")}
          style={[
            modeCard,
            selectedMode === "Chat" && {
              borderWidth: 2,
              borderColor: "#E53935",
              backgroundColor: "#FFECEC",
            },
          ]}
        >
          <Text style={modeIcon}>💬</Text>
          <Text>Chat</Text>
          <Text style={{ color: "#E53935" }}>₹199</Text>
        </TouchableOpacity>
      </View>
            {/* About Doctor */}

      <View
        style={{
          backgroundColor: "white",
          marginHorizontal: 20,
          marginBottom: 20,
          padding: 20,
          borderRadius: 20,
          elevation: 3,
        }}
      >
        <Text
          style={{
            fontSize: 20,
            fontWeight: "bold",
            marginBottom: 10,
          }}
        >
          About Doctor
        </Text>

        <Text
          style={{
            color: "#555",
            lineHeight: 24,
            fontSize: 15,
          }}
        >
          {doctor.name} is a highly experienced {doctor.specialty} with{" "}
          {doctor.experience} years of experience. Dedicated to providing
          compassionate and personalized healthcare to every patient.
        </Text>
      </View>

      {/* Selected Consultation Mode */}

      {selectedMode !== "" && (
        <View
          style={{
            backgroundColor: "#E8F5E9",
            marginHorizontal: 20,
            padding: 15,
            borderRadius: 15,
            marginBottom: 20,
            borderWidth: 1,
            borderColor: "#4CAF50",
          }}
        >
          <Text
            style={{
              fontSize: 18,
              fontWeight: "bold",
              color: "#2E7D32",
            }}
          >
            ✅ Selected Consultation Mode
          </Text>

          <Text
            style={{
              marginTop: 8,
              fontSize: 17,
              fontWeight: "600",
            }}
          >
            {selectedMode}
          </Text>
        </View>
      )}
            {/* Book Button */}

      <TouchableOpacity
        disabled={!selectedMode}
        onPress={() => {
          router.push({
            pathname: "/book-appointment",
            params: {
              id: doctor.id.toString(),
              mode: selectedMode,
            },
          });
        }}
        style={{
          backgroundColor: selectedMode ? "#E53935" : "#BDBDBD",
          marginHorizontal: 20,
          padding: 18,
          borderRadius: 15,
          alignItems: "center",
          marginBottom: 40,
        }}
      >
        <Text
          style={{
            color: "white",
            fontWeight: "bold",
            fontSize: 20,
          }}
        >
          📅 Book Appointment
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const modeCard = {
  backgroundColor: "white",
  width: "28%" as const,
  alignItems: "center" as const,
  paddingVertical: 20,
  borderRadius: 18,
  elevation: 3,
};

const modeIcon = {
  fontSize: 30,
  marginBottom: 8,
};