import api from "../api/axios";
import type { PendingEmployerRequest } from "../types/Admin";

export const getPendingEmployerRequests = async (): Promise<PendingEmployerRequest[]> => {
  const response = await api.get<PendingEmployerRequest[]>("/admin/employer-requests");
  return response.data;
};

export const approveEmployerRequest = async (id: number): Promise<void> => {
  await api.put(`/admin/employer-requests/${id}/approve`);
};

export const rejectEmployerRequest = async (id: number): Promise<void> => {
  await api.put(`/admin/employer-requests/${id}/reject`);
};
