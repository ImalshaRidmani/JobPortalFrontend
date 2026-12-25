import api from "../api/axios";
import type {
  LoginRequest,
  LoginResponse,
  RegisterRequest,
} from "../types/Auth";

export const login = async (
  data: LoginRequest
): Promise<LoginResponse> => {
  const response = await api.post("/auth/login", data);

  return response.data;
};

export const register = async (
  data: RegisterRequest
): Promise<void> => {
  await api.post("/auth/register", data);
};

export const verifyEmail = async (email: string, code: string): Promise<void> => {
  await api.post("/auth/verify-email", { email, code });
};

export const resendVerification = async (email: string): Promise<void> => {
  await api.post("/auth/resend-verification", { email });
};