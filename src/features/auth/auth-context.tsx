import type { PropsWithChildren } from "react";
import { createContext, useCallback, useEffect, useMemo, useState } from "react";

import { authApi } from "@/api/auth";
import { apiClient } from "@/api/client";
import { authStorage } from "@/features/auth/auth-storage";
import type {
  AuthSession,
  AuthStatus,
  AuthUser,
  LoginInput,
  RegisterInput,
} from "@/features/auth/auth-types";

type AuthContextValue = {
  accessToken: string | null;
  isAuthenticated: boolean;
  status: AuthStatus;
  user: AuthUser | null;
  login: (payload: LoginInput) => Promise<void>;
  register: (payload: RegisterInput) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: PropsWithChildren) {
  const [status, setStatus] = useState<AuthStatus>("loading");
  const [session, setSession] = useState<AuthSession | null>(null);

  const saveSession = useCallback((nextSession: AuthSession | null) => {
    setSession(nextSession);

    if (nextSession) {
      authStorage.setSession(nextSession);
      setStatus("authenticated");
      return;
    }

    authStorage.clearSession();
    setStatus("unauthenticated");
  }, []);

  useEffect(() => {
    apiClient.setAccessTokenGetter(() => session?.accessToken ?? null);
  }, [session?.accessToken]);

  useEffect(() => {
    const loadSession = async () => {
      const storedSession = authStorage.getSession();

      if (!storedSession?.accessToken) {
        setStatus("unauthenticated");
        return;
      }

      setSession(storedSession);

      try {
        const user = await authApi.getMe();

        saveSession({
          accessToken: storedSession.accessToken,
          user,
        });
      } catch {
        saveSession(null);
      }
    };

    void loadSession();
  }, [saveSession]);

  const login = useCallback(
    async (payload: LoginInput) => {
      const nextSession = await authApi.login(payload);
      saveSession(nextSession);
    },
    [saveSession],
  );

  const register = useCallback(
    async (payload: RegisterInput) => {
      const nextSession = await authApi.register(payload);
      saveSession(nextSession);
    },
    [saveSession],
  );

  const logout = useCallback(() => {
    saveSession(null);
  }, [saveSession]);

  const value = useMemo<AuthContextValue>(
    () => ({
      accessToken: session?.accessToken ?? null,
      isAuthenticated: status === "authenticated",
      status,
      user: session?.user ?? null,
      login,
      register,
      logout,
    }),
    [login, logout, register, session?.accessToken, session?.user, status],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export { AuthContext };
