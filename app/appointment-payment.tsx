import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useAppointment } from "./context/AppointmentContext";

export default function AppointmentPaymentScreen() {
  const { appointment } = useAppointment();
  console.log("Payment Screen:", appointment);

  const {
    doctorId,
    doctorName,
    doctorSpecialty,

    token,
    mode,
    date,
    time,

    appointmentFor,
    patientName,
    patientAge,
    patientGender,
    patientRelation,
  } = appointment;

  const [selectedMethod, setSelectedMethod] = useState("");

  const methods = [
    "UPI",
    "Debit Card",
    "Credit Card",
    "Net Banking",
    "Cash at Hospital",
  ];

  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: "#F5F7FA",
        padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 30,
          fontWeight: "bold",
          marginBottom: 25,
        }}
      >
        💳 Appointment Payment
      </Text>

      <View
        style={{
          backgroundColor: "white",
          borderRadius: 15,
          padding: 18,
          marginBottom: 25,
          elevation: 3,
        }}
      >

        <Text style={{ fontSize: 18, marginBottom: 10 }}>
          👨‍⚕️ Doctor: {doctorName}
        </Text>

        <Text style={{ fontSize: 18, marginBottom: 10 }}>
          🩺 {doctorSpecialty}
        </Text>

        <Text style={{ fontSize: 18, marginBottom: 10 }}>
          💻 Mode: {mode}
        </Text>

        <Text style={{ fontSize: 18, marginBottom: 10 }}>
          📅 Date: {date}
        </Text>

        <Text style={{ fontSize: 18, marginBottom: 10 }}>
          ⏰ Time: {time}
        </Text>

        <Text
  style={{
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 10,
  }}
>
  👤 Patient Details
</Text>

<Text style={{ fontSize: 18 }}>
  Name: {patientName}
</Text>

<Text style={{ fontSize: 18, marginTop: 5 }}>
  Age: {patientAge}
</Text>

<Text style={{ fontSize: 18, marginTop: 5 }}>
  Gender: {patientGender}
</Text>

{appointmentFor === "Family" && (
  <Text style={{ fontSize: 18, marginTop: 5 }}>
    Relation: {patientRelation}
  </Text>
)}
      </View>

      <Text
        style={{
          fontSize: 22,
          fontWeight: "bold",
          marginBottom: 20,
        }}
      >
        Select Payment Method
      </Text>

      {methods.map((item) => (
        <TouchableOpacity
          key={item}
          onPress={() => setSelectedMethod(item)}
          style={{
            backgroundColor:
              selectedMethod === item ? "#E53935" : "white",
            padding: 18,
            borderRadius: 15,
            marginBottom: 15,
            elevation: 3,
          }}
        >
          <Text
            style={{
              color:
                selectedMethod === item ? "white" : "black",
              fontSize: 18,
              fontWeight: "bold",
            }}
          >
            {item}
          </Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity
        disabled={!selectedMethod}
        onPress={() => {
          Alert.alert(
            "Payment Successful 🎉",
            "Appointment booked successfully.",
            [
              {
                text: "OK",
                onPress: () => {
                  router.replace("/token-tracking");
                },
              }
            ]
          );
        }}
        style={{
          backgroundColor:
            selectedMethod ? "#E53935" : "#BDBDBD",
          padding: 18,
          borderRadius: 15,
          alignItems: "center",
          marginTop: 25,
        }}
      >
        <Text
          style={{
            color: "white",
            fontWeight: "bold",
            fontSize: 20,
          }}
        >
          Pay & Confirm
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}