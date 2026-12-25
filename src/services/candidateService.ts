import api from "../api/axios";
import type {
  CandidateProfile,
  UpdateCandidateProfileRequest,
} from "../types/CandidateProfile";
import type { ResumeUploadResponse } from "../types/JobApplication";

export const getCandidateProfile = async (): Promise<CandidateProfile> => {
  const response = await api.get<CandidateProfile>("/candidate/profile");
  return response.data;
};

export const updateCandidateProfile = async (
  profile: UpdateCandidateProfileRequest
): Promise<{ message: string; profileComplete: boolean }> => {
  const response = await api.put("/candidate/profile", profile);
  return response.data;
};

export const uploadResume = async (file: File): Promise<ResumeUploadResponse> => {
  const formData = new FormData();
  formData.append("File", file);
  const response = await api.post<ResumeUploadResponse>("/resume/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
};

export const downloadResume = async (resumeId: number): Promise<Blob> => {
  const response = await api.get<Blob>(`/resume/${resumeId}/download`, {
    responseType: "blob",
  });
  return response.data;
};
