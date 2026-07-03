import { router } from "expo-router";
import { useState } from "react";
import {
  FlatList,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function LabTestsScreen() {
  const [search, setSearch] = useState("");

  const packages = [
    {
      id: "1",
      name: "❤️ Heart Checkup",
      price: "₹999",
    },
    {
      id: "2",
      name: "🩸 Diabetes Package",
      price: "₹799",
    },
    {
      id: "3",
      name: "🧑‍⚕️ Full Body Checkup",
      price: "₹1499",
    },
  ];

  const tests = [
    {
      id: "cbc",
      name: "CBC Test",
      lab: "Apollo Diagnostics",
      price: "₹299",
      home: true,
    },
    {
      id: "blood-sugar",
      name: "Blood Sugar Test",
      lab: "Lal PathLabs",
      price: "₹199",
      home: true,
    },
    {
      id: "thyroid-profile",
      name: "Thyroid Profile",
      lab: "Dr Lal PathLabs",
      price: "₹499",
      home: true,
    },
    {
      id: "lipid-profile",
      name: "Lipid Profile",
      lab: "SRL Diagnostics",
      price: "₹599",
      home: false,
    },
  ];

  const labs = [
    {
      id: "apollo",
      name: "Apollo Diagnostics",
      rating: "⭐ 4.8 Rating",
    },
    {
      id: "lal",
      name: "Dr Lal PathLabs",
      rating: "⭐ 4.7 Rating",
    },
    {
      id: "srl",
      name: "SRL Diagnostics",
      rating: "⭐ 4.6 Rating",
    },
  ];

  const searchResults = [
    ...tests.map((item) => ({
      id: item.id,
      type: "test",
      title: item.name,
      subtitle: item.lab,
    })),

    ...packages.map((item) => ({
      id: item.id,
      type: "package",
      title: item.name,
      subtitle: item.price,
    })),

    ...labs.map((item) => ({
      id: item.id,
      type: "lab",
      title: item.name,
      subtitle: item.rating,
    })),
  ].filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: "#f5f5f5",
      }}
      showsVerticalScrollIndicator={false}
    >
      <View style={{ padding: 20 }}>
        <Text
          style={{
            fontSize: 30,
            fontWeight: "bold",
            color: "#e53935",
            marginBottom: 20,
          }}
        >
          🧪 Lab Tests
        </Text>

        <TextInput
          placeholder="🔍 Search Tests, Packages, Labs..."
          value={search}
          onChangeText={setSearch}
          style={{
            backgroundColor: "#fff",
            padding: 15,
            borderRadius: 15,
            marginBottom: 20,
          }}
        />

        {search.trim() !== "" ? (
          <>
            <Text
              style={{
                fontSize: 22,
                fontWeight: "bold",
                marginBottom: 15,
              }}
            >
              🔍 Search Results
            </Text>

            {searchResults.length === 0 ? (
              <Text
                style={{
                  color: "red",
                  fontSize: 18,
                }}
              >
                No Results Found
              </Text>
            ) : (
              searchResults.map((item) => (
                <TouchableOpacity
                  key={`${item.type}-${item.id}`}
                  onPress={() => {
                    if (item.type === "test") {
                      router.push({
                        pathname: "/test-details",
                        params: {
                          id: item.id,
                        },
                      });
                   } else if (item.type === "package") {
                      router.push({
                        pathname: "/package-details",
                      });
                    } else if (item.type === "lab") {
                      router.push({
                        pathname: "/lab-details",
                      });
                    }
                  }}
                  style={{
                    backgroundColor: "#fff",
                    padding: 15,
                    borderRadius: 15,
                    marginBottom: 12,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 18,
                      fontWeight: "bold",
                    }}
                  >
                    {item.title}
                  </Text>

                  <Text
                    style={{
                      color: "gray",
                      marginTop: 5,
                    }}
                  >
                    {item.subtitle}
                  </Text>
                </TouchableOpacity>
              ))
            )}
          </>
        ) : (
          <>
            <TouchableOpacity
              onPress={() => router.push("/upload-prescription")}
              style={{
                backgroundColor: "#e53935",
                padding: 15,
                borderRadius: 15,
                marginBottom: 25,
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  color: "#fff",
                  fontSize: 18,
                  fontWeight: "bold",
                }}
              >
                📄 Upload Prescription
              </Text>
            </TouchableOpacity>

            <Text
              style={{
                fontSize: 22,
                fontWeight: "bold",
                marginBottom: 12,
              }}
            >
              ⭐ Popular Packages
            </Text>

            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={packages}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => router.push({
                    pathname: "/package-details",
                  })}
                  style={{
                    backgroundColor: "#fff",
                    width: 180,
                    padding: 15,
                    borderRadius: 15,
                    marginRight: 12,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 18,
                      fontWeight: "bold",
                    }}
                  >
                    {item.name}
                  </Text>

                  <Text
                    style={{
                      color: "green",
                      fontWeight: "bold",
                      marginTop: 10,
                    }}
                  >
                    {item.price}
                  </Text>
                </TouchableOpacity>
              )}
            />

            <Text
              style={{
                fontSize: 22,
                fontWeight: "bold",
                marginTop: 20,
                marginBottom: 15,
              }}
            >
              🧪 Popular Tests
            </Text>

            {tests.map((item) => (
              <TouchableOpacity
                key={item.id} 
                onPress={() =>
                  router.push({
                    pathname: "/test-details",
                    params: {
                      id: item.id,
                    },
                  })
                }
                style={{
                  backgroundColor: "#fff",
                  padding: 15,
                  borderRadius: 15,
                  marginBottom: 12,
                }}
              >
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: "bold",
                  }}
                >
                  {item.name}
                </Text>

                <Text style={{ color: "gray" }}>
                  🏥 {item.lab}
                </Text>

                <Text
                  style={{
                    color: "green",
                    fontWeight: "bold",
                  }}
                >
                  {item.price}
                </Text>
              </TouchableOpacity>
            ))}

            <Text
              style={{
                fontSize: 22,
                fontWeight: "bold",
                marginTop: 15,
                marginBottom: 15,
              }}
            >
              🏥 Top Labs
            </Text>

            {labs.map((item) => (
              <TouchableOpacity
                key={item.id}
                onPress={() =>
                  router.push({
                    pathname: "/lab-details",
                    params: {
                      id: item.id,
                    },
                  })
                }
                style={{
                  backgroundColor: "#fff",
                  padding: 15,
                  borderRadius: 15,
                  marginBottom: 12,
                  }}
                >
                <Text
                  style={{
                    fontSize: 18,
                    fontWeight: "bold",
                  }}
                >
                  {item.name}
                </Text>

                <Text style={{ color: "gray" }}>
                  {item.rating}
                </Text>
              </TouchableOpacity>
            ))}
          </>
        )}
      </View>
    </ScrollView>
  );
}