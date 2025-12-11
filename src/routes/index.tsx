import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";

const PublicLayout = () => {
  return (
    <div className="min-h-screen bg-background">
      <Outlet />
    </div>
  );
};

const ProtectedLayout = () => {
  // TODO: integrate with useAuth hook
  const isAuthenticated = true;

  if (!isAuthenticated) {
    return <div>Redirecting to login...</div>;
  }

  return (
    <div className="min-h-screen bg-surface">
      <main className="container mx-auto p-4">
        <Outlet />
      </main>
    </div>
  );
};

export const router = createBrowserRouter([
  {
    path: "/",
    element: <ProtectedLayout />,
    children: [
      {
        path: "/",
        element: <div className="p-8 bg-white rounded-lg shadow-md text-primary font-bold text-2xl">Home Page (Protected)</div>,
      },
    ],
  },
  {
    path: "/auth",
    element: <PublicLayout />,
    children: [
      {
        path: "login",
        element: <div className="p-8">Login Page</div>,
      },
    ],
  },
]);

export const AppRoutes = () => {
  return <RouterProvider router={router} />;
};
