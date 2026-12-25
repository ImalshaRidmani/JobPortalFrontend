import { jwtDecode } from "jwt-decode";
import type { User } from "../types/Auth";

interface JwtPayload {
  nameid?: string;
  sub?: string;
  email?: string;
  role?: string;
  "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"?: string;
  "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"?: string;
  "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"?: string;
  exp: number;
}

export const getUserFromToken = (token: string): User => {
  const decoded = jwtDecode<JwtPayload>(token);
  const id = decoded.nameid ?? decoded.sub ??
    decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"];
  const email = decoded.email ??
    decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress"];
  const role = decoded.role ??
    decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];

  if (!id || !email || !role) {
    throw new Error("Authentication token is missing required user claims.");
  }

  const numericId = Number(id);
  if (!Number.isSafeInteger(numericId) || numericId < 1) {
    throw new Error("Authentication token contains an invalid user ID.");
  }

  return { id: numericId, email, role };
};