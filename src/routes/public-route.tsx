import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "@/features/auth/use-auth";
import { LoadingScreen } from "@/pages/sharedComponents/loading-screen";

export function PublicRoute() {
  const { isAuthenticated, status } = useAuth();

  if (status === "loading") {
    return <LoadingScreen label="A validar a sessão..." />;
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}
