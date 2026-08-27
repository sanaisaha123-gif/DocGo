import React from "react";
import { useDoctorRegistration } from "../context/DoctorRegistrationContext";

import {
  addDoc,
  collection,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../../firebase/firebase";

import {
  Alert,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";

export default function Step3() {
  const { doctorData, setDoctorData } = useDoctorRegistration();

const handleSubmit = async () => {
  if (!doctorData.registrationDocument.trim()) {
    Alert.alert(
      "Registration Document",
      "Please enter your medical registration document details."
    );
    return;
  }

  if (!doctorData.agreedToTerms) {
    Alert.alert(
      "Confirmation Required",
      "Please confirm that the information provided is correct."
    );
    return;
  }

  try {
    // Save complete doctor registration to Firestore
    const docRef = await addDoc(
      collection(db, "doctorRegistrations"),
      {
        ...doctorData,
        status: "pending",
        createdAt: serverTimestamp(),
      }
    );

    console.log("Doctor registration saved with ID:", docRef.id);

    Alert.alert(
      "Registration Submitted",
      "Your doctor registration has been submitted successfully.",
      [
        {
          text: "OK",
          onPress: () => {
            router.replace("/");
          },
        },
      ]
    );
  } catch (error) {
    console.error("Error saving doctor registration:", error);

    Alert.alert(
      "Submission Failed",
      "Something went wrong while submitting your registration. Please try again."
    );
  }
};

  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: "#F5F7FA",
      }}
      contentContainerStyle={{
        padding: 20,
        paddingBottom: 50,
      }}
    >
      <StatusBar style="dark" />

      {/* HEADER */}

      <Text
        style={{
          fontSize: 30,
          fontWeight: "bold",
          marginBottom: 5,
        }}
      >
        ✅ Review & Verification
      </Text>

      <Text
        style={{
          color: "gray",
          marginBottom: 25,
        }}
      >
        Step 3 of 3
      </Text>

      {/* PERSONAL INFORMATION */}

      <View style={cardStyle}>
        <Text style={sectionTitle}>Personal Information</Text>

        <InfoRow label="Name" value={doctorData.name} />
        <InfoRow label="Mobile" value={doctorData.mobile} />
        <InfoRow label="Email" value={doctorData.email} />
        <InfoRow label="Gender" value={doctorData.gender} />
      </View>

      {/* PROFESSIONAL INFORMATION */}

      <View style={cardStyle}>
        <Text style={sectionTitle}>Professional Information</Text>

        <InfoRow
          label="Medical System"
          value={doctorData.medicalSystem}
        />

        <InfoRow
          label="Qualifications"
          value={
            doctorData.selectedQualifications.length > 0
              ? doctorData.selectedQualifications.join(", ")
              : "Not provided"
          }
        />

        <InfoRow
          label="Specializations"
          value={
            doctorData.selectedSpecializations.length > 0
              ? doctorData.selectedSpecializations.join(", ")
              : "Not provided"
          }
        />

        <InfoRow
          label="Registration Number"
          value={doctorData.registrationNumber}
        />

        <InfoRow
          label="Experience"
          value={doctorData.experience}
        />
      </View>

      {/* PRACTICE LOCATIONS */}

      <View style={cardStyle}>
        <Text style={sectionTitle}>Practice Locations</Text>

        {doctorData.locations.length === 0 ? (
          <Text style={emptyText}>
            No practice locations found.
          </Text>
        ) : (
          doctorData.locations.map((location, index) => (
            <View key={index} style={locationCard}>
              <Text style={locationTitle}>
                {location.practiceType || "Practice Location"}{" "}
                {index + 1}
              </Text>

              {!(
                location.practiceType === "Online Consultation"
              ) &&
                location.practiceType !== "Home Visit" && (
                  <>
                    <InfoRow
                      label="Practice Name"
                      value={location.practiceName}
                    />

                    <InfoRow
                      label="State"
                      value={location.state}
                    />

                    <InfoRow
                      label="City"
                      value={location.city}
                    />

                    <InfoRow
                      label="Pincode"
                      value={location.pincode}
                    />

                    <InfoRow
                      label="Address"
                      value={location.address}
                    />
                  </>
                )}

              {location.practiceType ===
                "Online Consultation" && (
                <>
                  <InfoRow
                    label="Platform"
                    value={location.consultationMode}
                  />

                  <InfoRow
                    label="Meeting Link"
                    value={location.consultationLink}
                  />
                </>
              )}

              {location.practiceType === "Home Visit" && (
                <InfoRow
                  label="Service Radius"
                  value={`${location.serviceRadius} KM`}
                />
              )}

              <InfoRow
                label="Consultation Fee"
                value={`₹${location.consultationFee}`}
              />
            </View>
          ))
        )}
      </View>

      {/* VERIFICATION */}

      <View style={cardStyle}>
        <Text style={sectionTitle}>Doctor Verification</Text>

        <Text style={descriptionText}>
          Please provide your medical registration document
          details. DocGo will use this information for doctor
          verification.
        </Text>

        <Text style={labelStyle}>
          Medical Registration Document *
        </Text>

        <TextInput
          style={[
            inputStyle,
            {
              height: 100,
              textAlignVertical: "top",
              paddingTop: 15,
            },
          ]}
          multiline
          placeholder="Enter registration document details"
          value={doctorData.registrationDocument}
          onChangeText={(text) =>
            setDoctorData((current) => ({
              ...current,
              registrationDocument: text,
            }))
          }
        />
      </View>

      {/* CONFIRMATION */}

      <View style={cardStyle}>
        <Text style={sectionTitle}>Confirmation</Text>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() =>
            setDoctorData((current) => ({
              ...current,
              agreedToTerms: !current.agreedToTerms,
            }))
          }
          style={{
            flexDirection: "row",
            alignItems: "flex-start",
          }}
        >
          <View
            style={{
              width: 24,
              height: 24,
              borderRadius: 6,
              borderWidth: 2,
              borderColor: doctorData.agreedToTerms
                ? "#E53935"
                : "#AAA",
              backgroundColor: doctorData.agreedToTerms
                ? "#E53935"
                : "#FFF",
              alignItems: "center",
              justifyContent: "center",
              marginRight: 12,
            }}
          >
            {doctorData.agreedToTerms && (
              <Text
                style={{
                  color: "#FFF",
                  fontWeight: "bold",
                }}
              >
                ✓
              </Text>
            )}
          </View>

          <Text
            style={{
              flex: 1,
              color: "#444",
              lineHeight: 21,
            }}
          >
            I confirm that all information provided by me is
            correct and that I am a qualified healthcare
            professional. I understand that DocGo may verify
            the information before approving my doctor profile.
          </Text>
        </TouchableOpacity>
      </View>

      {/* SUBMIT */}

      <TouchableOpacity
        onPress={handleSubmit}
        style={{
          backgroundColor: "#E53935",
          paddingVertical: 18,
          borderRadius: 14,
          alignItems: "center",
          marginTop: 10,
        }}
      >
        <Text
          style={{
            color: "#FFF",
            fontSize: 18,
            fontWeight: "bold",
          }}
        >
          Submit Registration
        </Text>
      </TouchableOpacity>

      {/* BACK */}

      <TouchableOpacity
        onPress={() => router.back()}
        style={{
          paddingVertical: 16,
          alignItems: "center",
          marginTop: 10,
        }}
      >
        <Text
          style={{
            color: "#E53935",
            fontSize: 16,
            fontWeight: "600",
          }}
        >
          ← Back to Practice Details
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

