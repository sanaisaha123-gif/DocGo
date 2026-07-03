import { router } from "expo-router";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

export default function TrackOrderScreen() {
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
          marginBottom: 25,
        }}
      >
        📍 Track Order
      </Text>

      {/* Order Card */}

      <View
        style={{
          backgroundColor: "#fff",
          borderRadius: 15,
          padding: 20,
          marginBottom: 25,
        }}
      >
        <Text
          style={{
            fontSize: 22,
            fontWeight: "bold",
            marginBottom: 10,
          }}
        >
          Order #DG458921
        </Text>

        <Text
          style={{
            color: "green",
            fontWeight: "bold",
            fontSize: 18,
          }}
        >
          🟢 Out For Delivery
        </Text>

        <Text
          style={{
            marginTop: 10,
            color: "gray",
          }}
        >
          Estimated Delivery:
        </Text>

        <Text
          style={{
            fontSize: 18,
            fontWeight: "bold",
          }}
        >
          25 Minutes
        </Text>
      </View>

      <Text
        style={{
          fontSize: 22,
          fontWeight: "bold",
          marginBottom: 15,
        }}
      >
        Delivery Status
      </Text>

      <View
        style={{
          backgroundColor: "#fff",
          borderRadius: 15,
          padding: 20,
        }}
      >
        <Text
          style={{
            fontSize: 17,
            marginBottom: 18,
            color: "green",
          }}
        >
          ✅ Order Confirmed
        </Text>

        <Text
          style={{
            fontSize: 17,
            marginBottom: 18,
            color: "green",
          }}
        >
          ✅ Prescription Verified
        </Text>

        <Text
          style={{
            fontSize: 17,
            marginBottom: 18,
            color: "green",
          }}
        >
          ✅ Medicines Packed
        </Text>

        <Text
          style={{
            fontSize: 17,
            marginBottom: 18,
            color: "#e53935",
            fontWeight: "bold",
          }}
        >
          🚚 Out For Delivery
        </Text>

        <Text
          style={{
            fontSize: 17,
            color: "gray",
          }}
        >
          ⏳ Delivered
        </Text>
      </View>

      <Text
        style={{
          fontSize: 22,
          fontWeight: "bold",
          marginTop: 30,
          marginBottom: 15,
        }}
      >
        Delivery Partner
      </Text>

      <View
        style={{
          backgroundColor: "#fff",
          borderRadius: 15,
          padding: 20,
        }}
      >
        <Text
          style={{
            fontSize: 18,
            fontWeight: "bold",
          }}
        >
          👨 Rahul Sharma
        </Text>

        <Text
          style={{
            marginTop: 10,
          }}
        >
          📞 +91 9876543210
        </Text>

        <Text
          style={{
            marginTop: 10,
          }}
        >
          🚲 Delivery Executive
        </Text>
      </View>


      <Text
        style={{
          fontSize: 22,
          fontWeight: "bold",
          marginTop: 30,
          marginBottom: 15,
        }}
      >
        Live Tracking
      </Text>

      <View
        style={{
          height: 220,
          backgroundColor: "#dddddd",
          borderRadius: 15,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text
          style={{
            fontSize: 18,
            color: "gray",
          }}
        >
          🗺 Live Map Coming Soon
        </Text>
      </View>


      <TouchableOpacity
        style={{
          backgroundColor: "#e53935",
          padding: 18,
          borderRadius: 12,
          alignItems: "center",
          marginTop: 30,
        }}
      >
        <Text
          style={{
            color: "#fff",
            fontSize: 18,
            fontWeight: "bold",
          }}
        >
          📞 Call Delivery Partner
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => router.replace("/home")}
        style={{
          backgroundColor: "#ffffff",
          borderWidth: 2,
          borderColor: "#e53935",
          padding: 18,
          borderRadius: 12,
          alignItems: "center",
          marginTop: 15,
          marginBottom: 30,
        }}
      >
        <Text
          style={{
            color: "#e53935",
            fontSize: 18,
            fontWeight: "bold",
          }}
        >
          🏠 Back to Home
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}