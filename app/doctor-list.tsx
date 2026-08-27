import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { doctors } from "./data/doctors";

export default function DoctorListScreen() {
  const { specialty } = useLocalSearchParams();
  console.log("Received specialty:", specialty);

  const [search, setSearch] = useState("");

  
  const filteredDoctors = doctors.filter((doctor) => {
    const matchSpecialty = doctor.specialty === specialty;

    const matchSearch =
      doctor.name.toLowerCase().includes(search.toLowerCase()) ||
      doctor.specialty.toLowerCase().includes(search.toLowerCase());

    return matchSpecialty && matchSearch;
  });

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
          fontSize: 30,
          fontWeight: "bold",
        }}
      >
        {specialty}
      </Text>

      <Text
        style={{
          color: "gray",
          marginBottom: 20,
        }}
      >
        Available Doctors
      </Text>

      <View
        style={{
          flexDirection: "row",
          marginBottom: 20,
        }}
      >
        <TextInput
          placeholder="Search Doctor..."
          value={search}
          onChangeText={setSearch}
          style={{
            flex: 1,
            backgroundColor: "white",
            borderRadius: 12,
            padding: 15,
          }}
        />

        <TouchableOpacity
          style={{
            width: 55,
            marginLeft: 10,
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "#e53935",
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
  filteredDoctors.map((doctor) => (
    <View
      key={doctor.id}
      style={{
        backgroundColor: "white",
        borderRadius: 15,
        padding: 18,
        marginBottom: 18,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginBottom: 12,
        }}
      >
        <Image
          source={doctor.image}
          style={{
            width: 70,
            height: 70,
            borderRadius: 35,
            marginRight: 15,
          }}
        />

        <View style={{ flex: 1 }}>
          <Text
            style={{
              fontSize: 20,
              fontWeight: "bold",
            }}
          >
            {doctor.name}
          </Text>

          <Text
            style={{
              color: "#666",
              marginTop: 3,
            }}
          >
            {doctor.specialty}
          </Text>
        </View>
      </View>
      <Text>{doctor.qualification}</Text>

      <Text>🏥 {doctor.hospital}</Text>

      <Text>⭐ {doctor.rating}</Text>

      <Text>💼 {doctor.experience} Years</Text>

      <Text>💰 ₹{doctor.fee}</Text>

      <Text>📍 {doctor.distance}</Text>

      <TouchableOpacity
        onPress={() =>
          router.push({
            pathname: "/doctor-details",
            params: {
              id: doctor.id.toString(),
            },
          })
        }
        style={{
          backgroundColor: "#E53935",
          padding: 12,
          borderRadius: 10,
          marginTop: 15,
        }}
      >
        <Text
          style={{
            color: "white",
            textAlign: "center",
            fontWeight: "bold",
          }}
        >
          View Profile
        </Text>
      </TouchableOpacity>
    </View>
  ))
) : (
  <Text
    style={{
      textAlign: "center",
      color: "gray",
      marginTop: 40,
      fontSize: 16,
    }}
  >
    No doctors found.
  </Text>
)}
    </ScrollView>
  );
}