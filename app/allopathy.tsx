import { router } from "expo-router";
import { useState } from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function AllopathyScreen() {
  const [search, setSearch] = useState("");

  const specializations = [
    { name: "Cardiologist", bengali: "হৃদরোগ বিশেষজ্ঞ", icon: "❤️" },
    { name: "Neurologist", bengali: "স্নায়ুরোগ বিশেষজ্ঞ", icon: "🧠" },
    { name: "Dermatologist", bengali: "চর্মরোগ বিশেষজ্ঞ", icon: "🧴" },
    { name: "Pediatrician", bengali: "শিশু বিশেষজ্ঞ", icon: "👶" },
    { name: "ENT Specialist", bengali: "কান-নাক-গলা বিশেষজ্ঞ", icon: "👂" },
    { name: "Orthopedic", bengali: "হাড় ও জয়েন্ট বিশেষজ্ঞ", icon: "🦴" },
    { name: "Gynecologist", bengali: "স্ত্রীরোগ বিশেষজ্ঞ", icon: "👩" },
    { name: "Psychiatrist", bengali: "মনোরোগ বিশেষজ্ঞ", icon: "😊" },
    { name: "Urologist", bengali: "মূত্ররোগ বিশেষজ্ঞ", icon: "🚹" },
    { name: "Ophthalmologist", bengali: "চক্ষু বিশেষজ্ঞ", icon: "👁" },
  ];

  const filteredDoctors = specializations.filter(
    (doctor) =>
      doctor.name.toLowerCase().includes(search.toLowerCase()) ||
      doctor.bengali.includes(search)
  );

  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: "#f8f9fa",
        padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 30,
          fontWeight: "bold",
        }}
      >
        💊 Allopathy
      </Text>

      <Text
        style={{
          color: "gray",
          marginTop: 5,
          marginBottom: 20,
        }}
      >
        Search by Doctor, Disease or Specialization
      </Text>

      {/* Search */}

      <View
        style={{
          flexDirection: "row",
          marginBottom: 20,
        }}
      >
        <TextInput
          placeholder="Heart doctor / ENT / শিশু ডাক্তার..."
          value={search}
          onChangeText={setSearch}
          style={{
            flex: 1,
            backgroundColor: "white",
            borderRadius: 12,
            padding: 15,
            borderWidth: 1,
            borderColor: "#ddd",
          }}
        />

        <TouchableOpacity
          style={{
            width: 55,
            marginLeft: 10,
            backgroundColor: "#e53935",
            justifyContent: "center",
            alignItems: "center",
            borderRadius: 12,
          }}
        >
          <Text
            style={{
              color: "white",
              fontSize: 22,
            }}
          >
            🎤
          </Text>
        </TouchableOpacity>
      </View>

      {filteredDoctors.length > 0 ? (
        filteredDoctors.map((doctor, index) => (
          <TouchableOpacity
            key={index}
            onPress={() =>
              router.push({
                pathname: "/doctor-list",
                params: {
                  specialty: doctor.name,
                },
              })
            }
            style={{
              backgroundColor: "white",
              borderRadius: 15,
              padding: 18,
              marginBottom: 15,
              flexDirection: "row",
              alignItems: "center",
              elevation: 3,
            }}
          >
            <Text
              style={{
                fontSize: 32,
                marginRight: 15,
              }}
            >
              {doctor.icon}
            </Text>

            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: "bold",
                }}
              >
                {doctor.name}
              </Text>

              <Text
                style={{
                  color: "gray",
                  marginTop: 4,
                }}
              >
                {doctor.bengali}
              </Text>
            </View>

            <Text
              style={{
                color: "#e53935",
                fontSize: 22,
              }}
            >
              →
            </Text>
          </TouchableOpacity>
        ))
      ) : (
        <Text
          style={{
            color: "red",
            textAlign: "center",
            marginTop: 40,
            fontSize: 16,
          }}
        >
          No specialization found.
        </Text>
      )}
    </ScrollView>
  );
}