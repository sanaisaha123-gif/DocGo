import { router } from "expo-router";
import { useState } from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Dropdown, MultiSelect } from "react-native-element-dropdown";
import {
  medicalSystems,
  qualifications,
} from "../data/qualifications";

import { useDoctorRegistration } from "../context/DoctorRegistrationContext";
import { specializations } from "../data/specializations";
interface QualificationItem {
  qualification: string;
  specialization: string;
}

export default function Step1() {
  const { doctorData, setDoctorData } = useDoctorRegistration();
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState("");
  const [medicalSystem, setMedicalSystem] = useState("");

const [selectedQualifications, setSelectedQualifications] = useState<string[]>([]);

const [selectedSpecializations, setSelectedSpecializations] = useState<string[]>([]);

const [registrationNumber, setRegistrationNumber] = useState("");
const [experience, setExperience] = useState("");
const medicalSystemData = medicalSystems.map((item) => ({
  label: item,
  value: item,
}));

  const validateName = (text: string) => {
    const cleaned = text.replace(/[^a-zA-Z\s]/g, "");
    setName(cleaned);
  };

  const validateMobile = (text: string) => {
    const cleaned = text.replace(/[^0-9]/g, "").slice(0, 10);
    setMobile(cleaned);
  };

  const validateEmail = (text: string) => {
    setEmail(text.trim());
  };

  const handleContinue = () => {
  if (!name.trim()) {
    alert("Please enter your full name");
    return;
  }

  if (mobile.length !== 10) {
    alert("Enter a valid mobile number");
    return;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    alert("Enter a valid email");
    return;
  }

  if (!gender) {
    alert("Please select gender");
    return;
  }

  if (!medicalSystem) {
    alert("Please select Medical System");
    return;
  }

  if (selectedQualifications.length === 0) {
    alert("Please select at least one qualification");
    return;
  }

if (selectedSpecializations.length === 0) {
  alert("Please select at least one specialization");
  return;
}

  if (!registrationNumber.trim()) {
    alert("Enter Medical Registration Number");
    return;
  }

  if (!experience.trim()) {
    alert("Enter your experience");
    return;
  }

setDoctorData({
  ...doctorData,
  name,
  mobile,
  email,
  gender,
  medicalSystem,
  selectedQualifications,
  selectedSpecializations,
  registrationNumber,
  experience,
});

  router.push("/doctor-registration/step2");
};

const renderChips = (
  items: string[],
  setItems: (items: string[]) => void
) => {
  if (items.length === 0) return null;
  return (
    <View
      style={{
        flexDirection: "row",
        flexWrap: "wrap",
        marginTop: 10,
        marginBottom: 18,
      }}
    >
      {items.map((item) => (
        <TouchableOpacity
          key={item}
          activeOpacity={0.8}
          onPress={() => {
            setItems(items.filter((i) => i !== item));
          }}
          style={{
            flexDirection: "row",
            alignItems: "center",
            backgroundColor: "#E53935",
            borderRadius: 25,
            paddingVertical: 8,
            paddingHorizontal: 14,
            marginRight: 8,
            marginBottom: 8,
          }}
        >
          <Text
            style={{
              color: "#FFF",
              fontWeight: "600",
              fontSize: 14,
            }}
          >
            {item}
          </Text>

          <Text
            style={{
              color: "#FFF",
              fontWeight: "bold",
              marginLeft: 8,
              fontSize: 16,
            }}
          >
            ✕
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};
  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: "#F5F7FA",
      }}
      contentContainerStyle={{
        padding: 20,
      }}
    >
      <Text
        style={{
          fontSize: 30,
          fontWeight: "bold",
          marginBottom: 5,
        }}
      >
        👨‍⚕️ Doctor Registration
      </Text>

      <Text
        style={{
          color: "gray",
          marginBottom: 25,
        }}
      >
        Step 1 of 3
      </Text>

      <Text
        style={{
          fontSize: 16,
          fontWeight: "600",
          marginBottom: 8,
        }}
      >
        Full Name
      </Text>

      <TextInput
        placeholder="Enter your full name"
        value={name}
        onChangeText={validateName}
        style={inputStyle}
      />

      {name.length > 0 && !/^[A-Za-z ]+$/.test(name) && (
        <Text style={errorStyle}>
          Name can contain only letters.
        </Text>
      )}

      <Text
        style={{
          fontSize: 16,
          fontWeight: "600",
          marginBottom: 8,
        }}
      >
        Mobile Number
      </Text>

      <TextInput
        placeholder="Enter your mobile number"
        keyboardType="number-pad"
        value={mobile}
        onChangeText={validateMobile}
        style={inputStyle}
      />

      {mobile.length > 0 && mobile.length !== 10 && (
        <Text style={errorStyle}>
          Mobile number must contain exactly 10 digits.
        </Text>
      )}

      <Text
        style={{
          fontSize: 16,
          fontWeight: "600",
          marginBottom: 8,
        }}
      >
        Email
      </Text>

      <TextInput
        placeholder="doctor@email.com"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={validateEmail}
        style={inputStyle}
      />

      {email.length > 0 &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && (
          <Text style={errorStyle}>
            Enter a valid email address.
          </Text>
        )}

      <Text
        style={{
          fontSize: 16,
          fontWeight: "600",
          marginBottom: 10,
        }}
      >
        Gender
      </Text>

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginBottom: 25,
        }}
      >
        {["Male", "Female", "Other"].map((item) => (
          <TouchableOpacity
            key={item}
            onPress={() => setGender(item)}
            style={{
              flex: 1,
              marginHorizontal: 4,
              paddingVertical: 14,
              borderRadius: 12,
              alignItems: "center",
              backgroundColor:
                gender === item ? "#E53935" : "#FFF",
              borderWidth: 1,
              borderColor: "#E53935",
            }}
          >
            <Text
              style={{
                color:
                  gender === item ? "#FFF" : "#E53935",
                fontWeight: "700",
              }}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      
<Text
  style={{
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  }}
>
  Medical System
</Text>

<Dropdown
  style={inputStyle}
  data={medicalSystemData}
  labelField="label"
  valueField="value"
  placeholder="Select Medical System"
  value={medicalSystem}
  onChange={(item) => {
    setMedicalSystem(item.value);
    setSelectedQualifications([]);
    setSelectedSpecializations([]);
  }}
/>

<Text
  style={{
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  }}
>
  Qualification
</Text>

<MultiSelect
  style={inputStyle}
  data={
    medicalSystem
      ? (
          qualifications[
            medicalSystem as keyof typeof qualifications
          ] || []
        ).map((item: string) => ({
          label: item,
          value: item,
        }))
      : []
  }
  labelField="label"
  valueField="value"
  placeholder="Select Your Qualification(s)"
  value={selectedQualifications}
  onChange={(items: string[]) => {
    setSelectedQualifications(items);

    // Remove specializations that are no longer valid
    const validSpecializations = new Set(
      items.flatMap(
        (q) =>
          specializations[
            q as keyof typeof specializations
          ] || []
      )
    );

    setSelectedSpecializations((current) =>
      current.filter((specialization) =>
        validSpecializations.has(specialization)
      )
    );
  }}
/>

{renderChips(
  selectedQualifications,
  setSelectedQualifications
)}

<Text
  style={{
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  }}
>
  Specialization
</Text>

<MultiSelect
  style={inputStyle}
  disable={selectedQualifications.length === 0}
  data={
    selectedQualifications.length > 0
      ? Array.from(
          new Set(
            selectedQualifications.flatMap(
              (qualification) =>
                specializations[
                  qualification as keyof typeof specializations
                ] || []
            )
          )
        ).map((specialization) => ({
          label: specialization,
          value: specialization,
        }))
      : []
  }
  labelField="label"
  valueField="value"
  placeholder={
    selectedQualifications.length === 0
      ? "Select Qualification First"
      : "Select Specialization(s)"
  }
  value={selectedSpecializations}
  onChange={(items: string[]) => {
    setSelectedSpecializations(items);
  }}
/> 

{renderChips(
  selectedSpecializations,
  setSelectedSpecializations
)}

<Text
  style={{
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  }}
>
  Medical Registration Number
</Text>

<TextInput
  placeholder="Medical Council Registration Number *"
  value={registrationNumber}
  onChangeText={setRegistrationNumber}
  style={inputStyle}
/>

<Text
  style={{
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  }}
>
  Years of Clinical Experience *
</Text>

<TextInput
  placeholder="0"
  keyboardType="number-pad"
  value={experience}
  onChangeText={setExperience}
  style={inputStyle}
/>

<TouchableOpacity
  onPress={handleContinue}
  style={{
    backgroundColor: "#E53935",
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 20,
    marginBottom: 30,
  }}
>
  <Text
    style={{
      color: "#FFF",
      fontSize: 18,
      fontWeight: "bold",
    }}
  >
    Continue →
  </Text>
</TouchableOpacity>

</ScrollView>
);
}

const inputStyle = {
  backgroundColor: "#FFF",
  borderRadius: 14,
  borderWidth: 1,
  borderColor: "#DDD",
  paddingHorizontal: 15,
  height: 56,
  marginBottom: 16,
  fontSize: 16,
};

const errorStyle = {
  color: "#E53935",
  marginBottom: 10,
  fontSize: 13,
};