import React, { createContext, useContext, useState } from "react";

type AppointmentData = {
  doctorId?: string;
  doctorName?: string;
  doctorSpecialty?: string;

  mode?: string;

  date?: string;
  time?: string;

  appointmentFor?: string;

  patientName?: string;
  patientAge?: string;
  patientGender?: string;
  patientRelation?: string;

  token?: string;
};

type AppointmentContextType = {
  appointment: AppointmentData;

  setAppointment: React.Dispatch<
    React.SetStateAction<AppointmentData>
  >;
};

const AppointmentContext =
  createContext<AppointmentContextType | null>(null);

export function AppointmentProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [appointment, setAppointment] =
    useState<AppointmentData>({});

  return (
    <AppointmentContext.Provider
      value={{
        appointment,
        setAppointment,
      }}
    >
      {children}
    </AppointmentContext.Provider>
  );
}

export function useAppointment() {
  const context = useContext(AppointmentContext);

  if (!context) {
    throw new Error(
      "useAppointment must be used inside AppointmentProvider"
    );
  }

  return context;
}