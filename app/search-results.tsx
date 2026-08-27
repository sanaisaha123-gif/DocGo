import { router, useLocalSearchParams } from "expo-router";
import {
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { searchData } from "./data/searchData";

export default function SearchResults() {
  const { query } = useLocalSearchParams();

  const search =
    typeof query === "string"
      ? query.trim().toLowerCase()
      : "";

  const filteredData = searchData.filter((item) => {
    return (
      item.title.toLowerCase().includes(search) ||
      item.subtitle.toLowerCase().includes(search)
    );
  });

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#F5F5F5",
        padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 24,
          fontWeight: "bold",
          marginBottom: 20,
        }}
      >
        Search Results
      </Text>

      {filteredData.length === 0 ? (
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Text
            style={{
              fontSize: 20,
              fontWeight: "bold",
            }}
          >
            No Results Found 😔
          </Text>

          <Text
            style={{
              color: "gray",
              marginTop: 10,
            }}
          >
            Try another doctor, hospital, pharmacy or lab.
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredData}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => {
                switch (item.type) {
                  case "doctor":
                    router.push({
                      pathname: "/doctor-details",
                      params: {
                        id: String(item.targetId),
                      },
                    });
                    break;

                  case "hospital":
                    router.push({
                      pathname: "/hospital-details",
                      params: {
                        id: String(item.targetId),
                      },
                    });
                    break;

                  case "pharmacy":
                    router.push({
                      pathname: "/pharmacy-details",
                      params: {
                        id: String(item.targetId),
                      },
                    });
                    break;

                  case "lab":
                    router.push({
                      pathname: "/lab-details",
                      params: {
                        id: String(item.targetId),
                      },
                    });
                    break;
                }
              }}
              style={{
                backgroundColor: "white",
                padding: 18,
                borderRadius: 15,
                marginBottom: 15,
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
          )}
        />
      )}
    </View>
  );
}