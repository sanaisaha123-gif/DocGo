import { router } from "expo-router";
import React, { useState } from "react";
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { StatusBar } from "expo-status-bar";
import { Dropdown } from "react-native-element-dropdown";
import { useDoctorRegistration } from "../context/DoctorRegistrationContext";

interface PracticeLocation {
  practiceType: string;

  practiceName: string;

  state: string;

  city: string;

  pincode: string;

  address: string;

  consultationFee: string;

  consultationMode: string;

  consultationLink: string;

  serviceRadius: string;
}

export default function Step2() {
  const { setDoctorData } = useDoctorRegistration();
  const [locations, setLocations] = useState<PracticeLocation[]>([
  {
    practiceType: "",
    practiceName: "",
    state: "",
    city: "",
    pincode: "",
    address: "",
    consultationFee: "",
    consultationMode: "",
    consultationLink: "",
    serviceRadius: "",
  },
]);

  const locationTypes = [
    { label: "Hospital OPD", value: "Hospital OPD" },
    { label: "Private Chamber", value: "Private Chamber" },
    { label: "Clinic", value: "Clinic" },
    { label: "Nursing Home", value: "Nursing Home" },
    { label: "Pharmacy Chamber", value: "Pharmacy Chamber" },
    { label: "Online Consultation", value: "Online Consultation" },
    { label: "Home Visit", value: "Home Visit" },
  ];
  const consultationModes = [
  { label: "DocGo Video Call", value: "DocGo Video Call" },
  { label: "Google Meet", value: "Google Meet" },
  { label: "Zoom", value: "Zoom" },
  { label: "WhatsApp Video", value: "WhatsApp Video" },
  { label: "Microsoft Teams", value: "Microsoft Teams" },
  { label: "Phone Call", value: "Phone Call" },
  { label: "Other", value: "Other" },
];
const indianStates = [
  { label: "Andhra Pradesh", value: "Andhra Pradesh" },
  { label: "Arunachal Pradesh", value: "Arunachal Pradesh" },
  { label: "Assam", value: "Assam" },
  { label: "Bihar", value: "Bihar" },
  { label: "Chhattisgarh", value: "Chhattisgarh" },
  { label: "Goa", value: "Goa" },
  { label: "Gujarat", value: "Gujarat" },
  { label: "Haryana", value: "Haryana" },
  { label: "Himachal Pradesh", value: "Himachal Pradesh" },
  { label: "Jharkhand", value: "Jharkhand" },
  { label: "Karnataka", value: "Karnataka" },
  { label: "Kerala", value: "Kerala" },
  { label: "Madhya Pradesh", value: "Madhya Pradesh" },
  { label: "Maharashtra", value: "Maharashtra" },
  { label: "Manipur", value: "Manipur" },
  { label: "Meghalaya", value: "Meghalaya" },
  { label: "Mizoram", value: "Mizoram" },
  { label: "Nagaland", value: "Nagaland" },
  { label: "Odisha", value: "Odisha" },
  { label: "Punjab", value: "Punjab" },
  { label: "Rajasthan", value: "Rajasthan" },
  { label: "Sikkim", value: "Sikkim" },
  { label: "Tamil Nadu", value: "Tamil Nadu" },
  { label: "Telangana", value: "Telangana" },
  { label: "Tripura", value: "Tripura" },
  { label: "Uttar Pradesh", value: "Uttar Pradesh" },
  { label: "Uttarakhand", value: "Uttarakhand" },
  { label: "West Bengal", value: "West Bengal" },
  { label: "Delhi", value: "Delhi" },
  { label: "Jammu & Kashmir", value: "Jammu & Kashmir" },
  { label: "Ladakh", value: "Ladakh" },
  { label: "Chandigarh", value: "Chandigarh" },
  { label: "Puducherry", value: "Puducherry" },
  {
    label: "Andaman & Nicobar Islands",
    value: "Andaman & Nicobar Islands",
  },
  {
    label: "Dadra & Nagar Haveli and Daman & Diu",
    value: "Dadra & Nagar Haveli and Daman & Diu",
  },
  { label: "Lakshadweep", value: "Lakshadweep" },
];

const citiesByState: Record<string, { label: string; value: string }[]> = {
  "West Bengal": [
    { label: "Kolkata", value: "Kolkata" },
    { label: "Howrah", value: "Howrah" },
    { label: "Durgapur", value: "Durgapur" },
    { label: "Asansol", value: "Asansol" },
    { label: "Siliguri", value: "Siliguri" },
    { label: "Bardhaman", value: "Bardhaman" },
  ],

  Bihar: [
    { label: "Patna", value: "Patna" },
    { label: "Gaya", value: "Gaya" },
    { label: "Muzaffarpur", value: "Muzaffarpur" },
  ],

  Jharkhand: [
    { label: "Ranchi", value: "Ranchi" },
    { label: "Dhanbad", value: "Dhanbad" },
    { label: "Jamshedpur", value: "Jamshedpur" },
  ],

  Odisha: [
    { label: "Bhubaneswar", value: "Bhubaneswar" },
    { label: "Cuttack", value: "Cuttack" },
  ],
};

  const isOnline = (type: string) => type === "Online Consultation";
  const isHomeVisit = (type: string) => type === "Home Visit";

  

  const getPracticeLabel = (type: string) => {
  switch (type) {
    case "Hospital OPD":
      return "Hospital Name";

    case "Clinic":
      return "Clinic Name";

    case "Nursing Home":
      return "Nursing Home Name";

    case "Private Chamber":
      return "Chamber Name";

    case "Pharmacy Chamber":
      return "Pharmacy Name";

    default:
      return "Practice Name";
  }
};
  const updateLocation = (
  index: number,
  key: keyof PracticeLocation,
  value: string
) => {
  const updated = [...locations];
  updated[index][key] = value;
  setLocations(updated);
};

const addLocation = () => {
  setLocations([
    ...locations,
    {
      practiceType: "",

      practiceName: "",

      address: "",
      city: "",
      state: "",
      pincode: "",

      consultationFee: "",

      consultationMode: "",
      consultationLink: "",

      serviceRadius: "",
    },
  ]);
};

const removeLocation = (index: number) => {
  if (locations.length === 1) return;

  setLocations(locations.filter((_, i) => i !== index));
};

const handleContinue = () => {
  // Basic validation
  for (let i = 0; i < locations.length; i++) {
    const location = locations[i];

    if (!location.practiceType) {
      alert(`Please select Practice Type for Location ${i + 1}`);
      return;
    }

    // Online Consultation
    if (isOnline(location.practiceType)) {
      if (!location.consultationMode) {
        alert(`Please select Consultation Platform for Location ${i + 1}`);
        return;
      }

      if (!location.consultationLink.trim()) {
        alert(`Please enter Meeting Link for Location ${i + 1}`);
        return;
      }
    }

    // Normal practice locations
    if (!isOnline(location.practiceType) && !isHomeVisit(location.practiceType)) {
      if (!location.practiceName.trim()) {
        alert(`Please enter Practice Name for Location ${i + 1}`);
        return;
      }

      if (!location.state) {
        alert(`Please select State for Location ${i + 1}`);
        return;
      }

      if (!location.city.trim()) {
        alert(`Please enter City for Location ${i + 1}`);
        return;
      }

      if (!/^\d{6}$/.test(location.pincode)) {
        alert(`Please enter a valid 6-digit Pincode for Location ${i + 1}`);
        return;
      }

      if (!location.address.trim()) {
        alert(`Please enter Complete Address for Location ${i + 1}`);
        return;
      }
    }

    // Home Visit
    if (isHomeVisit(location.practiceType)) {
      if (!location.serviceRadius) {
        alert(`Please select Service Radius for Location ${i + 1}`);
        return;
      }
    }

    // Consultation fee
    if (!location.consultationFee.trim()) {
      alert(`Please enter Consultation Fee for Location ${i + 1}`);
      return;
    }
  }

// Save Step 2 data into DoctorRegistrationContext
setDoctorData((current) => ({
  ...current,
  locations,
}));

// Go to Step 3
router.push("/doctor-registration/step3");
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
      }}
    >
      🏥 Practice Locations
    </Text>

    <Text
      style={{
        color: "gray",
        marginBottom: 25,
      }}
    >
      Step 2 of 3
    </Text>

    {locations.map((location, index) => {
      return (
        <View
          key={index}
          style={{
            backgroundColor: "#FFF",
            borderRadius: 18,
            padding: 18,
            marginBottom: 25,
            elevation: 2,
          }}
        >
          <Text
            style={{
              fontSize: 22,
              fontWeight: "bold",
              marginBottom: 20,
            }}
          >
            {location.practiceType || "Practice Location"} {index + 1}
          </Text>

          {/* PRACTICE TYPE */}

          <Text style={labelStyle}>Practice Type</Text>

          <Dropdown
            style={inputStyle}
            data={locationTypes}
            labelField="label"
            valueField="value"
            placeholder="Select Practice Type"
            value={location.practiceType}
            onChange={(item) => {
              updateLocation(index, "practiceType", item.value);

              // Clear fields when practice type changes
              updateLocation(index, "practiceName", "");
              updateLocation(index, "state", "");
              updateLocation(index, "city", "");
              updateLocation(index, "pincode", "");
              updateLocation(index, "address", "");
              updateLocation(index, "consultationMode", "");
              updateLocation(index, "consultationLink", "");
              updateLocation(index, "serviceRadius", "");
            }}
          />

          {/* NORMAL PRACTICE */}

          {!isOnline(location.practiceType) &&
            !isHomeVisit(location.practiceType) && (
              <>
                <Text style={labelStyle}>
                  {getPracticeLabel(location.practiceType)}
                </Text>

                <TextInput
                  style={inputStyle}
                  placeholder={getPracticeLabel(location.practiceType)}
                  value={location.practiceName}
                  onChangeText={(text) =>
                    updateLocation(index, "practiceName", text)
                  }
                />

                {/* STATE */}

                <Text style={labelStyle}>State</Text>

                <Dropdown
                  style={inputStyle}
                  data={indianStates}
                  labelField="label"
                  valueField="value"
                  search
                  placeholder="Select State"
                  value={location.state}
                  onChange={(item) => {
                    updateLocation(index, "state", item.value);

                    // Clear city when state changes
                    updateLocation(index, "city", "");
                  }}
                />

                {/* CITY */}

                <Text style={labelStyle}>City</Text>

                <TextInput
                  style={inputStyle}
                  placeholder="Enter City"
                  value={location.city}
                  onChangeText={(text) =>
                    updateLocation(index, "city", text)
                  }
                />

                {/* PINCODE */}

                <Text style={labelStyle}>Pincode</Text>

                <TextInput
                  style={inputStyle}
                  keyboardType="number-pad"
                  maxLength={6}
                  placeholder="Enter 6-digit Pincode"
                  value={location.pincode}
                  onChangeText={(text) =>
                    updateLocation(
                      index,
                      "pincode",
                      text.replace(/[^0-9]/g, "").slice(0, 6)
                    )
                  }
                />

                {/* ADDRESS */}

                <Text style={labelStyle}>Complete Address</Text>

                <TextInput
                  style={[
                    inputStyle,
                    {
                      height: 90,
                      textAlignVertical: "top",
                      paddingTop: 15,
                    },
                  ]}
                  multiline
                  placeholder="House No, Road, Landmark"
                  value={location.address}
                  onChangeText={(text) =>
                    updateLocation(index, "address", text)
                  }
                />
              </>
            )}

          {/* ONLINE CONSULTATION */}

          {isOnline(location.practiceType) && (
            <>
              <Text style={labelStyle}>
                Consultation Platform
              </Text>

              <Dropdown
                style={inputStyle}
                data={consultationModes}
                labelField="label"
                valueField="value"
                placeholder="Select Platform"
                value={location.consultationMode}
                onChange={(item) =>
                  updateLocation(
                    index,
                    "consultationMode",
                    item.value
                  )
                }
              />

              <Text style={labelStyle}>
                Meeting Link
              </Text>

              <TextInput
                style={inputStyle}
                placeholder="https://..."
                value={location.consultationLink}
                onChangeText={(text) =>
                  updateLocation(
                    index,
                    "consultationLink",
                    text
                  )
                }
              />
            </>
          )}

          {/* CONSULTATION FEE */}

          <Text style={labelStyle}>
            Consultation Fee (₹)
          </Text>

          <TextInput
            style={inputStyle}
            keyboardType="number-pad"
            placeholder="Enter Consultation Fee"
            value={location.consultationFee}
            onChangeText={(text) =>
              updateLocation(
                index,
                "consultationFee",
                text.replace(/[^0-9]/g, "")
              )
            }
          />

          {/* HOME VISIT */}

          {isHomeVisit(location.practiceType) && (
            <>
              <Text style={labelStyle}>
                Service Radius
              </Text>

              <Dropdown
                style={inputStyle}
                data={[
                  { label: "1 KM", value: "1" },
                  { label: "2 KM", value: "2" },
                  { label: "3 KM", value: "3" },
                  { label: "5 KM", value: "5" },
                  { label: "10 KM", value: "10" },
                  { label: "15 KM", value: "15" },
                  { label: "20 KM", value: "20" },
                ]}
                labelField="label"
                valueField="value"
                placeholder="Select Service Radius"
                value={location.serviceRadius}
                onChange={(item) =>
                  updateLocation(
                    index,
                    "serviceRadius",
                    item.value
                  )
                }
              />
            </>
          )}

          {/* REMOVE LOCATION */}

          {locations.length > 1 && (
            <TouchableOpacity
              onPress={() => removeLocation(index)}
              style={{
                backgroundColor: "#E53935",
                paddingVertical: 12,
                borderRadius: 10,
                marginTop: 10,
              }}
            >
              <Text
                style={{
                  color: "#FFF",
                  textAlign: "center",
                  fontWeight: "bold",
                }}
              >
                Remove This Location
              </Text>
            </TouchableOpacity>
          )}
        </View>
      );
    })}

    {/* ADD ANOTHER LOCATION */}

    <TouchableOpacity
      onPress={addLocation}
      style={{
        backgroundColor: "#0A84FF",
        paddingVertical: 18,
        borderRadius: 14,
        alignItems: "center",
        marginBottom: 20,
      }}
    >
      <Text
        style={{
          color: "#FFF",
          fontWeight: "bold",
          fontSize: 18,
        }}
      >
        + Add Another Practice Location
      </Text>
    </TouchableOpacity>

    {/* CONTINUE */}

    <TouchableOpacity
      onPress={handleContinue}
      style={{
        backgroundColor: "#E53935",
        paddingVertical: 18,
        borderRadius: 14,
        alignItems: "center",
        marginBottom: 40,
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

    <StatusBar style="dark" />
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
  marginBottom: 18,
};

const labelStyle = {
  fontSize: 16,
  fontWeight: "600" as const,
  marginBottom: 8,
};

