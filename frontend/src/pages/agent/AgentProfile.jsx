
import { useEffect, useState } from "react";
import { Save, UserRound } from "lucide-react";
import useAuth from "../../hooks/useAuth";
import agentService from "../../services/agentService";

export default function AgentProfile() {
  const { refreshUser } = useAuth();
  const [profile, setProfile] = useState(null);
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    agentService.getProfile()
      .then((data) => {
        if (!active) return;
        setProfile(data);
        setFullName(data.full_name || "");
      })
      .catch((err) => active && setError(err.message || "Unable to load profile."))
      .finally(() => active && setLoading(false));

    return () => { active = false; };
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");

    try {
      const result = await agentService.updateProfile({ full_name: fullName });
      setProfile((current) => ({ ...current, ...result }));
      setFullName(result.full_name);
      await refreshUser();
      setMessage("Your profile has been updated.");
    } catch (err) {
      setError(err.message || "Unable to update profile.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p className="p-8 text-slate-500">Loading profile...</p>;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">My Profile</h1>
        <p className="mt-1 text-sm text-slate-500">Manage your agent account information.</p>
      </div>

      {error && <p className="rounded-lg bg-red-50 p-4 text-sm text-red-700">{error}</p>}

      {profile && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-4 border-b border-slate-100 pb-6">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
              <UserRound size={30} />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900">{profile.full_name}</h2>
              <p className="text-sm capitalize text-slate-500">{profile.role} account</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <label className="block space-y-2 text-sm font-medium text-slate-700">
              Full name
              <input
                required
                maxLength={150}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-4 py-3 outline-none focus:border-emerald-500"
              />
            </label>

            <label className="block space-y-2 text-sm font-medium text-slate-700">
              Email address
              <input
                readOnly
                value={profile.email || ""}
                className="w-full cursor-not-allowed rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-slate-500"
              />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Account status</p>
                <p className="mt-1 font-semibold text-slate-800">{profile.is_active ? "Active" : "Inactive"}</p>
              </div>
              <div className="rounded-xl bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Email verification</p>
                <p className="mt-1 font-semibold text-slate-800">{profile.is_verified ? "Verified" : "Not verified"}</p>
              </div>
            </div>

            {message && <p className="text-sm text-emerald-700">{message}</p>}
            {error && <p className="text-sm text-red-600">{error}</p>}

            <button disabled={saving || !fullName.trim()} className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50">
              <Save size={17} /> {saving ? "Saving..." : "Save profile"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
