import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { login } from "../services/auth.service";
import { useAuth } from "../context/AuthContext";
import { getDashboardPath } from "../routes/dashboardPath";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { setSession } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  }

  function validateForm() {
    const newErrors = {};

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!formData.password) {
      newErrors.password = "Password is required.";
    }

    return newErrors;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validateForm();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      toast.error(Object.values(validationErrors)[0]);
      return;
    }

    setLoading(true);

    try {
      const result = await login({
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      });

      setSession(result);

      toast.success("Login successful!");

      navigate(getDashboardPath(result.user.role));
    } catch (error) {
      const message = error.message || "Unable to login.";

      setErrors({
        email: message,
        password: message,
      });

      toast.error(message);
    } finally {
      setLoading(false);
    }
  }

  const inputClass = (field) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-sm
     text-[#25213D] outline-none transition
     placeholder:text-[#A19BAA]
     focus:ring-2 focus:ring-[#7545D6]/20
     ${
       errors[field]
         ? "border-red-500 focus:border-red-500"
         : "border-[#E8E2D9] focus:border-[#7545D6]"
     }`;

  return (
    <main className="min-h-screen bg-[#F8F5EE] px-4 py-10">
      <div className="mx-auto w-full max-w-md">
        <Link to="/" className="mb-8 flex items-center justify-center gap-2">
          <img
            src="/logo.png"
            alt="CareerHike"
            className="h-10 w-10 object-contain"
          />
          <span className="text-xl font-bold text-[#25213D]">CareerHike</span>
        </Link>

        <section className="rounded-2xl border border-[#E8E2D9] bg-white p-6 shadow-sm sm:p-8">
          <h1 className="text-2xl font-bold text-[#25213D]">Welcome back</h1>

          <p className="mt-2 text-sm text-[#777180]">
            Login to continue your CareerHike journey.
          </p>

          {location.state?.registered && (
            <p className="mt-4 rounded-xl bg-[#D9F7E9] p-3 text-sm text-emerald-700">
              Your account was created. Please login.
            </p>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-medium text-[#25213D]"
              >
                Email address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                autoComplete="email"
                className={inputClass("email")}
                aria-invalid={Boolean(errors.email)}
              />

              {errors.email && (
                <p className="mt-1 text-xs text-red-600">{errors.email}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-sm font-medium text-[#25213D]"
              >
                Password
              </label>

              <input
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                autoComplete="current-password"
                className={inputClass("password")}
                aria-invalid={Boolean(errors.password)}
              />

              {errors.password && (
                <p className="mt-1 text-xs text-red-600">{errors.password}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#7545D6] px-4 py-3
                         text-sm font-semibold text-white transition
                         hover:bg-[#6336BF] disabled:cursor-not-allowed
                         disabled:opacity-60"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#777180]">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="font-semibold text-[#7545D6] hover:underline"
            >
              Sign up
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
