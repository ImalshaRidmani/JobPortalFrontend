import api from "../api/axios";
import type { Company } from "../types/Company";
import type { CompanyJob, CompanyRequest } from "../types/Employer";

export const getMyCompany = async (): Promise<Company> => {
  const response = await api.get<Company>("/company/my");
  return response.data;
};

export const createCompany = async (company: CompanyRequest): Promise<void> => {
  await api.post("/company", company);
};

export const updateCompany = async (company: CompanyRequest): Promise<void> => {
  await api.put("/company", company);
};

export const getCompanyJobs = async (): Promise<CompanyJob[]> => {
  const response = await api.get<CompanyJob[]>("/company/jobs");
  return response.data;
};
