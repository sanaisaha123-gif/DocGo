import { router } from "expo-router";
import { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function AISymptomChecker() {
  const [symptom, setSymptom] = useState("");
  const [loading, setLoading] = useState(false);

  const analyzeSymptoms = () => {
  if (!symptom.trim()) {
    Alert.alert("Please enter your symptoms.");
    return;
  }

  setLoading(true);

  setTimeout(() => {
    setLoading(false);

    const text = symptom.toLowerCase();

    let specialty = "General Physician";

// Highest priority → Pediatrician
if (
  text.includes("baby") ||
  text.includes("child") ||
  text.includes("children") ||
  text.includes("kid") ||
  text.includes("infant") ||
  text.includes("newborn")
) {
  specialty = "Pediatrician";
}

// Heart
else if (
  text.includes("heart") ||
  text.includes("chest") ||
  text.includes("bp") ||
  text.includes("blood pressure")
) {
  specialty = "Cardiologist";
}

// Skin
else if (
  text.includes("skin") ||
  text.includes("itch") ||
  text.includes("rash") ||
  text.includes("acne")
) {
  specialty = "Dermatologist";
}

// ENT
else if (
  text.includes("ear") ||
  text.includes("nose") ||
  text.includes("hearing") ||
  text.includes("throat")
) {
  specialty = "ENT Specialist";
}

// Dental
else if (
  text.includes("tooth") ||
  text.includes("teeth") ||
  text.includes("gum")
) {
  specialty = "Dentist";
}

// Eye
else if (
  text.includes("eye") ||
  text.includes("vision")
) {
  specialty = "Optometrist";
}

// Bone
else if (
  text.includes("bone") ||
  text.includes("joint") ||
  text.includes("back pain") ||
  text.includes("knee")
) {
  specialty = "Orthopedic";
}

// General
else if (
  text.includes("fever") ||
  text.includes("cold") ||
  text.includes("cough") ||
  text.includes("headache") ||
  text.includes("vomit")
) {
  specialty = "General Physician";
}
    console.log("AI selected:", specialty);
    router.push({
      pathname: "/doctor-list",
      params: {
        specialty,
      },
    });
  }, 2000);
};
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
          paddingTop: 70,
          paddingBottom: 35,
          paddingHorizontal: 20,
          borderBottomLeftRadius: 30,
          borderBottomRightRadius: 30,
        }}
      >
        <Text
          style={{
            color: "white",
            fontSize: 30,
            fontWeight: "bold",
          }}
        >
          🧠 AI Symptom Checker
        </Text>

        <Text
          style={{
            color: "white",
            marginTop: 8,
            fontSize: 15,
          }}
        >
          Describe your health problem naturally.
        </Text>
      </View>

      <View
        style={{
          margin: 20,
          backgroundColor: "white",
          borderRadius: 20,
          padding: 20,
          elevation: 3,
        }}
      >
        <Text
          style={{
            fontSize: 20,
            fontWeight: "bold",
            marginBottom: 15,
          }}
        >
          Describe Symptoms
        </Text>

        <TextInput
          value={symptom}
          onChangeText={setSymptom}
          multiline
          numberOfLines={6}
          placeholder="Example:
I have chest pain while walking...
My child has fever since yesterday...
I have cough and sore throat..."
          style={{
            backgroundColor: "#F3F4F6",
            borderRadius: 15,
            padding: 18,
            textAlignVertical: "top",
            minHeight: 150,
          }}
        />

        {loading ? (
  <View
    style={{
      alignItems: "center",
      marginTop: 25,
    }}
  >
    <ActivityIndicator size="large" color="#E53935" />
    <Text
      style={{
        marginTop: 10,
        color: "#666",
      }}
    >
      AI is analyzing your symptoms...
    </Text>
  </View>
) : (
  <TouchableOpacity
    onPress={analyzeSymptoms}
    style={{
      backgroundColor: "#E53935",
      padding: 16,
      borderRadius: 15,
      marginTop: 25,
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
      🔍 Analyze Symptoms
    </Text>
  </TouchableOpacity>
  )}
  </View>
    </ScrollView>
  );
}
