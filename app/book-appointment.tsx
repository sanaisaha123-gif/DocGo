import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  Alert,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { doctors } from "./data/doctors";

export default function BookAppointmentScreen() {
  const { id, mode } = useLocalSearchParams();
 
  console.log("Received ID:", id);

  const doctor = doctors.find(
    (item) => item.id === Number(id)
  );

  console.log("Doctor Found:", doctor);
  const [selectedDate, setSelectedDate] = useState("Today");
  const [selectedTime, setSelectedTime] = useState("");

  if (!doctor) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text>Doctor not found</Text>
      </View>
    );
  }

  const dates = [
    "Today",
    "Tomorrow",
    "Fri",
    "Sat",
  ];

  const slots = [
    "09:00 AM",
    "09:30 AM",
    "10:00 AM",
    "10:30 AM",
    "11:00 AM",
    "11:30 AM",
    "12:00 PM",
    "01:00 PM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
  ];

  const confirmBooking = () => {
    if (!selectedTime) {
      Alert.alert(
        "Select Time",
        "Please choose an appointment slot."
      );
      return;
    }

    const token = Math.floor(Math.random() * 500) + 1;

    Alert.alert(
      "Appointment Confirmed 🎉",
      `Token Number: ${token}`,
      [
        {
          text: "OK",
          onPress: () =>
            router.push({
              pathname: "/token-tracking",
              params: {
                id: doctor.id.toString(),
                token: token.toString(),
                mode: mode as string,
                date: selectedDate,
                time: selectedTime,
              },
            }),
        },
      ]
    );
  };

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
          paddingBottom: 30,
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
          📅 Book Appointment
        </Text>
      </View>

      {/* Doctor */}

      <View
        style={{
          backgroundColor: "white",
          margin: 20,
          borderRadius: 20,
          padding: 20,
          elevation: 4,
        }}
      >
        <Text
          style={{
            fontSize: 24,
            fontWeight: "bold",
          }}
        >
          {doctor.image} {doctor.name}
        </Text>

        <Text>{doctor.specialty}</Text>

        <Text>{doctor.qualification}</Text>

        <Text>{doctor.hospital}</Text>

        <Text
          style={{
            marginTop: 8,
            color: "#E53935",
            fontWeight: "bold",
          }}
        >
          ₹{doctor.fee}
        </Text>
        <Text
          style={{
            marginTop: 8,
            color: "#1565C0",
            fontWeight: "bold",
          }}
        >
          💻 Consultation Mode: {mode}
        </Text>
      </View>

      {/* Date */}

      <Text
        style={{
          fontSize: 22,
          fontWeight: "bold",
          marginHorizontal: 20,
          marginBottom: 15,
        }}
      >
        Select Date
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{
          paddingHorizontal: 20,
        }}
      >
        {dates.map((date) => (
          <TouchableOpacity
            key={date}
            onPress={() => setSelectedDate(date)}
            style={{
              backgroundColor:
                selectedDate === date ? "#E53935" : "white",
              padding: 15,
              borderRadius: 15,
              marginRight: 12,
              elevation: 3,
            }}
          >
            <Text
              style={{
                color:
                  selectedDate === date ? "white" : "black",
                fontWeight: "bold",
              }}
            >
              {date}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Time */}

      <Text
        style={{
          fontSize: 22,
          fontWeight: "bold",
          margin: 20,
        }}
      >
        Available Slots
      </Text>

      <View
        style={{
          flexDirection: "row",
          flexWrap: "wrap",
          justifyContent: "space-evenly",
        }}
      >
        {slots.map((slot) => (
          <TouchableOpacity
            key={slot}
            onPress={() => setSelectedTime(slot)}
            style={{
              backgroundColor:
                selectedTime === slot ? "#E53935" : "white",

              width: "42%",
              padding: 15,
              borderRadius: 15,
              marginBottom: 15,
              alignItems: "center",
              elevation: 3,
            }}
          >
            <Text
              style={{
                color:
                  selectedTime === slot ? "white" : "black",
                fontWeight: "bold",
              }}
            >
              {slot}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View
  style={{
    backgroundColor: "white",
    marginHorizontal: 20,
    padding: 18,
    borderRadius: 18,
    elevation: 3,
    marginTop: 15,
  }}
>
  <Text
    style={{
      fontWeight: "bold",
      fontSize: 18,
      marginBottom: 10,
    }}
  >
    Appointment Summary
  </Text>

  <Text>👨‍⚕️ Doctor: {doctor.name}</Text>

  <Text>💻 Mode: {mode}</Text>

  <Text>📅 Date: {selectedDate}</Text>

  <Text>⏰ Time: {selectedTime || "Not Selected"}</Text>

  <Text>💰 Fee: ₹{doctor.fee}</Text>
</View>

      {/* Confirm */}

      <TouchableOpacity
        onPress={confirmBooking}
        style={{
          backgroundColor: "#E53935",
          margin: 20,
          padding: 18,
          borderRadius: 18,
          alignItems: "center",
        }}
      >
        <Text
          style={{
            color: "white",
            fontWeight: "bold",
            fontSize: 20,
          }}
        >
          Confirm Appointment
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}