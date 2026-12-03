import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { useAuth } from "../context/AuthContext";
import { logout } from "../services/auth.service";
import { updateMyProfile } from "../services/users.service";

export default function Dashboard() {
  const navigate = useNavigate();

  const { user, accessToken, clearSession, updateUser } = useAuth();

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [name, setName] = useState(user?.name || "");

  async function handleUpdateProfile(e) {
    e.preventDefault();
    setSaving(true);

    try {
      const response = await updateMyProfile(accessToken, { name });

      updateUser(response.user);
      setName(response.user.name);

      toast.success("Profile updated successfully!");
    } catch (error) {
      toast.error(error.message || "Profile update failed.");
    } finally {
      setSaving(false);
    }
  }

  async function handleLogout() {
    setLoading(true);

    try {
      await logout(accessToken);
      toast.success("Logged out successfully!");
    } catch (error) {
      toast.error(error.message || "Logout failed.");
    } finally {
      clearSession();
      setLoading(false);
      navigate("/login", { replace: true });
    }
  }

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-2xl font-bold">Welcome, {user.name}!</h1>

      <p className="mt-2 text-gray-500">You are logged in as: {user.role}</p>

      <form onSubmit={handleUpdateProfile} className="mt-8 max-w-md">
        <label className="block font-medium mb-2">Your Name</label>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-xl border border-gray-300 p-3"
          minLength={2}
          maxLength={80}
          required
        />

        <button
          type="submit"
          disabled={saving || name.trim() === user.name}
          className="mt-4 rounded-xl bg-purple-600 px-4 py-2 text-white
                     disabled:opacity-60"
        >
          {saving ? "Saving..." : "Save Profile"}
        </button>
      </form>

      <button
        onClick={handleLogout}
        disabled={loading}
        className="mt-8 rounded-xl bg-red-500 px-4 py-2 text-white
                   disabled:opacity-60"
      >
        {loading ? "Logging out..." : "Logout"}
      </button>
    </main>
  );
}
