import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { User, Mail, Save, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";

function Settings() {

  const navigate = useNavigate();
  const { user, updateProfile, changePassword } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [passwordLoading, setPasswordLoading] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setEmail(user.email || "");
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");

    try {
      await updateProfile(name, email);
      setMessage("Profile updated successfully!");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update profile");
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();

    setPasswordMessage("");
    setPasswordError("");

    if (newPassword !== confirmPassword) {
      setPasswordError("New passwords do not match");
      return;
    }

    if (newPassword.length < 8) {
      setPasswordError("Password must be at least 8 characters");
      return;
    }

    setPasswordLoading(true);

    try {
      const response = await changePassword(currentPassword, newPassword);

      setPasswordMessage(response.message);

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setPasswordError(
        err.response?.data?.message || "Unable to change password",
      );
    } finally {
      setPasswordLoading(false);
    }
  };

  return (
    <div className="ml-20 min-h-screen bg-gray-50 px-3 py-6 sm:px-8 md:ml-64">
      <div className="mx-auto max-w-3xl">
        <div className="mb-1 flex items-center justify-between">
          <h1 className="mb-2 text-2xl font-bold text-gray-800">Settings</h1>
          <button type="button" onClick={() => navigate("/dashboard")}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
          >
            Back to Dashboard
          </button>
        </div>
        <p className="mb-8 text-gray-500">Manage your account information.</p>

        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-lg font-semibold text-gray-800">
            Profile Information
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Full Name
              </label>

              <div className="flex items-center rounded-lg border border-gray-300 px-3">
                <User size={18} className="text-gray-400" />

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full p-3 outline-none"
                  placeholder="Enter your name"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Email Address
              </label>

              <div className="flex items-center rounded-lg border border-gray-300 px-3">
                <Mail size={18} className="text-gray-400" />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full p-3 outline-none"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            {message && <p className="text-sm text-green-600">{message}</p>}

            {error && <p className="text-sm text-red-600">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-white transition hover:bg-blue-700 disabled:opacity-50"
            >
              <Save size={18} />
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </form>
        </div>

        <div className="mt-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-lg font-semibold text-gray-800">
            Change Password
          </h2>

          <form onSubmit={handlePasswordSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Current Password
              </label>

              <div className="flex items-center rounded-lg border border-gray-300 px-3">
                <Lock size={18} className="text-gray-400" />

                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  required
                  className="w-full p-3 outline-none"
                  placeholder="Enter current password"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                New Password
              </label>

              <div className="flex items-center rounded-lg border border-gray-300 px-3">
                <Lock size={18} className="text-gray-400" />

                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  required
                  minLength={8}
                  className="w-full p-3 outline-none"
                  placeholder="Enter new password"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Confirm New Password
              </label>

              <div className="flex items-center rounded-lg border border-gray-300 px-3">
                <Lock size={18} className="text-gray-400" />

                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  minLength={8}
                  className="w-full p-3 outline-none"
                  placeholder="Confirm new password"
                />
              </div>
            </div>

            {passwordMessage && (
              <p className="text-sm text-green-600">{passwordMessage}</p>
            )}

            {passwordError && (
              <p className="text-sm text-red-600">{passwordError}</p>
            )}

            <button
              type="submit"
              disabled={passwordLoading}
              className="rounded-lg bg-blue-600 px-5 py-3 text-white transition hover:bg-blue-700 disabled:opacity-50"
            >
              {passwordLoading ? "Updating..." : "Change Password"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Settings;
