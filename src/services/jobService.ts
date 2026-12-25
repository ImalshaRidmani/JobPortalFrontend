import api from "../api/axios";
import type { Job } from "../types/Job";
import type { ApplyJobRequest, MyJobApplication } from "../types/JobApplication";
import type { EmployerApplicant, JobRequest } from "../types/Employer";

export const getJobs = async (): Promise<Job[]> => {
  const response = await api.get<Job[]>("/jobs");
  return response.data;
};

export const getJobById = async (id: string): Promise<Job> => {
  const res = await api.get(`/jobs/${id}`);
  return res.data;
};

export const getEmployerJobForEdit = async (id: string): Promise<JobRequest> => {
  const response = await api.get<JobRequest>(`/jobs/${id}/edit`);
  return response.data;
};

export const createJob = async (job: JobRequest): Promise<void> => {
  await api.post("/jobs", job);
};

export const updateJob = async (id: string, job: JobRequest): Promise<void> => {
  await api.put(`/jobs/${id}`, job);
};

export const applyForJob = async (application: ApplyJobRequest): Promise<void> => {
  await api.post("/jobs/apply", application);
};

export const getMyApplications = async (): Promise<MyJobApplication[]> => {
  const response = await api.get<MyJobApplication[]>("/jobs/my-applications");
  return response.data;
};

export const getMyApplicants = async (): Promise<EmployerApplicant[]> => {
  const response = await api.get<EmployerApplicant[]>("/jobs/my-applicants");
  return response.data;
};

export const acceptApplication = async (applicationId: number): Promise<void> => {
  await api.put(`/jobs/applications/${applicationId}/accept`);
};

export const rejectApplication = async (applicationId: number): Promise<void> => {
  await api.put(`/jobs/applications/${applicationId}/reject`);
};