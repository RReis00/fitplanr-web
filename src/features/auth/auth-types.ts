export type AuthUser = {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  timezone: string | null;
  isActive: boolean;
  emailVerifiedAt: string | null;
  lastLoginAt: string | null;
  role: "personal_trainer";
  createdAt: string;
};

export type AuthSession = {
  accessToken: string;
  user: AuthUser;
};

export type LoginInput = {
  email: string;
  password: string;
};

export type RegisterInput = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  timezone?: string | null;
};

export type AuthStatus = "loading" | "authenticated" | "unauthenticated";

export type AuthActionResult = {
  message: string;
};
