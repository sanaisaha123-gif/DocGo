export interface Doctor {
  id: string;

  // Basic Information
  fullName: string;
  gender: "Male" | "Female" | "Other";
  dateOfBirth: string;

  // Professional Information
  specialization: string;
  qualification: string;
  registrationNumber: string;
  experience: number;

  // Workplace
  hospitalId?: string;
  hospitalName: string;
  chamberName?: string;

  // Contact
  phone: string;
  email: string;

  // Address
  address: string;
  city: string;
  state: string;
  pincode: string;

  // Consultation
  consultationFee: number;
  onlineConsultation: boolean;
  opdConsultation: boolean;

  // OPD Timing
  opdStartTime: string;
  opdEndTime: string;

  // Languages
  languages: string[];

  // Images
  profilePhoto: string;
  qualificationCertificate: string;

  // Status
  available: boolean;
  verified: boolean;

  // Metadata
  createdAt: string;
}