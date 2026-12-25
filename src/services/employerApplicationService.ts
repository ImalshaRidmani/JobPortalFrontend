import api from "../api/axios";
import type {
  EmployerApplication,
  EmployerApplicationRequest,
} from "../types/EmployerApplication";

export const getMyEmployerApplication = async (): Promise<EmployerApplication | null> => {
  const response = await api.get<EmployerApplication | null>("/employer/application");
  return response.data;
};

export const submitEmployerApplication = async (
  application: EmployerApplicationRequest
): Promise<EmployerApplication> => {
  const response = await api.put<EmployerApplication>("/employer/application", application);
  return response.data;
};
