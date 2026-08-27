import DateTimePicker from "@react-native-community/datetimepicker";
import { router } from "expo-router";
import { useState } from "react";
import {
  Alert, Keyboard, Modal, Pressable, Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View
} from "react-native";
import { useUser } from "./context/UserContext";

export default function ProfileSetupScreen() {
  const { user, setUser } = useUser();
  const [name, setName] = useState("");
  const [gender, setGender] = useState("");
  const [showGenderModal, setShowGenderModal] = useState(false);

  const [dob, setDob] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
    <View
      style={{
        flex: 1,
        backgroundColor: "white",
        padding: 20,
        justifyContent: "center",
      }}
    >
      <Text
        style={{
          fontSize: 28,
          fontWeight: "bold",
          textAlign: "center",
          marginBottom: 30,
        }}
      >
        Complete Your Profile
      </Text>

<TextInput
  placeholder="Enter your full name"
  value={name}
  onChangeText={setName}
  autoCapitalize="words"
  autoCorrect={false}
  maxLength={50}
  style={{
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    marginBottom: 20,
  }}
/>
<Text
  style={{
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
  }}
>
  Gender
</Text>

<TouchableOpacity
  onPress={() => setShowGenderModal(true)}
  style={{
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    backgroundColor: "white",
  }}
>
  <View
  style={{
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  }}
>
  <Text
    style={{
      fontSize: 16,
      color: gender ? "#000" : "#888",
    }}
  >
    {gender || "Select Gender"}
  </Text>

  <Text
    style={{
      fontSize: 18,
      color: "#888",
    }}
  >
    ▼
  </Text>
</View>

</TouchableOpacity>
  
    
<Text
  style={{
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 10,
  }}
>
  Date of Birth
</Text>

<TouchableOpacity
  onPress={() => setShowDatePicker(true)}
  style={{
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    padding: 15,
    marginBottom: 25,
  }}
>
  <Text
    style={{
      fontSize: 16,
      color: dob ? "black" : "gray",
    }}
  >
    {dob
      ? dob.toLocaleDateString("en-GB")
      : "Select Date of Birth"}
  </Text>
</TouchableOpacity>

{showDatePicker && (
  <DateTimePicker
    value={dob || new Date(2000, 0, 1)}
    mode="date"
    display="spinner"
    maximumDate={new Date()}
    minimumDate={new Date(1900, 0, 1)}
    onChange={(event, selectedDate) => {
      setShowDatePicker(false);

      if (selectedDate) {
        setDob(selectedDate);
      }
    }}
  />
)}

<Modal
  visible={showGenderModal}
  transparent
  animationType="fade"
>
  <Pressable
    style={{
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.4)",
      justifyContent: "flex-end",
    }}
    onPress={() => setShowGenderModal(false)}
  >
    <Pressable
      style={{
        backgroundColor: "white",
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,
        padding: 25,
      }}
    >
      <Text
        style={{
          fontSize: 20,
          fontWeight: "bold",
          marginBottom: 20,
        }}
      >
        Select Gender
      </Text>

      {["Male", "Female", "Other"].map((item) => (
        <TouchableOpacity
          key={item}
          onPress={() => {
            setGender(item);
            setShowGenderModal(false);
          }}
          style={{
            paddingVertical: 20,
            borderBottomWidth: 1,
            borderBottomColor: "#EEEEEE",
          }}
        >
<View
  style={{
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  }}
>
  <Text
    style={{
      fontSize: 18,
      color: "#222",
    }}
  >
    {item}
  </Text>

  {gender === item && (
    <Text
      style={{
        color: "#E53935",
        fontSize: 20,
        fontWeight: "bold",
      }}
    >
      ✓
    </Text>
  )}
</View>
        </TouchableOpacity>
      ))}
    </Pressable>
  </Pressable>
</Modal>

      <TouchableOpacity
        onPress={() => {
          if (!/^[A-Za-z ]+$/.test(name)) {
            Alert.alert(
              "Invalid Name",
              "Name should contain letters only"
            );
            return;
          }

          if (!gender) {
            Alert.alert(
              "Select Gender",
              "Please choose your gender."
            );
            return;
          }

          if (!dob) {
            Alert.alert(
              "Select Date",
              "Please select your Date of Birth."
            );
            return;
          }

          setUser({
            ...user,
            name,
            gender,
            age: dob.toLocaleDateString("en-GB"),
            currentRole: "patient",
          });

          router.replace("/(tabs)");
        }}
        style={{
          backgroundColor: "red",
          padding: 15,
          borderRadius: 10,
          alignItems: "center",
        }}
      >
        <Text
          style={{
            color: "white",
            fontSize: 18,
            fontWeight: "bold",
          }}
        >
          Continue
        </Text>
      </TouchableOpacity>

    </View>
  </TouchableWithoutFeedback>
);
}
      
    