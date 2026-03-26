import { Navigate, Outlet } from "react-router-dom";

import { LoadingScreen } from "@/components/common/loading-screen";
import { useAuth } from "@/features/auth/use-auth";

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
