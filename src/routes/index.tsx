import { createBrowserRouter, RouterProvider, Outlet, Navigate } from "react-router-dom";
import { MainLayout } from "../components/layout/MainLayout";
import { LandingPage } from "../features/landing/LandingPage";
import { TermsOfUsePage } from "../features/legal/TermsOfUsePage";
import { PrivacyPolicyPage } from "../features/legal/PrivacyPolicyPage";
import { LoginPage } from "../features/auth/LoginPage";
import { ForgotPasswordPage } from "../features/auth/ForgotPasswordPage";
import { RegisterPage } from "../features/auth/RegisterPage";

const ProtectedLayout = () => {
  const isAuthenticated = true;

  if (!isAuthenticated) {
    return <Navigate to="/auth/login" replace />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="container mx-auto p-4">
        <Outlet />
      </main>
    </div>
  );
};

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <LandingPage />,
      },
      {
        path: "/termos-de-uso",
        element: <TermsOfUsePage />,
      },
      {
        path: "/politica-de-privacidade",
        element: <PrivacyPolicyPage />,
      },
    ],
  },
  {
    path: "/app",
    element: <ProtectedLayout />,
    children: [
      {
        path: "dashboard",
        element: <div className="p-8 bg-white rounded-lg shadow-md text-primary font-bold text-2xl">Dashboard (Protected)</div>,
      },
    ],
  },
  {
    path: "/auth",
    children: [
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "forgot-password",
        element: <ForgotPasswordPage />,
      },
    ],
  },
  {
    path: "/register",
    element: <RegisterPage />,
  },
]);

export const AppRoutes = () => {
  return <RouterProvider router={router} />;
};
