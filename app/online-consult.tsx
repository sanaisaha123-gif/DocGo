import { router } from "expo-router";
import { useState } from "react";
import {
  Alert, Image, Keyboard,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { doctors } from "./data/doctors";

export default function OnlineConsultScreen() {
  const [search, setSearch] = useState("");
  const [symptom, setSymptom] = useState("");
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  console.log("Recent Searches State:", recentSearches);

  const consultationTypes = [
    {
      icon: "💊",
      title: "Allopathy",
      subtitle: "General Medicine & Specialists",
      route: "/allopathy",
    },
    {
      icon: "🌿",
      title: "Ayurveda",
      subtitle: "Alternative Medicine",
      route: "/ayurvedic",
    },
    {
      icon: "🏺",
      title: "Homeopathy",
      subtitle: "Natural Healing",
      route: "/homeopathy",
    },
    {
      icon: "🦷",
      title: "Dentist",
      subtitle: "Teeth & Oral Care",
      route: "/dental",
    },
    {
      icon: "🦴",
      title: "Physiotherapy",
      subtitle: "Pain & Rehabilitation",
      route: "/physiotherapy",
    },
    {
      icon: "👁",
      title: "Optometrist",
      subtitle: "Eye Specialist",
      route: "/optometry",
    },
  ];
   
 const keyword = search.trim().toLowerCase();

const filteredDoctors = doctors.filter((doctor) => {
  return (
    doctor.name.toLowerCase().includes(keyword) ||
    doctor.specialty.toLowerCase().includes(keyword) ||

    (keyword.includes("heart") &&
      doctor.specialty === "Cardiologist") ||

    (keyword.includes("chest") &&
      doctor.specialty === "Cardiologist") ||

    (keyword.includes("cardio") &&
      doctor.specialty === "Cardiologist") ||

    (keyword.includes("skin") &&
      doctor.specialty === "Dermatologist") ||

    (keyword.includes("allergy") &&
      doctor.specialty === "Dermatologist") ||

    (keyword.includes("eye") &&
      doctor.specialty === "Optometrist") ||

    (keyword.includes("vision") &&
      doctor.specialty === "Optometrist") ||

    (keyword.includes("tooth") &&
      doctor.specialty === "Dentist") ||

    (keyword.includes("dental") &&
      doctor.specialty === "Dentist") ||

    (keyword.includes("fever") &&
      doctor.specialty === "General Physician")
  );
});

const filteredConsultation: typeof consultationTypes = consultationTypes.filter(
  (item) =>
    item.title.toLowerCase().includes(keyword) ||
    item.subtitle.toLowerCase().includes(keyword)
);

    return (
      <ScrollView
      style={{
        flex: 1,
        backgroundColor: "#f5f5f5",
      }}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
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
          👨‍⚕️ Online Consultation
        </Text>

        <Text
          style={{
            color: "white",
            marginTop: 5,
          }}
        >
          Consult India's Best Doctors
        </Text>

        <View
          style={{
            flexDirection: "row",
            marginTop: 20,
          }}
        >
          <TextInput
            placeholder="Search doctor, disease or consultation..."
            value={search}
            onChangeText={setSearch}
            style={{
              flex: 1,
              backgroundColor: "white",
              padding: 15,
              borderRadius: 12,
            }}
          />

          <TouchableOpacity
            onPress={() =>
              Alert.alert(
                "Voice Search",
                "Voice Search Coming Soon"
              )
            }
            style={{
              backgroundColor: "white",
              marginLeft: 10,
              width: 55,
              justifyContent: "center",
              alignItems: "center",
              borderRadius: 12,
            }}
          >
            <Text style={{ fontSize: 24 }}>🎤</Text>
          </TouchableOpacity>
        </View>
</View>

{search === "" && recentSearches.length > 0 && (
  <View
    style={{
      backgroundColor: "white",
      marginHorizontal: 20,
      marginTop: -10,
      borderRadius: 15,
      padding: 15,
      elevation: 4,
    }}
  >
    <Text
      style={{
        fontWeight: "bold",
        marginBottom: 10,
        fontSize: 16,
      }}
    >
      🕒 Recent Searches
    </Text>

    {recentSearches.map((item) => (
      <TouchableOpacity
        key={item}
        onPress={() => setSearch(item)}
        style={{
          paddingVertical: 10,
        }}
      >
        <Text style={{ fontSize: 17 }}>
          🕒 {item}
        </Text>
      </TouchableOpacity>
    ))}
  </View>
)}

{search !== "" && (
  <View
    style={{
      backgroundColor: "white",
      marginHorizontal: 20,
      marginTop: -10,
      borderRadius: 15,
      padding: 10,
      elevation: 4,
    }}
  >
    {filteredDoctors.map((doctor) => (
      <TouchableOpacity
        key={doctor.name}
        style={{
          paddingVertical: 12,
          borderBottomWidth: 0.5,
          borderColor: "#ddd",
        }}
        onPress={() => {
          setRecentSearches((prev) => {
            const updated = [
              doctor.specialty,
              ...prev.filter((item) => item !== doctor.specialty),
            ].slice(0, 5);

            console.log("Recent Searches:", updated);
            return updated;
            });

          Keyboard.dismiss();
          
          router.push({
            pathname: "/doctor-list",
            params: {
              specialty: doctor.specialty,            
            },
          });

          setTimeout(() => {
            setSearch("");  
          }, 300);
        }}
      >
        <View
  style={{
    flexDirection: "row",
    alignItems: "center",
  }}
>
  <Image
    source={doctor.image}
    style={{
      width: 45,
      height: 45,
      borderRadius: 22.5,
      marginRight: 12,
    }}
  />

  <View>
    <Text
      style={{
        fontSize: 18,
        fontWeight: "bold",
      }}
    >
      {doctor.name}
    </Text>

    <Text style={{ color: "gray" }}>
      {doctor.specialty}
    </Text>
  </View>
</View>

      </TouchableOpacity>
    ))}

    {filteredConsultation.map((item) => (
      <TouchableOpacity
        key={item.title}
        style={{ paddingVertical: 12 }}
        onPress={() => {
          Keyboard.dismiss();
          
          router.push(item.route as never)
          setTimeout(() => {
            setSearch("");
          }, 300);
        }}
      >
        <Text style={{ fontSize: 18 }}>
          {item.icon} {item.title}
        </Text>
      </TouchableOpacity>
    ))}

    {filteredDoctors.length === 0 &&
      filteredConsultation.length === 0 && (
        <Text
          style={{
            textAlign: "center",
            color: "gray",
            padding: 20,
          }}
        >
          No results found.
        </Text>
      )}
  </View>
)}

  
      <Text
        style={{
          fontSize: 22,
          fontWeight: "bold",
          marginHorizontal: 20,
          marginBottom: 15,
        }}
      >
          ⭐ Top Doctors
      </Text>
<ScrollView
  horizontal
  showsHorizontalScrollIndicator={false}
  contentContainerStyle={{
    paddingHorizontal: 20,
    paddingBottom: 20,
  }}
>
  {doctors.map((doctor) => (
    <TouchableOpacity
      key={doctor.id}
      style={doctorCard}
      onPress={() =>
        router.push({
          pathname: "/doctor-details",
          params: {
            id: doctor.id.toString(),
          },
        })
      }
    >
      <Image
        source={doctor.image}
        style={{
          width: 70,
          height: 70,
          borderRadius: 35,
          marginBottom: 10,
        }}
      />

      <Text style={doctorName}>{doctor.name}</Text>

      <Text style={doctorSpeciality}>
        {doctor.specialty}
      </Text>

      <Text style={doctorRating}>
        ⭐ {doctor.rating}
      </Text>

      <Text style={doctorFee}>
        ₹{doctor.fee} Consultation
      </Text>

      <View style={onlineBadge}>
        <Text
          style={{
            color: "white",
            fontSize: 12,
          }}
        >
          {doctor.available
            ? "Available Now"
            : "Offline"}
        </Text>
      </View>
    </TouchableOpacity>
  ))}
</ScrollView>

<Text
  style={{
    fontSize: 22,
    fontWeight: "bold",
    marginHorizontal: 20,
    marginBottom: 15,
  }}
>
  🤒 Popular Symptoms
</Text>

<View
  style={{
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-evenly",
    marginBottom: 25,
  }}
>
  {[
    { emoji: "🤒", title: "Fever", doctor: "General Physician" },
    { emoji: "🤧", title: "Cold & Cough", doctor: "ENT Specialist" },
    { emoji: "❤️", title: "Chest Pain", doctor: "Cardiologist" },
    { emoji: "🦷", title: "Tooth Pain", doctor: "Dentist" },
    { emoji: "👁", title: "Eye Problem", doctor: "Optometrist" },
    { emoji: "🧒", title: "Child Care", doctor: "Pediatrician" },
    { emoji: "🦴", title: "Back Pain", doctor: "Orthopedic" },
    { emoji: "🌸", title: "Skin Allergy", doctor: "Dermatologist" },
  ].map((item) => (
    <TouchableOpacity
      key={item.title}
      style={symptomCard}
      onPress={() =>
        router.push({
          pathname: "/doctor-list",
          params: {
            specialty: item.doctor,
          },
        })
      }
    >
      <Text style={symptomEmoji}>{item.emoji}</Text>

      <Text style={symptomTitle}>{item.title}</Text>
    </TouchableOpacity>
  ))}
</View>

<View
  style={{
    backgroundColor: "white",
    marginHorizontal: 20,
    marginBottom: 25,
    borderRadius: 18,
    padding: 18,
    elevation: 3,
  }}
>
  <Text
    style={{
      fontSize: 20,
      fontWeight: "bold",
      marginBottom: 12,
    }}
  >
    🧠 AI Symptom Checker
  </Text>

  <TextInput
    placeholder="Example: I have chest pain..."
    multiline
    numberOfLines={4}
    value={symptom}
    onChangeText={setSymptom}
    style={{
      backgroundColor: "#f5f5f5",
      borderRadius: 12,
      padding: 15,
      textAlignVertical: "top",
    }}
  />

  <TouchableOpacity
    style={{
      backgroundColor: "#673AB7",
      padding: 15,
      borderRadius: 12,
      alignItems: "center",
      marginTop: 15,
    }}
    onPress={() => {
      const text = symptom.toLowerCase();

      if (text.includes("chest") || text.includes("heart")) {
        router.push({
          pathname: "/doctor-list",
          params: {
            specialty: "Cardiologist",
          },
        });
      } else if (text.includes("skin")) {
        router.push({
          pathname: "/doctor-list",
          params: {
            specialty: "Dermatologist",
          },
        });
      } else if (text.includes("eye")) {
        router.push({
          pathname: "/doctor-list",
          params: {
            specialty: "Optometrist",
          },
        });
      } else if (text.includes("tooth")) {
        router.push({
          pathname: "/doctor-list",
          params: {
            specialty: "Dentist",
          },
        });
      } else if (text.includes("fever")) {
        router.push({
          pathname: "/doctor-list",
          params: {
            specialty: "General Physician",
          },
        });
      } else {
        Alert.alert(
          "Suggestion",
          "Please describe your symptoms in more detail."
        );
      }
    }}
  >
    <Text
      style={{
        color: "white",
        fontWeight: "bold",
        fontSize: 17,
      }}
    >
      🔍 Analyze Symptoms
    </Text>
  </TouchableOpacity>
</View>

      {/* Consultation Types */}

      {search === "" && (
        <>
        <Text
          style={{
            fontSize: 22,
            fontWeight: "bold",
            marginHorizontal: 20,
            marginBottom: 15,
          }}
        >
          Consultation Type
        </Text>

        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            justifyContent: "space-evenly",
            marginBottom: 30,
          }}
         >
      {filteredConsultation.length > 0 ? (
        filteredConsultation.map((item) => (
          <TouchableOpacity
            key={item.title}
            style={card}
            onPress={() => router.push(item.route as any)}
          >
            <Text style={icon}>{item.icon}</Text>

            <Text style={title}>{item.title}</Text>

            <Text style={subtitle}>{item.subtitle}</Text>

            <Text style={consultButton}>Consult →</Text>
            </TouchableOpacity>
          ))
        ) : (
          <Text
            style={{
              color: "red",
              fontSize: 16,
              marginTop: 40,
            }}
          >
            No consultation type found.
          </Text>
        )}
        </View>
      </>
      )}

    </ScrollView>
  );
}

