// import { router } from "expo-router";
// import { useState } from "react";
// import {
//   Alert,
//   ScrollView,
//   Text,
//   TextInput,
//   TouchableOpacity,
// } from "react-native";

// export default function BookPackageScreen() {
//   const [address, setAddress] = useState("");
//   const [homeCollection, setHomeCollection] = useState(true);

//   return (
//     <ScrollView
//       style={{
//         flex: 1,
//         backgroundColor: "#f5f5f5",
//         padding: 20,
//       }}
//     >
//       <Text
//         style={{
//           fontSize: 28,
//           fontWeight: "bold",
//           marginBottom: 20,
//         }}
//       >
//         📦 Book Package
//       </Text>

//       <Text
//         style={{
//           fontSize: 22,
//           fontWeight: "bold",
//           marginBottom: 10,
//         }}
//       >
//         Basic Health Checkup
//       </Text>

//       <Text style={{ marginBottom: 5 }}>
//         💰 Price: ₹799
//       </Text>

//       <Text
//         style={{
//           fontSize: 18,
//           fontWeight: "bold",
//           marginTop: 20,
//           marginBottom: 10,
//         }}
//       >
//         Collection Method
//       </Text>

//       <TouchableOpacity
//         onPress={() => setHomeCollection(true)}
//         style={{
//           backgroundColor: homeCollection ? "#e53935" : "#ffffff",
//           padding: 15,
//           borderRadius: 10,
//           marginBottom: 10,
//         }}
//       >
//         <Text
//           style={{
//             color: homeCollection ? "#ffffff" : "#000000",
//             fontWeight: "bold",
//           }}
//         >
//           🏠 Home Collection
//         </Text>
//       </TouchableOpacity>

//       <TouchableOpacity
//         onPress={() => setHomeCollection(false)}
//         style={{
//           backgroundColor: !homeCollection ? "#e53935" : "#ffffff",
//           padding: 15,
//           borderRadius: 10,
//           marginBottom: 20,
//         }}
//       >
//         <Text
//           style={{
//             color: !homeCollection ? "#ffffff" : "#000000",
//             fontWeight: "bold",
//           }}
//         >
//           🏥 Visit Lab
//         </Text>
//       </TouchableOpacity>

//       {homeCollection && (
//         <>
//           <Text
//             style={{
//               fontWeight: "bold",
//               marginBottom: 8,
//             }}
//           >
//             📍 Address
//           </Text>

//           <TextInput
//             placeholder="Enter your address"
//             value={address}
//             onChangeText={setAddress}
//             style={{
//               backgroundColor: "#fff",
//               padding: 15,
//               borderRadius: 10,
//               marginBottom: 20,
//             }}
//           />
//         </>
//       )}

//       <TouchableOpacity
//         style={{
//           backgroundColor: "#e53935",
//           padding: 15,
//           borderRadius: 12,
//           alignItems: "center",
//         }}
//         onPress={() => {
//           if (homeCollection && !address.trim()) {
//             Alert.alert(
//               "Address Required",
//               "Please enter your address."
//             );
//             return;
//           }

//           Alert.alert(
//             "Booking Confirmed",
//             "Package booked successfully"
//           );

//           router.push("/my-reports");
//         }}
//       >
//         <Text
//           style={{
//             color: "#fff",
//             fontSize: 18,
//             fontWeight: "bold",
//           }}
//         >
//           Confirm Package Booking
//         </Text>
//       </TouchableOpacity>
//     </ScrollView>
//   );
// } 



import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
} from "react-native";

export default function BookPackageScreen() {
  const [address, setAddress] = useState("");
  const [homeCollection, setHomeCollection] = useState(true);

  const finalPrice = homeCollection ? 899 : 799;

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
          fontSize: 28,
          fontWeight: "bold",
          marginBottom: 20,
        }}
      >
        📦 Book Package
      </Text>

      <Text
        style={{
          fontSize: 22,
          fontWeight: "bold",
          marginBottom: 10,
        }}
      >
        Basic Health Checkup
      </Text>

      <Text style={{ marginBottom: 5 }}>
        💰 Visit Lab Price: ₹799
      </Text>

      <Text
        style={{
          marginBottom: 10,
          color: "#e53935",
          fontWeight: "bold",
        }}
      >
        🏠 Home Collection Price: ₹899
      </Text>

      <Text
        style={{
          fontSize: 18,
          fontWeight: "bold",
          marginBottom: 20,
        }}
      >
        Final Price: ₹{finalPrice}
      </Text>

      <Text
        style={{
          fontSize: 18,
          fontWeight: "bold",
          marginBottom: 10,
        }}
      >
        Collection Method
      </Text>

      <TouchableOpacity
        onPress={() => setHomeCollection(true)}
        style={{
          backgroundColor: homeCollection ? "#e53935" : "#ffffff",
          padding: 15,
          borderRadius: 10,
          marginBottom: 10,
        }}
      >
        <Text
          style={{
            color: homeCollection ? "#ffffff" : "#000000",
            fontWeight: "bold",
          }}
        >
          🏠 Home Collection
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => setHomeCollection(false)}
        style={{
          backgroundColor: !homeCollection ? "#e53935" : "#ffffff",
          padding: 15,
          borderRadius: 10,
          marginBottom: 20,
        }}
      >
        <Text
          style={{
            color: !homeCollection ? "#ffffff" : "#000000",
            fontWeight: "bold",
          }}
        >
          🏥 Visit Lab
        </Text>
      </TouchableOpacity>

      {homeCollection && (
        <>
          <Text
            style={{
              fontWeight: "bold",
              marginBottom: 8,
            }}
          >
            📍 Address
          </Text>

          <TextInput
            placeholder="Enter your address"
            value={address}
            onChangeText={setAddress}
            style={{
              backgroundColor: "#fff",
              padding: 15,
              borderRadius: 10,
              marginBottom: 20,
            }}
          />
        </>
      )}

      <TouchableOpacity
        style={{
          backgroundColor: "#e53935",
          padding: 15,
          borderRadius: 12,
          alignItems: "center",
        }}
        onPress={() => {
          if (homeCollection && !address.trim()) {
            Alert.alert(
              "Address Required",
              "Please enter your address."
            );
            return;
          }

          Alert.alert(
            "Booking Confirmed",
            "Package booked successfully"
          );

          router.push({
            pathname: "/my-reports",
            params: {
              type: "package",
              packageName: "Basic Health Checkup",
            },
          });
        }}
      >
        <Text
          style={{
            color: "#fff",
            fontSize: 18,
            fontWeight: "bold",
          }}
        >
          Confirm Package Booking
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}