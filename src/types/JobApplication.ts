export interface ApplyJobRequest {
  jobId: number;
  applicantName: string;
  applicantEmail: string;
  applicantPhoneNumber: string;
  resumeId: number;
  coverLetter: string;
}

export interface MyJobApplication {
  applicationId: number;
  jobTitle: string;
  location: string;
  status: string;
  appliedDate: string;
}

export interface ResumeUploadResponse {
  resumeId: number;
  message: string;
  downloadUrl: string;
}
