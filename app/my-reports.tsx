// import { useLocalSearchParams } from "expo-router";
// import { ScrollView, Text, View } from "react-native";
// import { tests } from "../data/tests";

// export default function MyReportsScreen() {
//   const params = useLocalSearchParams();

//   const id = Array.isArray(params.id) ? params.id[0] : params.id;

//   const test = tests.find((item) => item.id === String(id));

//   if (!test) {
//     return (
//       <View
//         style={{
//           flex: 1,
//           justifyContent: "center",
//           alignItems: "center",
//         }}
//       >
//         <Text
//           style={{
//             fontSize: 24,
//             fontWeight: "bold",
//           }}
//         >
//           No Reports Found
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
//         📄 My Reports
//       </Text>

//       <View
//         style={{
//           backgroundColor: "#ffffff",
//           padding: 18,
//           borderRadius: 12,
//         }}
//       >
//         <Text
//           style={{
//             fontSize: 20,
//             fontWeight: "bold",
//           }}
//         >
//           {test.name}
//         </Text>

//         <Text
//           style={{
//             color: "gray",
//             marginTop: 5,
//           }}
//         >
//           🏥 {test.lab}
//         </Text>

//         <Text
//           style={{
//             marginTop: 5,
//             color: "orange",
//             fontWeight: "bold",
//           }}
//         >
//           Status: Processing
//         </Text>
//       </View>
//     </ScrollView>
//   );
// }


import { useLocalSearchParams } from "expo-router";
import { ScrollView, Text, View } from "react-native";
import { tests } from "../data/tests";

export default function MyReportsScreen() {
const params = useLocalSearchParams();

const type = Array.isArray(params.type)
? params.type[0]
: params.type;

const packageName = Array.isArray(params.packageName)
? params.packageName[0]
: params.packageName;

// PACKAGE REPORT
if (type === "package") {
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
📄 My Reports </Text>

    <View
      style={{
        backgroundColor: "#ffffff",
        padding: 18,
        borderRadius: 12,
      }}
    >
      <Text
        style={{
          fontSize: 20,
          fontWeight: "bold",
        }}
      >
        📦 {packageName}
      </Text>

      <Text
        style={{
          marginTop: 10,
          color: "gray",
        }}
      >
        Included Tests:
      </Text>

      <Text>• CBC Test</Text>
      <Text>• Blood Sugar Test</Text>
      <Text>• Urine Routine Test</Text>

      <Text
        style={{
          marginTop: 10,
          color: "orange",
          fontWeight: "bold",
        }}
      >
        Status: Processing
      </Text>
    </View>
  </ScrollView>
);


}

// SINGLE TEST REPORT
const id = Array.isArray(params.id)
? params.id[0]
: params.id;

const test = tests.find(
(item) => item.id === String(id)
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
No Reports Found </Text> </View>
);
}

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
📄 My Reports </Text>


  <View
    style={{
      backgroundColor: "#ffffff",
      padding: 18,
      borderRadius: 12,
    }}
  >
    <Text
      style={{
        fontSize: 20,
        fontWeight: "bold",
      }}
    >
      {test.name}
    </Text>

    <Text
      style={{
        color: "gray",
        marginTop: 5,
      }}
    >
      🏥 {test.lab}
    </Text>

    <Text
      style={{
        marginTop: 5,
        color: "orange",
        fontWeight: "bold",
      }}
    >
      Status: Processing
    </Text>
  </View>
</ScrollView>


);
}
