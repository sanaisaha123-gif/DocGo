import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  Alert,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function AddFamilyMember() {
  const { id, mode } = useLocalSearchParams();

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [relation, setRelation] = useState("");

  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: "#F5F7FA",
      }}
    >
      <View
        style={{
          backgroundColor: "#E53935",
          paddingTop: 60,
          paddingBottom: 25,
          paddingHorizontal: 20,
          borderBottomLeftRadius: 30,
          borderBottomRightRadius: 30,
        }}
      >
        <Text
          style={{
            color: "white",
            fontSize: 28,
            fontWeight: "bold",
          }}
        >
          Add Family Member
        </Text>
      </View>

      <View
        style={{
          backgroundColor: "white",
          margin: 20,
          borderRadius: 20,
          padding: 20,
          elevation: 4,
        }}
      >
        <Text>Name</Text>

        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Enter Name"
          style={{
            borderWidth: 1,
            borderColor: "#ddd",
            borderRadius: 12,
            padding: 12,
            marginTop: 8,
            marginBottom: 15,
          }}
        />

        <Text>Age</Text>

        <TextInput
          value={age}
          onChangeText={setAge}
          keyboardType="numeric"
          placeholder="Age"
          style={{
            borderWidth: 1,
            borderColor: "#ddd",
            borderRadius: 12,
            padding: 12,
            marginTop: 8,
            marginBottom: 15,
          }}
        />

        <Text>Gender</Text>

        <TextInput
          value={gender}
          onChangeText={setGender}
          placeholder="Male / Female"
          style={{
            borderWidth: 1,
            borderColor: "#ddd",
            borderRadius: 12,
            padding: 12,
            marginTop: 8,
            marginBottom: 15,
          }}
        />

        <Text>Relation</Text>

        <TextInput
          value={relation}
          onChangeText={setRelation}
          placeholder="Father / Mother / Wife"
          style={{
            borderWidth: 1,
            borderColor: "#ddd",
            borderRadius: 12,
            padding: 12,
            marginTop: 8,
            marginBottom: 25,
          }}
        />

        <TouchableOpacity
          onPress={() => {
  if (!name || !age || !gender || !relation) {
    Alert.alert(
      "Incomplete Details",
      "Please fill all patient details before saving."
    );
    return;
  }

  router.replace({
    pathname: "/book-appointment",
    params: {
      id,
      mode,

      patientName: name,
      patientAge: age,
      patientGender: gender,
      patientRelation: relation,
      appointmentFor: "Family",
    },
  });
}}
          style={{
            backgroundColor: "#E53935",
            padding: 16,
            borderRadius: 14,
            alignItems: "center",
          }}
        >
          <Text
            style={{
              color: "white",
              fontWeight: "bold",
              fontSize: 18,
            }}
          >
            Save Patient
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}