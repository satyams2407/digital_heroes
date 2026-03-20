import { createBrowserRouter } from "react-router-dom";
import { RootLayout } from "../components/RootLayout";
import { AdminDashboardPage } from "../features/admin/AdminDashboardPage";
import { AuthPage } from "../features/auth/AuthPage";
import { UserDashboardPage } from "../features/dashboard/UserDashboardPage";
import { CharitiesPage } from "../features/public/CharitiesPage";
import { DrawsPage } from "../features/public/DrawsPage";
import { HomePage } from "../features/public/HomePage";
import { PricingPage } from "../features/public/PricingPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "pricing", element: <PricingPage /> },
      { path: "charities", element: <CharitiesPage /> },
      { path: "draws", element: <DrawsPage /> },
      { path: "auth", element: <AuthPage /> },
      { path: "dashboard", element: <UserDashboardPage /> },
      { path: "admin", element: <AdminDashboardPage /> }
    ]
  }
]);