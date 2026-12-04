import type { LoginFieldErrors, RegisterFieldErrors } from "@/lib/validation/auth";

export interface LoginState {
  error?: string;
  fieldErrors?: LoginFieldErrors;
  identifier?: string;
}

export interface RegisterState {
  error?: string;
  fieldErrors?: RegisterFieldErrors;
  values?: { firstName?: string; lastName?: string; username?: string; email?: string };
}

export interface TokenPair {
  access: string;
  refresh: string;
}