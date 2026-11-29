import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, Eye, EyeOff, Check } from "lucide-react";
import { api } from "../../utils/api";

export default function CoordinatorChangePasswordPage() {
  const navigate = useNavigate();
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    document.title = "Set Password — PlaceRise";
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (newPassword.length < 6) return setError("Password must be at least 6 characters.");
    if (newPassword !== confirmPassword) return setError("Passwords do not match.");
    setLoading(true);
    try {
      await api.post("/auth/change-password", { newPassword });
      navigate("/coordinator/dashboard", { replace: true });
    } catch (err) {
      setError(err.message || "Failed to set password.");
    }
    setLoading(false);
  };

  const strength = newPassword.length === 0 ? 0 : newPassword.length < 6 ? 1 : newPassword.length < 10 ? 2 : 3;
  const strengthLabel = ["", "Weak", "Good", "Strong"];
  const strengthColor = ["", "bg-red-400", "bg-yellow-400", "bg-green-500"];

  return (
    <div
      className="min-h-screen bg-[#F1F5F9] flex flex-col items-center justify-center px-4 py-8 relative overflow-hidden"
      style={{ fontFamily: "Inter, sans-serif" }}
    >
      {/* Background blobs — same as verify page */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#1a3a8f]/8 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-[#c0392b]/6 blur-3xl pointer-events-none" />

      {/* Logo */}
      <div className="mb-6 text-center z-10">
        <span className="text-3xl font-bold" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
          <span className="text-[#1E293B]">Place</span>
          <span className="text-[#1a3a8f]">Rise</span>
        </span>
        <p className="text-sm text-slate-500 mt-1">Placement Team — Dev Bhoomi Uttarakhand University</p>
      </div>

      {/* Card */}
      <div className="relative z-10 bg-white rounded-2xl shadow-lg p-8 w-full max-w-md border border-slate-100">

        {/* Icon + Heading */}
        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 rounded-xl bg-[#1a3a8f]/10 flex items-center justify-center">
            <Lock className="w-5 h-5 text-[#1a3a8f]" />
          </div>
          <h2 className="text-xl font-bold text-[#1E293B]">Set Your Password</h2>
        </div>
        <p className="text-sm text-slate-500 mb-6 ml-[52px]">
          Choose a strong password to secure your account.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">

          {/* New Password */}
          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1 block">
              New Password
            </label>
            <div className="relative">
              <input
                type={showNew ? "text" : "password"}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-3 pr-11 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#1a3a8f]/40 focus:border-[#1a3a8f] transition"
                placeholder="Min. 6 characters"
                required
              />
              <button
                type="button"
                onClick={() => setShowNew(!showNew)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            {/* Strength bar */}
            {newPassword.length > 0 && (
              <div className="mt-2 flex items-center gap-2">
                <div className="flex gap-1 flex-1">
                  {[1, 2, 3].map((s) => (
                    <div
                      key={s}
                      className={`h-1 flex-1 rounded-full transition-all ${strength >= s ? strengthColor[strength] : "bg-slate-200"}`}
                    />
                  ))}
                </div>
                <span className="text-xs text-slate-400">{strengthLabel[strength]}</span>
              </div>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1 block">
              Confirm Password
            </label>
            <div className="relative">
              <input
                type={showConfirm ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full border border-slate-200 rounded-xl px-4 py-3 pr-11 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#1a3a8f]/40 focus:border-[#1a3a8f] transition"
                placeholder="Repeat password"
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>

              {/* Match checkmark */}
              {confirmPassword.length > 0 && newPassword === confirmPassword && (
                <div className="absolute right-9 top-1/2 -translate-y-1/2">
                  <Check className="w-4 h-4 text-green-500" />
                </div>
              )}
            </div>
          </div>

          {/* Error */}
          {error && (
            <p className="text-red-500 text-sm bg-red-50 border border-red-100 rounded-lg px-4 py-2">
              {error}
            </p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#1a3a8f] hover:bg-[#1e40af] text-white py-3 rounded-xl font-semibold text-sm transition disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>
                Saving...
              </>
            ) : (
              "Set Password & Continue →"
            )}
          </button>

        </form>
      </div>

      <p className="text-xs text-slate-400 mt-6 z-10">© 2026 PlaceRise · Dev Bhoomi Uttarakhand University</p>
    </div>
  );
}