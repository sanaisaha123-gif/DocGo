import {
    addDoc,
    collection,
    serverTimestamp,
} from "firebase/firestore";

import { db } from "./firebase";

export const saveDoctorRegistration = async (doctorData: any) => {
  try {
    const doctorRef = await addDoc(
      collection(db, "doctors"),
      {
        ...doctorData,

        verificationStatus: "pending",

        createdAt: serverTimestamp(),

        updatedAt: serverTimestamp(),
      }
    );

    return doctorRef.id;
  } catch (error) {
    console.error("Error saving doctor registration:", error);

    throw error;
  }
};