/* ---------------- STYLES ---------------- */

const cardStyle = {
  backgroundColor: "#FFF",
  borderRadius: 18,
  padding: 18,
  marginBottom: 20,
  elevation: 2,
};

const sectionTitle = {
  fontSize: 21,
  fontWeight: "bold" as const,
  marginBottom: 15,
};

const locationCard = {
  backgroundColor: "#F8F9FB",
  borderRadius: 14,
  padding: 15,
  marginBottom: 12,
};

const locationTitle = {
  fontSize: 18,
  fontWeight: "bold" as const,
  marginBottom: 12,
};

const descriptionText = {
  color: "#666",
  lineHeight: 22,
  marginBottom: 15,
};

const emptyText = {
  color: "#777",
};

const labelStyle = {
  fontSize: 16,
  fontWeight: "600" as const,
  marginBottom: 8,
};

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

/* ---------------- INFO ROW ---------------- */

function InfoRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <View
      style={{
        marginBottom: 10,
      }}
    >
      <Text
        style={{
          fontSize: 13,
          color: "#777",
          marginBottom: 2,
        }}
      >
        {label}
      </Text>

      <Text
        style={{
          fontSize: 16,
          color: "#222",
        }}
      >
        {value || "Not provided"}
      </Text>
    </View>
  );
}