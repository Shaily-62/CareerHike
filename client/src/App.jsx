import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Home from "./pages/Home";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import StudentProfile from "./pages/StudentProfile";
import ResumeList from "./pages/ResumeList";
import ProtectedRoute from "./routes/ProtectedRoute";
import RoleRoute from "./routes/RoleRoute";
import { getDashboardPath } from "./routes/dashboardPath";
import { Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

function DashboardRedirect() {
  const { user } = useAuth();

  return <Navigate to={getDashboardPath(user.role)} replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardRedirect />} />

          <Route
            path="/student/dashboard"
            element={
              <RoleRoute allowedRole="student">
                <Dashboard />
              </RoleRoute>
            }
          />

          <Route
            path="/student/profile"
            element={
              <RoleRoute allowedRole="student">
                <StudentProfile />
              </RoleRoute>
            }
          />

          <Route
            path="/student/resumes"
            element={
              <RoleRoute allowedRole="student">
                <ResumeList />
              </RoleRoute>
            }
          />

          <Route
            path="/recruiter/dashboard"
            element={
              <RoleRoute allowedRole="recruiter">
                <Dashboard />
              </RoleRoute>
            }
          />
        </Route>
      </Routes>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        newestOnTop
        pauseOnHover
        theme="light"
      />
    </BrowserRouter>
  );
}
