import { router } from "expo-router";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {
  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: "#f5f5f5",
      }}
    >
      {/* Header */}
      <View
        style={{
          backgroundColor: "#e53935",
          padding: 25,
          borderBottomLeftRadius: 25,
          borderBottomRightRadius: 25,
        }}
      >
        <Text
          style={{
            color: "white",
            fontSize: 30,
            fontWeight: "bold",
          }}
        >
          DocGo
        </Text>

        <Text
          style={{
            color: "white",
            marginTop: 5,
            fontSize: 16,
          }}
        >
          Doctor on the Go
        </Text>

        <TextInput
          placeholder="Search doctors, hospitals, medicines..."
          style={{
            backgroundColor: "white",
            marginTop: 20,
            padding: 12,
            borderRadius: 12,
          }}
        />
      </View>

      {/* Emergency Button */}
      <TouchableOpacity
        style={{
          backgroundColor: "#ff3b30",
          margin: 15,
          padding: 18,
          borderRadius: 15,
          alignItems: "center",
        }}
      >
        <Text
          style={{
            color: "white",
            fontSize: 18,
            fontWeight: "bold",
          }}
        >
          🚨 Emergency Help
        </Text>
      </TouchableOpacity>

      {/* Services Title */}
      <Text
        style={{
          fontSize: 22,
          fontWeight: "bold",
          marginLeft: 15,
          marginBottom: 15,
        }}
      >
        Services
      </Text>

      {/* Service Cards */}
      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "space-evenly",
        }}
      >
        <TouchableOpacity
          style={cardStyle}
          onPress={() => router.push("/doctors")}
        >
          <Text style={iconStyle}>👨‍⚕️</Text>
          <Text style={textStyle}>Doctors</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={cardStyle}
          onPress={() => router.push("/opd")}
        >
          <Text style={iconStyle}>🎟️</Text>
          <Text style={textStyle}>OPD Services</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={cardStyle}
          onPress={() => router.push("/pharmacy")}
        >
          <Text style={iconStyle}>💊</Text>
          <Text style={textStyle}>Pharmacy</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={cardStyle}
          onPress={() => router.push("/lab-tests")}
        >
          <Text style={iconStyle}>🧪</Text>
          <Text style={textStyle}>Lab Tests</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={cardStyle}
          onPress={() => router.push("/online-consult")}
        >
          <Text style={iconStyle}>💻</Text>
          <Text style={textStyle}>Online Consult</Text>
        </TouchableOpacity>

        <TouchableOpacity style={cardStyle}>
          <Text style={iconStyle}>📄</Text>
          <Text style={textStyle}>Prescription</Text>
        </TouchableOpacity>

        <TouchableOpacity style={cardStyle}>
          <Text style={iconStyle}>🚑</Text>
          <Text style={textStyle}>Ambulance</Text>
        </TouchableOpacity>

        <TouchableOpacity style={cardStyle}>
          <Text style={iconStyle}>⚰️</Text>
          <Text style={textStyle}>Death Vehicle</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={cardStyle}
          onPress={() => router.push("/hospital-list")}
        >
          <Text style={iconStyle}>🏥</Text>
          <Text style={textStyle}>Hospitals</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={cardStyle}
        >
          <Text style={iconStyle}>👤</Text>
          <Text style={textStyle}>Profile</Text>
        </TouchableOpacity>
      </View>

      {/* Health Tip */}
      <View
        style={{
          backgroundColor: "white",
          margin: 15,
          padding: 20,
          borderRadius: 15,
        }}
      >
        <Text
          style={{
            fontSize: 18,
            fontWeight: "bold",
            marginBottom: 10,
          }}
        >
          💡 Health Tip
        </Text>

        <Text>
          Drink enough water daily and maintain a balanced diet for a healthy life.
        </Text>
      </View>
    </ScrollView>
  );
}

const cardStyle = {
  backgroundColor: "white",
  width: "45%" as const,
  paddingVertical: 22,
  marginBottom: 15,
  borderRadius: 16,
  alignItems: "center" as const,

  shadowColor: "#000",
  shadowOpacity: 0.08,
  shadowRadius: 4,
  elevation: 3,
};

const iconStyle = {
  fontSize: 34,
  marginBottom: 8,
};

const textStyle = {
  fontSize: 14,
  fontWeight: "600" as const,
  textAlign: "center" as const,
};