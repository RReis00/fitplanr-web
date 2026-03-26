import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";

import { AuthenticatedLayout } from "@/components/layout/authenticated-layout";
import { LoginPage } from "@/pages/auth/login-page";
import { RegisterPage } from "@/pages/auth/register-page";
import { ClientDetailsPage } from "@/pages/clients/client-details-page";
import { ClientsPage } from "@/pages/clients/clients-page";
import { DashboardPage } from "@/pages/dashboard/dashboard-page";
import { ExercisesPage } from "@/pages/exercises/exercises-page";
import { NotFoundPage } from "@/pages/not-found-page";
import { PlansPage } from "@/pages/plans/plans-page";
import { SharePlanPage } from "@/pages/share/share-plan-page";
import { TemplateDetailsPage } from "@/pages/templates/template-details-page";
import { TemplateNewPage } from "@/pages/templates/template-new-page";
import { TemplatesPage } from "@/pages/templates/templates-page";
import { ProtectedRoute } from "@/routes/protected-route";
import { PublicRoute } from "@/routes/public-route";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/dashboard" replace />,
  },
  {
    element: <PublicRoute />,
    children: [
      {
        path: "/login",
        element: <LoginPage />,
      },
      {
        path: "/register",
        element: <RegisterPage />,
      },
    ],
  },
  {
    path: "/share/:token",
    element: <SharePlanPage />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AuthenticatedLayout />,
        children: [
          {
            path: "/dashboard",
            element: <DashboardPage />,
          },
          {
            path: "/clients",
            element: <ClientsPage />,
          },
          {
            path: "/clients/:id",
            element: <ClientDetailsPage />,
          },
          {
            path: "/exercises",
            element: <ExercisesPage />,
          },
          {
            path: "/templates",
            element: <TemplatesPage />,
          },
          {
            path: "/templates/new",
            element: <TemplateNewPage />,
          },
          {
            path: "/templates/:id",
            element: <TemplateDetailsPage />,
          },
          {
            path: "/plans",
            element: <PlansPage />,
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);

export function AppRouter() {
  return <RouterProvider router={router} />;
}
