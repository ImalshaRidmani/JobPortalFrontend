export interface CompanyRequest {
  name: string;
  description: string;
  location: string;
  website: string;
}

export interface CompanyJob {
  id: number;
  title: string;
  category: string;
  location: string;
  salary: number;
  openDate: string;
  endDate: string;
  postedDate: string;
}

export interface JobRequest {
  title: string;
  category: string;
  description: string;
  requirements: string;
  location: string;
  salary: number;
  openDate: string;
  endDate: string;
}

export interface EmployerApplicant {
  applicationId: number;
  jobTitle: string;
  applicantName: string;
  applicantEmail: string;
  applicantPhoneNumber: string | null;
  coverLetter: string | null;
  resumeId: number | null;
  status: string;
  appliedDate: string;
}
