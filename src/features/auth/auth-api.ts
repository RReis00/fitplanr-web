import type {
  AuthSession,
  AuthUser,
  LoginInput,
  RegisterInput,
} from "@/features/auth/auth-types";
import { apiClient } from "@/lib/api/api-client";

type AuthResponse = {
  accessToken: string;
  trainer: AuthUser;
};

const mapAuthResponse = (response: AuthResponse): AuthSession => ({
  accessToken: response.accessToken,
  user: response.trainer,
});

export const authApi = {
  async login(payload: LoginInput) {
    const response = await apiClient.post<AuthResponse>("/auth/login", payload);
    return mapAuthResponse(response.data);
  },

  async register(payload: RegisterInput) {
    const response = await apiClient.post<AuthResponse>("/auth/register", payload);
    return mapAuthResponse(response.data);
  },

  async getMe() {
    const response = await apiClient.get<AuthUser>("/auth/me");
    return response.data;
  },
};
