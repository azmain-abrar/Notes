import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { isInstitutionalEmail } from "../utils/email";

export default function ProtectedRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <p className="py-16 text-center text-muted-foreground">Loading...</p>;
  }

  const allowed = user && user.emailVerified && isInstitutionalEmail(user.email);
  if (!allowed) return <Navigate to="/login" replace state={{ from: location }} />;

  return <Outlet />;
}
