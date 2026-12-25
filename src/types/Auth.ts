export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  role: "JobSeeker" | "Employer";
}

export interface LoginResponse {
  token: string;
}

export interface User {
  id: number;
  email: string;
  role: string;
}