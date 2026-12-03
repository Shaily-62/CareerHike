import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { signup } from "../services/auth.service";
import { useAuth } from "../context/AuthContext";
import { getDashboardPath } from "../routes/dashboardPath";

const initialForm = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
  role: "student",
};

const passwordRules = [
  {
    label: "At least 8 characters",
    test: (value) => value.length >= 8,
  },
  {
    label: "At most 72 characters",
    test: (value) => value.length <= 72,
  },
  {
    label: "One uppercase letter",
    test: (value) => /[A-Z]/.test(value),
  },
  {
    label: "One lowercase letter",
    test: (value) => /[a-z]/.test(value),
  },
  {
    label: "One number",
    test: (value) => /\d/.test(value),
  },
];

export default function Signup() {
  const navigate = useNavigate();
  const { setSession } = useAuth();
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear the field error as the user edits it
    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  }

  function validateForm() {
    const newErrors = {};
    const name = formData.name.trim();
    const email = formData.email.trim();

    if (!name) {
      newErrors.name = "Name is required.";
    } else if (name.length < 2 || name.length > 80) {
      newErrors.name = "Name must be 2–80 characters.";
    }

    if (!email) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Enter a valid email address.";
    }

    const password = formData.password;

    for (const rule of passwordRules) {
      if (!rule.test(password)) {
        newErrors.password = `Password must have: ${rule.label.toLowerCase()}.`;
        break;
      }
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password.";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    if (!["student", "recruiter"].includes(formData.role)) {
      newErrors.role = "Choose a valid account type.";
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
      const result = await signup({
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
        role: formData.role,
      });

      setSession(result);

      toast.success("Account created successfully!");
      navigate(getDashboardPath(result.user.role));
    } catch (error) {
      const message = error.message || "Unable to create account.";

      if (
        message.toLowerCase().includes("email") ||
        message.toLowerCase().includes("registered")
      ) {
        setErrors((prev) => ({
          ...prev,
          email: message,
        }));
      }

      toast.error(message);
    } finally {
      setLoading(false);
    }
  }

  const inputClass = (field) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#25213D]
     outline-none transition placeholder:text-[#A19BAA]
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
          <h1 className="text-2xl font-bold text-[#25213D]">
            Create your account
          </h1>

          <p className="mt-2 text-sm text-[#777180]">
            Start building your career with CareerHike.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {/* Name */}
            <div>
              <label
                htmlFor="name"
                className="mb-1.5 block text-sm font-medium text-[#25213D]"
              >
                Full name
              </label>

              <input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
                autoComplete="name"
                className={inputClass("name")}
                aria-invalid={Boolean(errors.name)}
              />

              {errors.name && (
                <p className="mt-1 text-xs text-red-600">{errors.name}</p>
              )}
            </div>

            {/* Email */}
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

            {/* Role */}
            <div>
              <label
                htmlFor="role"
                className="mb-1.5 block text-sm font-medium text-[#25213D]"
              >
                I am a
              </label>

              <select
                id="role"
                name="role"
                value={formData.role}
                onChange={handleChange}
                className={inputClass("role")}
              >
                <option value="student">Student</option>
                <option value="recruiter">Recruiter</option>
              </select>

              {errors.role && (
                <p className="mt-1 text-xs text-red-600">{errors.role}</p>
              )}
            </div>

            {/* Password */}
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
                placeholder="Create a strong password"
                autoComplete="new-password"
                className={inputClass("password")}
                aria-invalid={Boolean(errors.password)}
              />

              {errors.password && (
                <p className="mt-1 text-xs text-red-600">{errors.password}</p>
              )}

              <ul className="mt-2 space-y-1 text-xs text-[#777180]">
                {passwordRules.map((rule) => (
                  <li
                    key={rule.label}
                    className={
                      rule.test(formData.password) ? "text-emerald-600" : ""
                    }
                  >
                    {rule.test(formData.password) ? "✓ " : "• "}
                    {rule.label}
                  </li>
                ))}
              </ul>
            </div>

            {/* Confirm password */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-1.5 block text-sm font-medium text-[#25213D]"
              >
                Confirm password
              </label>

              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter your password"
                autoComplete="new-password"
                className={inputClass("confirmPassword")}
                aria-invalid={Boolean(errors.confirmPassword)}
              />

              {errors.confirmPassword && (
                <p className="mt-1 text-xs text-red-600">
                  {errors.confirmPassword}
                </p>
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
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#777180]">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-[#7545D6] hover:underline"
            >
              Login
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
}