const card = {
  backgroundColor: "white",
  width: "44%" as const,
  paddingVertical: 22,
  paddingHorizontal: 10,
  marginBottom: 15,
  borderRadius: 18,
  alignItems: "center" as const,
  shadowColor: "#000",
  shadowOpacity: 0.08,
  shadowRadius: 4,
  elevation: 3,
};

const icon = {
  fontSize: 34,
  marginBottom: 10,
};

const title = {
  fontSize: 16,
  fontWeight: "bold" as const,
  textAlign: "center" as const,
};

const subtitle = {
  fontSize: 12,
  color: "gray",
  marginTop: 5,
  textAlign: "center" as const,
};

const consultButton = {
  color: "#e53935",
  fontWeight: "bold" as const,
  marginTop: 10,
};

const doctorCard = {
  backgroundColor: "white",
  width: 180,
  padding: 18,
  borderRadius: 18,
  marginRight: 15,
  alignItems: "center" as const,
  shadowColor: "#000",
  shadowOpacity: 0.08,
  shadowRadius: 5,
  elevation: 4,
};


const doctorName = {
  fontWeight: "bold" as const,
  marginTop: 10,
  fontSize: 16,
};

const doctorSpeciality = {
  color: "gray",
  marginTop: 4,
  textAlign: "center" as const,
};

const doctorRating = {
  marginTop: 8,
  fontWeight: "bold" as const,
};

const doctorFee = {
  color: "#e53935",
  marginTop: 5,
  fontWeight: "bold" as const,
};

const onlineBadge = {
  backgroundColor: "#4CAF50",
  paddingHorizontal: 12,
  paddingVertical: 5,
  borderRadius: 20,
  marginTop: 10,
};

const symptomCard = {
  backgroundColor: "white",
  width: "44%" as const,
  paddingVertical: 18,
  borderRadius: 15,
  marginBottom: 15,
  alignItems: "center" as const,
  elevation: 3,
};

const symptomEmoji = {
  fontSize: 34,
};

const symptomTitle = {
  marginTop: 10,
  fontWeight: "bold" as const,
  textAlign: "center" as const,
};

