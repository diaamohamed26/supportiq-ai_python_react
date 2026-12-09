
import { useEffect, useState } from "react";
import useAuth from "../../hooks/useAuth";
import api from "../../services/api";

export default function Profile() {
  const { user, refreshUser } = useAuth();

  const [fullName, setFullName] = useState(user?.full_name || "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPassword, setSavingPassword] = useState(false);

  const [profileMessage, setProfileMessage] = useState("");
  const [profileError, setProfileError] = useState("");
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");

  useEffect(() => {
    setFullName(user?.full_name || "");
  }, [user?.full_name]);

  async function handleProfileSubmit(event) {
    event.preventDefault();
    setProfileMessage("");
    setProfileError("");

    if (fullName.trim().length < 2) {
      setProfileError("Name must contain at least 2 characters.");
      return;
    }

    try {
      setSavingProfile(true);

      await api.put("/auth/me", {
        full_name: fullName.trim(),
      });

      await refreshUser();
      setProfileMessage("Your profile has been updated successfully.");
    } catch (error) {
      setProfileError(error.message || "Unable to update your profile.");
    } finally {
      setSavingProfile(false);
    }
  }

  async function handlePasswordSubmit(event) {
    event.preventDefault();
    setPasswordMessage("");
    setPasswordError("");

    if (newPassword.length < 8) {
      setPasswordError("New password must contain at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordError("Passwords do not match.");
      return;
    }

    try {
      setSavingPassword(true);

      const response = await api.patch("/auth/me/password", {
        current_password: currentPassword,
        new_password: newPassword,
      });

      setPasswordMessage(
        response?.message || "Password updated successfully."
      );

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      setPasswordError(error.message || "Unable to change password.");
    } finally {
      setSavingPassword(false);
    }
  }

  const initials = (user?.full_name || "Customer")
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          My Profile
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Manage your personal information and account security.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-5 rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 text-2xl font-bold text-blue-700">
          {initials}
        </div>

        <div>
          <h2 className="text-xl font-bold text-slate-900">
            {user?.full_name || "Customer"}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            {user?.email}
          </p>
          <span className="mt-2 inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold capitalize text-blue-700">
            {user?.role || "customer"}
          </span>
        </div>
      </div>

      <form
        onSubmit={handleProfileSubmit}
        className="space-y-5 rounded-xl border border-slate-200 bg-white p-6"
      >
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Personal Information
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Update your account details.
          </p>
        </div>

        {profileMessage && (
          <div className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
            {profileMessage}
          </div>
        )}

        {profileError && (
          <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
            {profileError}
          </div>
        )}

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Full Name
          </label>
          <input
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            required
            minLength={2}
            maxLength={150}
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Email Address
          </label>
          <input
            value={user?.email || ""}
            disabled
            className="w-full cursor-not-allowed rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-slate-500"
          />
          <p className="mt-1 text-xs text-slate-400">
            Your email address cannot be changed here.
          </p>
        </div>

        <div className="flex justify-end border-t border-slate-100 pt-4">
          <button
            type="submit"
            disabled={savingProfile}
            className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
          >
            {savingProfile ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>

      <form
        onSubmit={handlePasswordSubmit}
        className="space-y-5 rounded-xl border border-slate-200 bg-white p-6"
      >
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Change Password
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Use your current password to set a new one.
          </p>
        </div>

        {passwordMessage && (
          <div className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
            {passwordMessage}
          </div>
        )}

        {passwordError && (
          <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
            {passwordError}
          </div>
        )}

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Current Password
          </label>
          <input
            type="password"
            autoComplete="current-password"
            value={currentPassword}
            onChange={(event) => setCurrentPassword(event.target.value)}
            required
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            New Password
          </label>
          <input
            type="password"
            autoComplete="new-password"
            value={newPassword}
            onChange={(event) => setNewPassword(event.target.value)}
            minLength={8}
            required
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Confirm New Password
          </label>
          <input
            type="password"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            minLength={8}
            required
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex justify-end border-t border-slate-100 pt-4">
          <button
            type="submit"
            disabled={savingPassword}
            className="rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60"
          >
            {savingPassword ? "Updating..." : "Update Password"}
          </button>
        </div>
      </form>
    </div>
  );
}
