import { router } from "expo-router";
import {
  Alert,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function UploadPrescriptionScreen() {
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
          marginBottom: 20,
        }}
      >
        📄 Upload Prescription
      </Text>

      <View
        style={{
          backgroundColor: "#fff",
          padding: 18,
          borderRadius: 15,
          marginBottom: 25,
        }}
      >
        <Text
          style={{
            fontSize: 18,
            fontWeight: "bold",
            marginBottom: 10,
          }}
        >
          Doctor's Prescription
        </Text>

        <Text
          style={{
            color: "gray",
            lineHeight: 22,
          }}
        >
          Upload a clear image of your doctor's prescription. Our pharmacy
          partner will verify it and prepare your medicines.
        </Text>
      </View>

      <TouchableOpacity
        style={{
          backgroundColor: "#1976d2",
          padding: 16,
          borderRadius: 12,
          alignItems: "center",
          marginBottom: 15,
        }}
        onPress={() =>
          Alert.alert(
            "Camera",
            "Camera feature will be connected later."
          )
        }
      >
        <Text
          style={{
            color: "#fff",
            fontSize: 18,
            fontWeight: "bold",
          }}
        >
          📷 Take Photo
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={{
          backgroundColor: "#43a047",
          padding: 16,
          borderRadius: 12,
          alignItems: "center",
          marginBottom: 30,
        }}
        onPress={() =>
          Alert.alert(
            "Gallery",
            "Gallery picker will be connected later."
          )
        }
      >
        <Text
          style={{
            color: "#fff",
            fontSize: 18,
            fontWeight: "bold",
          }}
        >
          🖼 Choose From Gallery
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={{
          backgroundColor: "#e53935",
          padding: 16,
          borderRadius: 12,
          alignItems: "center",
        }}
        onPress={() => router.push("/select-pharmacy")}
      >
        <Text
          style={{
            color: "#fff",
            fontSize: 18,
            fontWeight: "bold",
          }}
        >
          Continue
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}