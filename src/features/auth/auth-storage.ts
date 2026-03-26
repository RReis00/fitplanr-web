import type { AuthSession } from "@/features/auth/auth-types";

const AUTH_STORAGE_KEY = "fitplanr.auth.session";

export const authStorage = {
  getSession(): AuthSession | null {
    const rawValue = window.localStorage.getItem(AUTH_STORAGE_KEY);

    if (!rawValue) {
      return null;
    }

    try {
      return JSON.parse(rawValue) as AuthSession;
    } catch {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
      return null;
    }
  },

  setSession(session: AuthSession) {
    window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
  },

  clearSession() {
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
  },
};
