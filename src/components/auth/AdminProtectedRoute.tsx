import { Redirect } from "wouter";

interface AdminProtectedRouteProps {
  component: React.ComponentType;
}

/**
 * Admin protected route — checks sessionStorage for adminAuthenticated flag.
 * No Supabase auth — env-var credential check only (MVP).
 */
export function AdminProtectedRoute({ component: Component }: AdminProtectedRouteProps) {
  const isAuthenticated = sessionStorage.getItem("adminAuthenticated") === "true";

  if (!isAuthenticated) {
    return <Redirect to="/admin" />;
  }

  return <Component />;
}
