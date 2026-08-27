import { router } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import { db } from "../../firebase/firebase";
import { useUser } from "../context/UserContext";
import { searchData } from "../data/searchData";
console.log("✅ Firestore Connected:", db);

export default function HomeScreen() {
  const { user } = useUser();
  const [selectedFilter, setSelectedFilter] = useState("Nearby");
  const [searchText, setSearchText] = useState("");
  const suggestions = useMemo(() => {
  if (searchText.trim() === "") return [];

  return searchData
    .filter(
      (item) =>
        item.title.toLowerCase().includes(searchText.toLowerCase()) ||
        item.subtitle.toLowerCase().includes(searchText.toLowerCase())
    )
    .slice(0, 5);
}, [searchText]);

const filteredData =
  searchText.trim().length === 0
    ? []
    : searchData.filter(
        (item) =>
          item.title.toLowerCase().includes(searchText.toLowerCase()) ||
          item.subtitle.toLowerCase().includes(searchText.toLowerCase())
      );

  const handleFilterPress = (filter: string) => {
  setSelectedFilter(filter);

  switch (filter) {
    case "Nearby":
      router.push("/hospital-list");
      break;

    case "Open Now":
      router.push("/hospital-list");
      break;

    case "Emergency":
      router.push("/emergency");
      break;

    case "Online Consultation":
      router.push("/online-consult");
      break;

    case "Govt Hospital":
      router.push("/govt-opd");
      break;

    case "Private Hospital":
      router.push("/hospital-list");
      break;

    case "24×7 Pharmacy":
      router.push("/pharmacy");
      break;

    case "Diagnostic Labs":
      router.push("/lab-tests");
      break;

    case "Blood Bank":
      router.push("/blood-bank");
      break;
  }
};

  useEffect(() => {
    switch (user.currentRole) {
      case "doctor":
        router.replace("/doctor-dashboard");
        break;

      case "hospital":
        router.replace("/hospital-dashboard");
        break;

      case "pharmacy":
        router.replace("/pharmacy-dashboard");
        break;

      case "lab":
        router.replace("/lab-dashboard");
        break;

      case "ambulance":
        router.replace("/ambulance-dashboard");
        break;

      case "admin":
        router.replace("/admin-dashboard");
        break;
    }
  }, [user.currentRole]);

  if (user.currentRole !== "patient") {
    return null;
  }

  return (
  <SafeAreaView
    style={{
      flex: 1,
      backgroundColor: "#f31c1cf5",
    }}
  >
    <ScrollView
      contentContainerStyle={{
        paddingBottom: 40,

      }}
      style={{
        flex: 1,
        backgroundColor: "#ffff",
      }}
    >
      {/* Header */}
      <View
        style={{
          backgroundColor: "#f31c1cf5",
          paddingHorizontal: 25,
          paddingTop: 45,
          paddingBottom: 18,
          borderBottomLeftRadius: 25,
          borderBottomRightRadius: 25,
          borderTopLeftRadius: 25,
          borderTopRightRadius: 25,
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

<View
  style={{
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    borderRadius: 15,
    marginTop: 18,
    overflow: "hidden",
  }}
>

  {suggestions.length > 0 && (
  <View
    style={{
      backgroundColor: "white",
      marginHorizontal: 10,
      borderRadius: 12,
      marginTop: 5,
      elevation: 4,
      shadowColor: "#000",
      shadowOpacity: 0.1,
      shadowRadius: 5,
      overflow: "hidden",
    }}
  >
    {suggestions.map((item) => (
      <TouchableOpacity
        key={item.id}
        onPress={() => {
          setSearchText("");

if (item.type === "doctor") {
  router.push({
    pathname: "/doctor-details",
    params: {
      id: String(item.targetId),
    },
  });
} else if (item.type === "hospital") {
  router.push({
    pathname: "/hospital-details",
    params: {
      id: String(item.targetId),
    },
  });
} else if (item.type === "pharmacy") {
  router.push({
    pathname: "/pharmacy-details",
    params: {
      id: String(item.targetId),
    },
  });
} else if (item.type === "lab") {
  router.push({
    pathname: "/lab-details",
    params: {
      id: String(item.targetId),
    },
  });
}
          
        }}
        style={{
          padding: 15,
          borderBottomWidth: 1,
          borderBottomColor: "#EEEEEE",
        }}
      >
        <Text
          style={{
            fontSize: 16,
            fontWeight: "600",
          }}
        >
          {item.title}
        </Text>

        <Text
          style={{
            color: "#666",
            marginTop: 3,
          }}
        >
          {item.subtitle}
        </Text>
      </TouchableOpacity>
    ))}
  </View>
)}
  
  <TextInput
  placeholder="Search doctors, hospitals, medicines..."
  value={searchText}
  onChangeText={setSearchText}
  onSubmitEditing={() =>
    router.push({
      pathname: "/search-results",
      params: { query: searchText },
    })
  }
  style={{
    flex: 1,
    backgroundColor: "white",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
    fontSize: 16,
  }}
/>

  <TouchableOpacity
    onPress={() => alert("🎤 Voice Search Coming Soon")}
    style={{
      backgroundColor: "#C62828",
      paddingHorizontal: 18,
      paddingVertical: 14,
      justifyContent: "center",
      alignItems: "center",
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

{filteredData.length > 0 && (
  <View
    style={{
      backgroundColor: "white",
      marginTop: 5,
      borderRadius: 12,
      overflow: "hidden",
    }}
  >
    
{filteredData.map((item) => (
  <TouchableOpacity
    key={item.id}
    onPress={() => {
  setSearchText("");

  if (item.type === "doctor") {
    router.push({
      pathname: "/doctor-details",
      params: {
        id: String(item.targetId),
      },
    });
  } else if (item.type === "hospital") {
    router.push({
      pathname: "/hospital-details",
      params: {
        id: String(item.targetId),
      },
    });
  } else if (item.type === "pharmacy") {
    router.push({
      pathname: "/pharmacy-details",
      params: {
        id: String(item.targetId),
      },
    });
  } else if (item.type === "lab") {
    router.push({
      pathname: "/lab-details",
      params: {
        id: String(item.targetId),
      },
    });
  }
}}
    style={{
      backgroundColor: "white",
      padding: 15,
      borderBottomWidth: 1,
      borderBottomColor: "#EEEEEE",
    }}
  >
    <Text
      style={{
        fontSize: 16,
        fontWeight: "600",
      }}
    >
      🔍 {item.title}
    </Text>

    <Text
      style={{
        color: "#666",
        marginTop: 4,
      }}
    >
      {item.subtitle}
    </Text>
  </TouchableOpacity>
))}

  </View>
)}

</View>

<Text
  style={{
    color: "white",
    fontSize: 15,
    marginTop: 14,
    fontWeight: "600",
    textAlign: "center",
  }}
>
  Your Health is Our Priority ❤️
</Text>
</View>

{/* Offer Banner */}

<TouchableOpacity
  style={{
    backgroundColor: "#FFF4E5",
    marginHorizontal: 12,
    marginTop: 15,
    marginBottom: 10,
    borderRadius: 15,
    padding: 15,
    borderWidth: 1,
    borderColor: "#FFD54F",
  }}
>
  <Text
    style={{
      fontSize: 18,
      fontWeight: "bold",
      color: "#E65100",
      marginBottom: 5,
    }}
  >
    🎉 Special Offer
  </Text>

  <Text
    style={{
      fontSize: 15,
      color: "#444",
      lineHeight: 22,
    }}
  >
    FREE Medicine Delivery for{" "}
    <Text style={{ fontWeight: "bold" }}>
      Senior Citizens (60+)
    </Text>{" "}
    and{" "}
    <Text style={{ fontWeight: "bold" }}>
      Pregnant Women
    </Text>{" "}
    within{" "}
    <Text style={{ fontWeight: "bold" }}>
      3 km
    </Text>
    .
  </Text>
</TouchableOpacity>

{/* SOS Emergency */}

<TouchableOpacity
  onPress={() => router.push("/emergency")}
  style={{
    backgroundColor: "#D32F2F",
    marginHorizontal: 12,
    marginTop: 10,
    marginBottom: 15,
    borderRadius: 18,
    padding:20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  }}
>
  <View>
    <Text
      style={{
        color: "white",
        fontSize: 22,
        fontWeight: "bold",
      }}
    >
      🚨 SOS Emergency
    </Text>

    <Text
      style={{
        color: "white",
        marginTop: 5,
        fontSize: 15,
      }}
    >
      ○ Emergency Ambulance
      ○ Blood Bank
      ○ Emergency Doctors
      ○ Emergency Hospitals
    </Text>
  </View>
 </TouchableOpacity>

{/* Filters */}

<Text
  style={{
    fontSize: 22,
    fontWeight: "bold",
    marginLeft: 15,
    marginTop: 15,
    marginBottom: 12,
  }}
>
  Browse By
</Text>

<ScrollView
  horizontal
  showsHorizontalScrollIndicator={false}
  contentContainerStyle={{
    paddingHorizontal: 15,
    paddingBottom: 15,
  }}
>
  {[
    "Nearby",
    "Open Now",
    "Emergency",
    "Online Consultation",
    "Govt Hospital",
    "Private Hospital",
    "24×7 Pharmacy",
    "Diagnostic Labs",
    "Blood Bank",

  ].map((item) => (
    <TouchableOpacity
  key={item}
  onPress={() => handleFilterPress(item)}
  style={{
    backgroundColor:
      selectedFilter === item ? "#E53935" : "white",

    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 25,
    marginRight: 10,

    borderWidth: 1,
    borderColor: "#E53935",
  }}
>
  <Text
    style={{
      color:
        selectedFilter === item
          ? "white"
          : "#E53935",
      fontWeight: "600",
    }}
  >
    {item}
  </Text>
</TouchableOpacity>
  ))}
</ScrollView>

      {/* Services */}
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

        <TouchableOpacity
          style={cardStyle}
          onPress={() => router.push("/upload-prescription")}
        >
          <Text style={iconStyle}>📄</Text>
          <Text style={textStyle}>Prescription</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={cardStyle}
          onPress={() => router.push("/ambulance")}
        >
          <Text style={iconStyle}>🚑</Text>
          <Text style={textStyle}>Ambulance</Text>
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
          onPress={() => router.push("/profile")}
        >
          <Text style={iconStyle}>👤</Text>
          <Text style={textStyle}>Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={cardStyle}
          onPress={() => router.push("/emergency")}
        >
          <Text style={iconStyle}>🚨</Text>
          <Text style={textStyle}>Emergency Help</Text>
        </TouchableOpacity>
      </View>

      {/* Become a Provider */}

<Text
  style={{
    fontSize: 22,
    fontWeight: "bold",
    marginLeft: 15,
    marginBottom: 15,
  }}
>
  Become a Provider
</Text>

<TouchableOpacity
  onPress={() => router.push("/provider-registration")}
  style={{
    backgroundColor: "#E53935",
    marginHorizontal: 15,
    borderRadius: 18,
    padding: 20,
    marginBottom: 20,
  }}
>
  <Text
    style={{
      color: "white",
      fontSize: 22,
      fontWeight: "bold",
    }}
  >
    🏥 Register Your Healthcare Service
  </Text>

  <Text
    style={{
      color: "white",
      marginTop: 10,
      fontSize: 15,
      lineHeight: 24,
    }}
  >
    Doctor • Hospital • Nursing Home • Pharmacy • Lab • Ambulance
  </Text>
</TouchableOpacity>

<Text
  style={{
    fontSize: 22,
    fontWeight: "bold",
    marginLeft: 15,
    marginBottom: 15,
  }}
>
  Health Awareness
</Text>

<View
  style={{
    backgroundColor: "white",
    marginHorizontal: 15,
    borderRadius: 15,
    padding: 18,
    marginBottom: 15,
  }}
>
  <Text
    style={{
      fontSize: 18,
      fontWeight: "bold",
      marginBottom: 8,
    }}
  >
    🦟 Dengue Prevention
  </Text>

  <Text
    style={{
      color: "#555",
      lineHeight: 22,
    }}
  >
    Keep your surroundings clean. Avoid stagnant water and use mosquito nets.
  </Text>
</View>

<View
  style={{
    backgroundColor: "white",
    marginHorizontal: 15,
    borderRadius: 15,
    padding: 18,
    marginBottom: 15,
  }}
>
  <Text
    style={{
      fontSize: 18,
      fontWeight: "bold",
      marginBottom: 8,
    }}
  >
    ❤️ Heart Health
  </Text>

  <Text
    style={{
      color: "#555",
      lineHeight: 22,
    }}
  >
    Walk for at least 30 minutes daily and reduce excess salt intake.
  </Text>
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
          Drink enough water daily and maintain a balanced diet for a healthy
          life.
        </Text>
      </View>
    </ScrollView>
  </SafeAreaView>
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

