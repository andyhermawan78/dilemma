import { useEffect, useState, FormEvent } from "react";
import { Lock, Eye, EyeOff, X, ShieldCheck, AlertCircle } from "lucide-react";
import { hashTeacherPassword } from "../utils/auth";

interface TeacherAuthModalProps {
  isOpen: boolean;
  mode: "setup" | "unlock";
  storedHash: string | null;
  onClose: () => void;
  onSetupSuccess: (newHash: string) => void;
  onUnlockSuccess: () => void;
}

export function TeacherAuthModal({
  isOpen,
  mode,
  storedHash,
  onClose,
  onSetupSuccess,
  onUnlockSuccess,
}: TeacherAuthModalProps) {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setPassword("");
      setConfirmPassword("");
      setShowPassword(false);
      setError(null);
      setIsSubmitting(false);
    }
  }, [isOpen, mode]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (mode === "setup") {
      if (password.trim().length < 4) {
        setError("Please enter at least 4 characters.");
        return;
      }
      if (password !== confirmPassword) {
        setError("Passwords do not match. Please try again.");
        return;
      }
      setIsSubmitting(true);
      const hash = await hashTeacherPassword(password);
      setIsSubmitting(false);
      onSetupSuccess(hash);
      return;
    }

    // Unlock mode
    if (!password) {
      setError("Please enter your teacher password.");
      return;
    }
    setIsSubmitting(true);
    const candidateHash = await hashTeacherPassword(password);
    setIsSubmitting(false);

    if (candidateHash === storedHash) {
      onUnlockSuccess();
    } else {
      setError("Incorrect password. Please try again.");
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="teacher-auth-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl rounded-3xl bg-white border border-slate-200 shadow-2xl p-6 md:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5">
          <div className="flex items-center gap-3.5">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-100 border border-teal-200 text-teal-800 shrink-0">
              {mode === "setup" ? (
                <ShieldCheck className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Lock className="w-6 h-6" aria-hidden="true" />
              )}
            </span>
            <div>
              <h2
                id="teacher-auth-title"
                className="text-[28px] md:text-[32px] font-bold text-slate-900 leading-tight"
              >
                {mode === "setup"
                  ? "Protect Teacher Panel"
                  : "Teacher Password Required"}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Password Dialog"
            className="min-h-[60px] min-w-[60px] inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500/40 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-7 h-7" aria-hidden="true" />
          </button>
        </div>

        <p className="mt-5 text-[20px] text-slate-700 leading-relaxed">
          {mode === "setup"
            ? "Create a teacher password so only you can open Teacher Controls and edit dilemmas."
            : "Enter your teacher password to open Teacher Controls."}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="teacher-password-input"
              className="block text-[18px] font-semibold text-slate-800 mb-2"
            >
              {mode === "setup" ? "New Teacher Password" : "Teacher Password"}
            </label>
            <div className="relative flex items-center">
              <input
                id="teacher-password-input"
                type={showPassword ? "text" : "password"}
                autoFocus
                autoComplete={mode === "setup" ? "new-password" : "current-password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={
                  mode === "setup" ? "At least 4 characters" : "Enter password"
                }
                className="w-full min-h-[60px] rounded-xl border border-slate-300 bg-slate-50 pl-4 pr-16 text-[20px] text-slate-900 focus:bg-white focus:border-teal-600 focus:outline-none focus:ring-4 focus:ring-teal-500/20"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-2 min-h-[48px] min-w-[48px] inline-flex items-center justify-center rounded-lg text-slate-600 hover:bg-slate-200/70 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/40 cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Eye className="w-5 h-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {mode === "setup" && (
            <div>
              <label
                htmlFor="teacher-password-confirm"
                className="block text-[18px] font-semibold text-slate-800 mb-2"
              >
                Confirm Password
              </label>
              <input
                id="teacher-password-confirm"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Type password again"
                className="w-full min-h-[60px] rounded-xl border border-slate-300 bg-slate-50 px-4 text-[20px] text-slate-900 focus:bg-white focus:border-teal-600 focus:outline-none focus:ring-4 focus:ring-teal-500/20"
              />
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="flex items-center gap-3 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-[18px] font-semibold text-rose-900"
            >
              <AlertCircle className="w-5 h-5 text-rose-700 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <div className="pt-2 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[60px] rounded-xl border border-slate-300 bg-white px-6 py-3 text-[20px] font-semibold text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-slate-400/40 transition-colors cursor-pointer whitespace-nowrap"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="min-h-[60px] inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-8 py-3 text-[20px] font-bold text-white hover:bg-teal-800 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/40 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Lock className="w-5 h-5" aria-hidden="true" />
              <span>
                {mode === "setup" ? "Save & Open Teacher Panel" : "Unlock"}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
