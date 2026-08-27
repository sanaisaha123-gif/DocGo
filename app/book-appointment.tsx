import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useAppointment } from "./context/AppointmentContext";
import { useUser } from "./context/UserContext";
import { doctors } from "./data/doctors";

export default function BookAppointmentScreen() {
  const { 
    id, 
    mode,
    patientName,
    patientAge,
    patientGender,
    patientRelation,
    appointmentFor: patientType,
  } = useLocalSearchParams();
  const { setAppointment } = useAppointment();
  const { user } = useUser();

console.log("Book Appointment Params:", {
  patientName,
  patientAge,
  patientGender,
  patientRelation,
  patientType,
});
 
  console.log("Received ID:", id);

  const doctor = doctors.find(
    (item) => item.id === Number(id)
  );

  console.log("Doctor Found:", doctor);
  const [selectedDate, setSelectedDate] = useState("Today");
  const [selectedTime, setSelectedTime] = useState("");
  const [appointmentFor, setAppointmentFor] = useState(
    patientType === "Family" ? "Family" : "Myself"
  );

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

  const generateDates = () => {
  const days = [];

  for (let i = 0; i < 7; i++) {
    const date = new Date();
    date.setDate(date.getDate() + i);

    let label = "";

    if (i === 0) {
      label = "Today";
    } else if (i === 1) {
      label = "Tomorrow";
    } else {
      label = date.toLocaleDateString("en-US", {
        weekday: "long",
      });
    }

    days.push({
      label,
      value: date.toISOString().split("T")[0],
    });
  }

  return days;
};

const availableDates = generateDates();

  const morningSlots = [
    "09:00 AM",
    "09:30 AM",
    "10:00 AM",
    "10:30 AM",
    "11:00 AM",
    "11:30 AM",
  ];

  const afternoonSlots = [
    "12:00 PM",
    "12:30 PM",
    "01:00 PM",
    "01:30 PM",
    "02:00 PM",
  ];

  const eveningSlots = [
    "03:00 PM",
    "03:30 PM",
    "04:00 PM",
    "04:30 PM",
    "05:00 PM",
  ];

const confirmBooking = () => {
  if (!selectedTime) {
    Alert.alert(
      "Select Time",
      "Please choose an appointment slot."
    );
    return;
  }

  if (appointmentFor === "Family" && !patientName) {
    Alert.alert(
      "Family Member Required",
      "Please add a family member before confirming the appointment."
    );
    return;
  }

  const token = Math.floor(Math.random() * 500 + 1).toString();
  console.log("Saving appointment...");

  // Save appointment in Context
  setAppointment({
    doctorId: doctor.id.toString(),
    doctorName: doctor.name,
    doctorSpecialty: doctor.specialty,

    token,

    mode: mode as string,

    date: selectedDate,
    time: selectedTime,

    appointmentFor,

    patientName:
      appointmentFor === "Myself"
        ? user.name
        : String(patientName),

    patientAge:
      appointmentFor === "Myself"
        ? user.age
        : String(patientAge),

    patientGender:
      appointmentFor === "Myself"
        ? user.gender
        : String(patientGender),

    patientRelation:
      appointmentFor === "Myself"
        ? "Self"
        : String(patientRelation),
  });

  console.log("Appointment Saved");

  Alert.alert(
    "Appointment Confirmed 🎉",
    `Token Number: ${token}`,
    [
      {
        text: "OK",
        onPress: () => {
          router.push("/appointment-payment");
        },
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
        <Image
          source={doctor.image}
          style={{
            width: 90,
            height: 90,
            borderRadius: 45,
            alignSelf: "center",
            marginBottom: 15,
          }}
        />

        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            }}
        >

        <Text
          style={{
            fontSize: 24,
            fontWeight: "bold",
          }}
        >
          {doctor.name}
        </Text>

        <Text
          style={{
            color: "#2196F3",
            marginLeft: 6,
            fontSize: 18,
          }}
        >
          ✔️
          </Text>
        </View>

        <Text
          style={{
            textAlign: "center",
            color: "#666",
            marginTop: 5,
          }}
        >
          {doctor.specialty}
        </Text>

        <Text
          style={{
            textAlign: "center",
            color: "#666",
            marginTop: 4,
          }}
        >
        {doctor.qualification}
      </Text>

        <Text
          style={{
            textAlign: "center",
            marginTop: 6,
          }}
        >
        🏥{doctor.hospital}
      </Text>

  <View
    style={{
      flexDirection: "row",
      justifyContent: "space-evenly",
      marginTop: 18,
    }}
  >
    <View style={{ alignItems: "center" }}>
      <Text style={{ fontWeight: "bold" }}>
        ⭐ {doctor.rating}
      </Text>
      <Text style={{ color: "gray" }}>
        Rating
      </Text>
    </View>

    <View style={{ alignItems: "center" }}>
      <Text style={{ fontWeight: "bold" }}>
        {doctor.experience} yrs
      </Text>
      <Text style={{ color: "gray" }}>
        Experience
      </Text>
    </View>

      <View style={{ alignItems: "center" }}>
        <Text
          style={{
            color: "#E53935",
            fontWeight: "bold",
          }}
        >
          ₹{doctor.fee}
        </Text>
        <Text style={{ color: "gray" }}>
          Fee
         </Text>
        </View>
      </View>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
          marginTop: 18,
        }}
      >

      <View
        style={{
          backgroundColor: "#E3F2FD",
          paddingHorizontal: 12,
          paddingVertical: 6,
          borderRadius: 20,
          marginRight: 8,
        }}
      >
        <Text
          style={{
            color: "#1565C0",
            fontWeight: "bold",
          }}
        >
          💻 {mode}
        </Text>
      </View>

      <View
        style={{
          backgroundColor: "#E8F5E9",
          paddingHorizontal: 12,
          paddingVertical: 6,
          borderRadius: 20,
        }}
      >
        <Text
          style={{
            color: "#2E7D32",
            fontWeight: "bold",
          }}
        >
          🟢 Available
        </Text>
      </View>
    </View>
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
        {availableDates.map((item) => (
  <TouchableOpacity
    key={item.value}
    onPress={() => setSelectedDate(item.value)}
    style={{
      backgroundColor:
        selectedDate === item.value ? "#E53935" : "white",
      padding: 15,
      borderRadius: 15,
      marginRight: 12,
      elevation: 3,
    }}
  >
    <Text
      style={{
        color:
          selectedDate === item.value ? "white" : "black",
        fontWeight: "bold",
      }}
    >
      {item.label}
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

      {/* Morning */}

<Text
  style={{
    fontSize: 18,
    fontWeight: "bold",
    marginHorizontal: 20,
    marginBottom: 10,
  }}
>
🌅 Morning
</Text>

<View
  style={{
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-evenly",
    marginBottom: 20,
  }}
>
  {morningSlots.map((slot) => (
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

{/* Afternoon */}

<Text
  style={{
    fontSize: 18,
    fontWeight: "bold",
    marginHorizontal: 20,
    marginBottom: 10,
  }}
>
☀ Afternoon
</Text>

<View
  style={{
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-evenly",
    marginBottom: 20,
  }}
>
  {afternoonSlots.map((slot) => (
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

{/* Evening */}

<Text
  style={{
    fontSize: 18,
    fontWeight: "bold",
    marginHorizontal: 20,
    marginBottom: 10,
  }}
>
🌙 Evening
</Text>

<View
  style={{
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-evenly",
  }}
>
  {eveningSlots.map((slot) => (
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

{/* Appointment For */}

<Text
  style={{
    fontSize: 22,
    fontWeight: "bold",
    marginHorizontal: 20,
    marginTop: 15,
    marginBottom: 15,
  }}
>
  Appointment For
</Text>

<View
  style={{
    marginHorizontal: 20,
    marginBottom: 20,
    gap: 12,
  }}
>
  {/* Myself */}
  <TouchableOpacity
    onPress={() => setAppointmentFor("Myself")}
    style={{
      backgroundColor:
        appointmentFor === "Myself" ? "#E53935" : "white",
      padding: 18,
      borderRadius: 15,
      borderWidth: 1,
      borderColor:
        appointmentFor === "Myself" ? "#E53935" : "#ddd",
    }}
  >
    <Text
      style={{
        fontSize: 18,
        fontWeight: "bold",
        color:
          appointmentFor === "Myself"
            ? "white"
            : "black",
      }}
    >
      👤 Myself
    </Text>

    <Text
      style={{
        color:
          appointmentFor === "Myself"
            ? "white"
            : "gray",
        marginTop: 4,
      }}
    >
      Book appointment for yourself
    </Text>
  </TouchableOpacity>

  {/* Family Member */}
  <TouchableOpacity
    onPress={() => setAppointmentFor("Family")}
    style={{
      backgroundColor:
        appointmentFor === "Family" ? "#E53935" : "white",
      padding: 18,
      borderRadius: 15,
      borderWidth: 1,
      borderColor:
        appointmentFor === "Family" ? "#E53935" : "#ddd",
    }}
  >
    <Text
      style={{
        fontSize: 18,
        fontWeight: "bold",
        color:
          appointmentFor === "Family"
            ? "white"
            : "black",
      }}
    >
      ➕ Family Member
    </Text>

    <Text
      style={{
        color:
          appointmentFor === "Family"
            ? "white"
            : "gray",
        marginTop: 4,
      }}
    >
      Book for another patient
    </Text>
  </TouchableOpacity>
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

  <Text>
    👤 Patient:{" "}
    {appointmentFor === "Myself"
      ? "Sanai Saha"
      : patientName || "No Family Member Added"}
  </Text>

  <Text>💻 Mode: {mode}</Text>

  <Text>📅 Date: {selectedDate}</Text>

  <Text>⏰ Time: {selectedTime || "Not Selected"}</Text>

  <Text>💰 Fee: ₹{doctor.fee}</Text>
</View>

<View
  style={{
    backgroundColor: "white",
    marginHorizontal: 20,
    marginTop: 15,
    padding: 18,
    borderRadius: 18,
    elevation: 3,
  }}
>
  <Text
  style={{
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
  }}
>
  👤 Patient Details
</Text>

{appointmentFor === "Myself" ? (
  <>
    <Text
      style={{
        fontSize: 16,
        fontWeight: "600",
      }}
    >
      Sanai Saha
    </Text>

    <Text style={{ color: "gray", marginTop: 5 }}>
      Age: 20 Years
    </Text>

    <Text style={{ color: "gray", marginTop: 5 }}>
      Gender: Male
    </Text>
  </>
) : patientName ? (
  <>
    <Text
      style={{
        fontSize: 16,
        fontWeight: "600",
      }}
    >
      {patientName}
    </Text>

    <Text style={{ color: "gray", marginTop: 5 }}>
      Age: {patientAge} Years
    </Text>

    <Text style={{ color: "gray", marginTop: 5 }}>
      Gender: {patientGender}
    </Text>

    <Text style={{ color: "gray", marginTop: 5 }}>
      Relation: {patientRelation}
    </Text>

    <TouchableOpacity
      onPress={() =>
        router.push({
          pathname: "/add-family-member",
          params: {
            id: doctor.id.toString(),
            mode: mode as string,
          },
        })
      }
      style={{
        marginTop: 15,
        backgroundColor: "#F5F5F5",
        padding: 12,
        borderRadius: 10,
        alignItems: "center",
      }}
    >
      <Text
        style={{
          color: "#E53935",
          fontWeight: "bold",
        }}
      >
        ✏️ Edit Family Member
      </Text>
    </TouchableOpacity>
  </>
) : (
  <TouchableOpacity
    onPress={() => router.push("/add-family-member")}
    style={{
      marginTop: 15,
      backgroundColor: "#F5F5F5",
      padding: 12,
      borderRadius: 10,
      alignItems: "center",
    }}
  >
    <Text
      style={{
        color: "#E53935",
        fontWeight: "bold",
      }}
    >
      + Add Family Member
    </Text>
  </TouchableOpacity>
)}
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