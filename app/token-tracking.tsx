import { ScrollView, Text, View } from "react-native";
import { useAppointment } from "./context/AppointmentContext";

export default function TokenTrackingScreen() {
  const { appointment } = useAppointment();
  const { 
    token, 
    mode, 
    date, 
    time,

    doctorName,
    doctorSpecialty,

    appointmentFor,
    patientName,
    patientAge,
    patientGender,
    patientRelation,
   } = appointment;
  console.log("Appointment Context:", appointment);


  const yourToken = Number(token ?? 0);

  const currentToken = yourToken > 5 ? yourToken - 5 : 1;

  const patientsAhead = yourToken - currentToken;

  const waitingTime = patientsAhead * 5;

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
        <Text
          style={{
            color: "white",
            fontSize: 30,
            fontWeight: "bold",
          }}
        >
          🎟️ Live Token Tracking
        </Text>
      </View>

      {/* Appointment Details */}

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
            fontSize: 22,
            fontWeight: "bold",
            marginBottom: 15,
          }}
        >
          Appointment Details
        </Text>

        <Text style={{ fontSize: 18, marginBottom: 10 }}>
          👨‍⚕️ Doctor: {doctorName}
        </Text>

        <Text style={{ fontSize: 18, marginBottom: 10 }}>
          🩺 {doctorSpecialty}
        </Text>

        <Text style={{ fontSize: 18, marginBottom: 10 }}>
          🎟️ Your Token: {yourToken}
        </Text>

        <Text style={{ fontSize: 18, marginBottom: 10 }}>
          💻 Consultation: {mode}
        </Text>

        <Text style={{ fontSize: 18, marginBottom: 10 }}>
          📅 Date: {date}
        </Text>

        <Text
          style={{
            fontSize: 18,
            marginTop: 15,
           fontWeight: "bold",
          }}
        >
          👤 Patient Details
        </Text>

        <Text style={{ fontSize: 17, marginTop: 8 }}>
          Name: {patientName}
        </Text>

        <Text style={{ fontSize: 17, marginTop: 5 }}>
          Age: {patientAge}
        </Text>

        <Text style={{ fontSize: 17, marginTop: 5 }}>
          Gender: {patientGender}
        </Text>

        {appointmentFor === "Family" && (
          <Text style={{ fontSize: 17, marginTop: 5 }}>
            Relation: {patientRelation}
          </Text>
        )}

        <Text style={{ fontSize: 17, marginTop: 5 }}>
          Appointment For: {appointmentFor}
        </Text>
      </View>

      {/* Live Queue */}

      <View
        style={{
          backgroundColor: "white",
          marginHorizontal: 20,
          borderRadius: 20,
          padding: 20,
          elevation: 3,
        }}
      >
        <Text
          style={{
            fontSize: 22,
            fontWeight: "bold",
            marginBottom: 15,
          }}
        >
          🟢 Live Queue
        </Text>

        <Text style={{ fontSize: 18, marginBottom: 10 }}>
          Current Token: {currentToken}
        </Text>

        <Text style={{ fontSize: 18, marginBottom: 10 }}>
          Patients Ahead: {patientsAhead}
        </Text>

        <Text style={{ fontSize: 18, marginBottom: 10 }}>
          Estimated Wait: {waitingTime} Minutes
        </Text>

        <Text
          style={{
            color: "green",
            fontWeight: "bold",
            fontSize: 18,
            marginTop: 10,
          }}
        >
          Doctor Status: Available 🟢
        </Text>

        <Text
          style={{
            marginTop: 20,
            color: "gray",
          }}
        >
          Last Updated: Just Now
        </Text>
      </View>
    </ScrollView>
  );
}