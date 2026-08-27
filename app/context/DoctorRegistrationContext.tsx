import React, {
  createContext,
  ReactNode,
  useContext,
  useState,
} from "react";
export interface PracticeLocation {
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

export interface DoctorRegistrationData {
  name: string;
  mobile: string;
  email: string;
  gender: string;

  medicalSystem: string;

  selectedQualifications: string[];
  selectedSpecializations: string[];

  registrationNumber: string;
  experience: string;

  locations: PracticeLocation[];

  registrationDocument: string;
  agreedToTerms: boolean;
}

interface DoctorRegistrationContextType {
  doctorData: DoctorRegistrationData;

  setDoctorData: React.Dispatch<
    React.SetStateAction<DoctorRegistrationData>
  >;
}

const initialDoctorData: DoctorRegistrationData = {
  name: "",
  mobile: "",
  email: "",
  gender: "",

  medicalSystem: "",

  selectedQualifications: [],
  selectedSpecializations: [],

  registrationNumber: "",
  experience: "",

  locations: [],
  registrationDocument: "",
  agreedToTerms: false,
};

const DoctorRegistrationContext =
  createContext<DoctorRegistrationContextType | undefined>(
    undefined
  );

export function DoctorRegistrationProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [doctorData, setDoctorData] =
    useState<DoctorRegistrationData>(initialDoctorData);

  return (
    <DoctorRegistrationContext.Provider
      value={{
        doctorData,
        setDoctorData,
      }}
    >
      {children}
    </DoctorRegistrationContext.Provider>
  );
}

export function useDoctorRegistration() {
  const context = useContext(DoctorRegistrationContext);

  if (!context) {
    throw new Error(
      "useDoctorRegistration must be used inside DoctorRegistrationProvider"
    );
  }

  return context;
}