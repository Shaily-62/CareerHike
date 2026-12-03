import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getDashboardPath } from "./dashboardPath";

export default function RoleRoute({ allowedRole, children }) {
  const { user } = useAuth();

  if (user.role !== allowedRole) {
    return (
      <Navigate
        to={getDashboardPath(user.role)}
        replace
      />
    );
  }

  return children;
}