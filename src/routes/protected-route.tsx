import { Navigate, Outlet, useLocation } from "react-router-dom";

import { useAuth } from "@/features/auth/use-auth";
import { LoadingScreen } from "@/pages/sharedComponents/loading-screen";

export function ProtectedRoute() {
  const location = useLocation();
  const { isAuthenticated, status } = useAuth();

  if (status === "loading") {
    return <LoadingScreen label="A preparar a tua área de trabalho..." />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return <Outlet />;
}
