import { router } from "expo-router";
import { useMemo, useState } from "react";
import {
  FlatList,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { pharmacies } from "../data/pharmacies";

export default function PharmacyScreen() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = useMemo(() => {
    let data = pharmacies.filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );

    if (filter === "nearby") {
      data = data.filter((item) => item.distance <= 3);
    }

    if (filter === "rating") {
      data = [...data].sort(
        (a, b) => b.ratingValue - a.ratingValue
      );
    }

    if (filter === "open") {
      data = data.filter((item) => item.isOpen);
    }

    return data;
  }, [search, filter]);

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
          color: "#e53935",
          marginBottom: 20,
        }}
      >
        💊 Pharmacy
      </Text>

      <TextInput
        placeholder="Search Pharmacy..."
        value={search}
        onChangeText={setSearch}
        style={{
          backgroundColor: "#fff",
          padding: 15,
          borderRadius: 12,
          marginBottom: 20,
        }}
      />

      <Text
        style={{
          fontSize: 18,
          fontWeight: "bold",
          marginBottom: 10,
        }}
      >
        Filter
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginBottom: 20 }}
      >
        {[
          { key: "all", label: "All" },
          { key: "nearby", label: "📍 Nearby" },
          { key: "rating", label: "⭐ Top Rated" },
          { key: "open", label: "🟢 Open Now" },
        ].map((item) => (
          <TouchableOpacity
            key={item.key}
            onPress={() => setFilter(item.key)}
            style={{
              backgroundColor:
                filter === item.key ? "#e53935" : "#fff",
              paddingHorizontal: 15,
              paddingVertical: 10,
              borderRadius: 20,
              marginRight: 10,
            }}
          >
            <Text
              style={{
                color:
                  filter === item.key ? "#fff" : "#000",
              }}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <TouchableOpacity
        onPress={() => router.push("/upload-prescription")}
        style={{
          backgroundColor: "#e53935",
          padding: 15,
          borderRadius: 12,
          alignItems: "center",
          marginBottom: 20,
        }}
      >
        <Text
          style={{
            color: "#fff",
            fontWeight: "bold",
            fontSize: 18,
          }}
        >
          📄 Upload Prescription
        </Text>
      </TouchableOpacity>

      <FlatList
        scrollEnabled={false}
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() =>
              router.push({
                pathname: "/pharmacy-details",
                params: {
                  id: item.id,
                },
              })
            }
            style={{
              backgroundColor: "#fff",
              padding: 18,
              borderRadius: 12,
              marginBottom: 15,
            }}
          >
            <Text
              style={{
                fontSize: 20,
                fontWeight: "bold",
              }}
            >
              🏥 {item.name}
            </Text>

            <Text
              style={{
                color: "gray",
                marginTop: 6,
              }}
            >
              {item.rating}
            </Text>

            <Text style={{ marginTop: 5 }}>
              📍 {item.address}
            </Text>

            <Text style={{ marginTop: 5 }}>
              📞 {item.phone}
            </Text>

            <Text
              style={{
                color: "green",
                marginTop: 8,
                fontWeight: "bold",
              }}
            >
              {item.open}
            </Text>
          </TouchableOpacity>
        )}
      />
    </ScrollView>
  );
}