import type { PropsWithChildren } from "react";
import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import { authApi } from "@/features/auth/auth-api";
import { authStorage } from "@/features/auth/auth-storage";
import type {
  AuthActionResult,
  AuthSession,
  AuthStatus,
  AuthUser,
  LoginInput,
  RegisterInput,
} from "@/features/auth/auth-types";
import { apiClient } from "@/lib/api/api-client";

type AuthContextValue = {
  accessToken: string | null;
  isAuthenticated: boolean;
  status: AuthStatus;
  user: AuthUser | null;
  login: (payload: LoginInput) => Promise<AuthActionResult>;
  register: (payload: RegisterInput) => Promise<AuthActionResult>;
  logout: () => void;
  refreshUser: () => Promise<AuthUser | null>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: PropsWithChildren) {
  const [status, setStatus] = useState<AuthStatus>("loading");
  const [session, setSession] = useState<AuthSession | null>(null);

  const persistSession = useCallback((nextSession: AuthSession | null) => {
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
    const bootstrapAuth = async () => {
      const storedSession = authStorage.getSession();

      if (!storedSession?.accessToken) {
        setStatus("unauthenticated");
        return;
      }

      setSession(storedSession);

      try {
        const user = await authApi.getMe();
        persistSession({
          accessToken: storedSession.accessToken,
          user,
        });
      } catch {
        persistSession(null);
      }
    };

    void bootstrapAuth();
  }, [persistSession]);

  const refreshUser = useCallback(async () => {
    if (!session?.accessToken) {
      persistSession(null);
      return null;
    }

    try {
      const user = await authApi.getMe();
      persistSession({
        accessToken: session.accessToken,
        user,
      });
      return user;
    } catch {
      persistSession(null);
      return null;
    }
  }, [persistSession, session]);

  const login = useCallback(
    async (payload: LoginInput) => {
      const nextSession = await authApi.login(payload);
      persistSession(nextSession);

      return {
        message: `Welcome back, ${nextSession.user.firstName}.`,
      };
    },
    [persistSession],
  );

  const register = useCallback(
    async (payload: RegisterInput) => {
      const nextSession = await authApi.register(payload);
      persistSession(nextSession);

      return {
        message: "Account created successfully.",
      };
    },
    [persistSession],
  );

  const logout = useCallback(() => {
    persistSession(null);
  }, [persistSession]);

  const value = useMemo<AuthContextValue>(
    () => ({
      accessToken: session?.accessToken ?? null,
      isAuthenticated: status === "authenticated",
      status,
      user: session?.user ?? null,
      login,
      register,
      logout,
      refreshUser,
    }),
    [login, logout, refreshUser, register, session?.accessToken, session?.user, status],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export { AuthContext };
