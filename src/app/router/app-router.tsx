import { BrowserRouter, Navigate, Outlet, Route, Routes } from "react-router-dom";
import { ApplicationsPage } from "../../pages/applications/applications-page";
import { ApplicationFormPage } from "../../pages/application-form/application-form-page";
import { LoginPage } from "../../pages/login/login-page";
import { useAuth } from "../providers/auth-provider";
import { AppShell } from "../../widgets/app-shell/app-shell";

function ProtectedLayout() {
  const { isAuthenticated, isInitializing } = useAuth();

  if (isInitializing) {
    return <div className="app-loader">Загружаем рабочее пространство...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <AppShell>
      <Outlet />
    </AppShell>
  );
}

function PublicOnlyRoute() {
  const { isAuthenticated, isInitializing } = useAuth();

  if (isInitializing) {
    return <div className="app-loader">Загружаем рабочее пространство...</div>;
  }

  if (isAuthenticated) {
    return <Navigate to="/applications" replace />;
  }

  return <Outlet />;
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicOnlyRoute />}>
          <Route path="/login" element={<LoginPage />} />
        </Route>

        <Route element={<ProtectedLayout />}>
          <Route path="/" element={<Navigate to="/applications" replace />} />
          <Route path="/applications" element={<ApplicationsPage />} />
          <Route path="/applications/new" element={<ApplicationFormPage mode="create" />} />
          <Route path="/applications/:applicationId/edit" element={<ApplicationFormPage mode="edit" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
