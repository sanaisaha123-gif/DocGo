// import { router, useLocalSearchParams } from "expo-router";
// import { useState } from "react";
// import {
//   Alert,
//   ScrollView,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from "react-native";
// import { tests } from "../data/tests";

// export default function BookTestScreen() {
//   const params = useLocalSearchParams();

//   const id = Array.isArray(params.id) ? params.id[0] : params.id;

//   const test = tests.find((item) => item.id === String(id));

//   const [address, setAddress] = useState("");
//   const [homeCollection, setHomeCollection] = useState(
//     test?.homeCollection ?? false
//   );

//   const finalPrice = homeCollection
//   ? test.price + 100
//   : test.price;

//   if (!test) {
//     return (
//       <View
//         style={{
//           flex: 1,
//           justifyContent: "center",
//           alignItems: "center",
//         }}
//       >
//         <Text style={{ fontSize: 24, fontWeight: "bold" }}>
//           Test Not Found
//         </Text>
//       </View>
//     );
//   }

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
//         🧪 Book Lab Test
//       </Text>

//       <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 10 }}>
//         {test.name}
//       </Text>

//       <Text style={{ fontSize: 17, marginBottom: 8 }}>
//         🏥 Lab: {test.lab}
//       </Text>

//       <Text style={{ fontSize: 17, marginBottom: 5 }}>
//         💰 Visit Lab Price: ₹{test.price}
//       </Text>

//       <Text
//         style={{
//         fontSize: 17,
//         marginBottom: 15,
//         color: "#e53935",
//         fontWeight: "bold",
//         }}
//       >
//         🏠 Home Collection Price: ₹{test.price + 100}
//       </Text>

//       <Text style={{ fontSize: 17, marginBottom: 20 }}>
//         ⏰ Report Time: {test.reportTime}
//       </Text>

//       <Text
//         style={{
//           fontSize: 18,
//           fontWeight: "bold",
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
//             📍 Collection Address
//           </Text>

//           <TextInput
//             placeholder="Enter your address"
//             value={address}
//             onChangeText={setAddress}
//             style={{
//               backgroundColor: "#ffffff",
//               borderRadius: 10,
//               padding: 15,
//               marginBottom: 20,
//             }}
//           />
//         </>
//       )}

//       <TouchableOpacity
//         style={{
//           backgroundColor: "#e53935",
//           padding: 16,
//           borderRadius: 12,
//           alignItems: "center",
//           marginTop: 20,
//         }}
//         onPress={() => {
//           if (homeCollection && address.trim() === "") {
//             Alert.alert(
//               "Address Required",
//               "Please enter your collection address."
//             );
//             return;
//           }

//           Alert.alert(
//             "Booking Confirmed",
//             `${test.name} booked successfully`
//           );

//           router.push({
//             pathname: "/my-reports",
//             params: {
//               id: test.id,
//             },
//           });
//         }}
//       >
//         <Text
//           style={{
//             color: "#ffffff",
//             fontSize: 18,
//             fontWeight: "bold",
//           }}
//         >
//           Confirm Booking
//         </Text>
//       </TouchableOpacity>
//     </ScrollView>
//   );
// }




import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  Alert,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { tests } from "../data/tests";

export default function BookTestScreen() {
  const params = useLocalSearchParams();

  const id = Array.isArray(params.id) ? params.id[0] : params.id;

  const test = tests.find((item) => item.id === String(id));

  const [address, setAddress] = useState("");
  const [homeCollection, setHomeCollection] = useState(
    test?.homeCollection ?? false
  );

  if (!test) {
    return (
      <View
        style={{
          flex: 1,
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
          Test Not Found
        </Text>
      </View>
    );
  }

  const finalPrice = homeCollection
    ? test.price + 100
    : test.price;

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
        🧪 Book Lab Test
      </Text>

      <Text
        style={{
          fontSize: 20,
          fontWeight: "bold",
          marginBottom: 10,
        }}
      >
        {test.name}
      </Text>

      <Text
        style={{
          fontSize: 17,
          marginBottom: 8,
        }}
      >
        🏥 Lab: {test.lab}
      </Text>

      <Text
        style={{
          fontSize: 17,
          marginBottom: 5,
        }}
      >
        💰 Visit Lab Price: ₹{test.price}
      </Text>

      <Text
        style={{
          fontSize: 17,
          marginBottom: 10,
          color: "#e53935",
          fontWeight: "bold",
        }}
      >
        🏠 Home Collection Price: ₹{test.price + 100}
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
          fontSize: 17,
          marginBottom: 20,
        }}
      >
        ⏰ Report Time: {test.reportTime}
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
            📍 Collection Address
          </Text>

          <TextInput
            placeholder="Enter your address"
            value={address}
            onChangeText={setAddress}
            style={{
              backgroundColor: "#ffffff",
              borderRadius: 10,
              padding: 15,
              marginBottom: 20,
            }}
          />
        </>
      )}

      <TouchableOpacity
        style={{
          backgroundColor: "#e53935",
          padding: 16,
          borderRadius: 12,
          alignItems: "center",
          marginTop: 20,
        }}
        onPress={() => {
          if (homeCollection && address.trim() === "") {
            Alert.alert(
              "Address Required",
              "Please enter your collection address."
            );
            return;
          }

          Alert.alert(
            "Booking Confirmed",
            `${test.name} booked successfully`
          );

          router.push({
            pathname: "/my-reports",
            params: {
              id: test.id,
            },
          });
        }}
      >
        <Text
          style={{
            color: "#ffffff",
            fontSize: 18,
            fontWeight: "bold",
          }}
        >
          Confirm Booking
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

