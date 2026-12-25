export interface CandidateProfile {
  name: string;
  email: string;
  phoneNumber: string | null;
  location: string | null;
  headline: string | null;
  summary: string | null;
  skills: string | null;
  yearsOfExperience: number | null;
  profileComplete: boolean;
}

export interface UpdateCandidateProfileRequest {
  name: string;
  phoneNumber: string;
  location: string;
  headline: string;
  summary: string;
  skills: string;
  yearsOfExperience: number;
}
