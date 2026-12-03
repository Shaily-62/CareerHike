import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute() {
  const { isAuthenticated, loading } = useAuth();

  // Wait until session restoration is complete
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8F5EE]">
        <p className="text-sm text-[#777180]">Restoring your session...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
