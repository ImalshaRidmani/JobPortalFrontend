export interface EmployerApplicationRequest {
  companyName: string;
  companyDescription: string;
  companyLocation: string;
  companyWebsite: string;
}

export interface EmployerApplication extends EmployerApplicationRequest {
  status: string;
  submittedAt: string;
}
