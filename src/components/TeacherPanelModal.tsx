import { useEffect, useState, FormEvent } from "react";
import { X, Shuffle, RotateCcw, Download, Check, Pencil, Lock, KeyRound } from "lucide-react";
import { DilemmaCard } from "../data/dilemmas";
import { hashTeacherPassword } from "../utils/auth";

interface TeacherPanelModalProps {
  isOpen: boolean;
  onClose: () => void;
  showSentenceFrames: boolean;
  onToggleSentenceFrames: () => void;
  showVocabulary: boolean;
  onToggleVocabulary: () => void;
  onShuffleCards: () => void;
  onResetProgress: () => void;
  onOpenEditor: () => void;
  onLockPanel: () => void;
  onChangePassword: (newHash: string) => void;
  cards: DilemmaCard[];
  currentIndex: number;
  choices: Record<number, "A" | "B">;
  onJumpToCard: (index: number) => void;
}

export function TeacherPanelModal({
  isOpen,
  onClose,
  showSentenceFrames,
  onToggleSentenceFrames,
  showVocabulary,
  onToggleVocabulary,
  onShuffleCards,
  onResetProgress,
  onOpenEditor,
  onLockPanel,
  onChangePassword,
  cards,
  currentIndex,
  choices,
  onJumpToCard,
}: TeacherPanelModalProps) {
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setStatusMessage(null);
      setShowPasswordForm(false);
      setNewPassword("");
      setConfirmPassword("");
      setPasswordError(null);
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleShuffle = () => {
    onShuffleCards();
    setStatusMessage("Cards shuffled and restarted at Card 1.");
  };

  const handleReset = () => {
    onResetProgress();
    setStatusMessage("All class choices cleared. Back to Card 1.");
  };

  const handlePasswordSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setPasswordError(null);
    if (newPassword.trim().length < 4) {
      setPasswordError("Please enter at least 4 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError("Passwords do not match.");
      return;
    }
    const hash = await hashTeacherPassword(newPassword);
    onChangePassword(hash);
    setShowPasswordForm(false);
    setNewPassword("");
    setConfirmPassword("");
    setStatusMessage("Teacher password updated.");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="teacher-panel-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-slate-200 shadow-xl p-6 md:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <h2
              id="teacher-panel-title"
              className="text-[32px] font-bold text-slate-900 leading-tight"
            >
              Teacher Controls
            </h2>
            <p className="mt-1 text-[20px] text-slate-600">
              Adjust classroom supports, edit dilemmas, or manage cards.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Teacher Controls"
            className="min-h-[60px] min-w-[60px] inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500/40 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-7 h-7" aria-hidden="true" />
          </button>
        </div>

        {statusMessage && (
          <div
            role="status"
            className="mt-6 flex items-center gap-3 rounded-xl border border-teal-200 bg-teal-50 px-5 py-4 text-[20px] font-medium text-teal-900"
          >
            <Check className="w-6 h-6 text-teal-700 shrink-0" aria-hidden="true" />
            <span>{statusMessage}</span>
          </div>
        )}

        <div className="mt-8 space-y-4">
          <h3 className="text-[22px] font-bold text-slate-900">
            On-Screen Language Supports
          </h3>

          <button
            type="button"
            role="switch"
            aria-checked={showSentenceFrames}
            onClick={onToggleSentenceFrames}
            className="w-full min-h-[68px] flex items-center justify-between gap-4 rounded-2xl border border-indigo-200 bg-indigo-50/60 px-6 py-4 text-left hover:bg-indigo-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-500/40 transition-colors cursor-pointer"
          >
            <div>
              <span className="block text-[20px] font-semibold text-slate-900">
                Show sentence frames
              </span>
              <span className="block text-[18px] text-slate-600">
                Display speaking starters on the dilemma screen.
              </span>
            </div>
            <span
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-[18px] font-semibold whitespace-nowrap shrink-0 ${
                showSentenceFrames
                  ? "bg-indigo-700 text-white"
                  : "bg-slate-200 text-slate-700"
              }`}
            >
              {showSentenceFrames ? "ON" : "OFF"}
            </span>
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={showVocabulary}
            onClick={onToggleVocabulary}
            className="w-full min-h-[68px] flex items-center justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/60 px-6 py-4 text-left hover:bg-emerald-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/40 transition-colors cursor-pointer"
          >
            <div>
              <span className="block text-[20px] font-semibold text-slate-900">
                Show vocabulary
              </span>
              <span className="block text-[18px] text-slate-600">
                Display Key Vocabulary definitions on each card.
              </span>
            </div>
            <span
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-[18px] font-semibold whitespace-nowrap shrink-0 ${
                showVocabulary
                  ? "bg-emerald-700 text-white"
                  : "bg-slate-200 text-slate-700"
              }`}
            >
              {showVocabulary ? "ON" : "OFF"}
            </span>
          </button>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-8">
          <h3 className="text-[22px] font-bold text-slate-900">
            Deck &amp; Session Actions
          </h3>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenEditor();
              }}
              className="min-h-[64px] inline-flex items-center justify-center gap-2.5 rounded-xl border border-sky-300 bg-sky-50 px-5 py-3 text-[20px] font-bold text-sky-900 hover:bg-sky-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500/40 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Pencil className="w-5 h-5 text-sky-800" aria-hidden="true" />
              <span>Edit dilemmas</span>
            </button>

            <button
              type="button"
              onClick={handleShuffle}
              className="min-h-[64px] inline-flex items-center justify-center gap-2.5 rounded-xl border border-slate-300 bg-white px-5 py-3 text-[20px] font-semibold text-slate-900 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Shuffle className="w-5 h-5 text-slate-700" aria-hidden="true" />
              <span>Shuffle cards</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="min-h-[64px] inline-flex items-center justify-center gap-2.5 rounded-xl border border-slate-300 bg-white px-5 py-3 text-[20px] font-semibold text-slate-900 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40 transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-5 h-5 text-slate-700" aria-hidden="true" />
              <span>Reset progress</span>
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-8">
          <h3 className="text-[22px] font-bold text-slate-900">
            Jump to a Card
          </h3>
          <p className="mt-1 text-[18px] text-slate-600">
            Select any dilemma number to open it directly.
          </p>
          <div className="mt-4 grid grid-cols-5 sm:grid-cols-8 gap-2.5">
            {cards.map((card, index) => {
              const choice = choices[card.id];
              const isCurrent = index === currentIndex;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => {
                    onJumpToCard(index);
                    onClose();
                  }}
                  aria-label={`Jump to Card ${index + 1}: ${card.title}`}
                  className={`min-h-[60px] rounded-xl border text-[20px] font-bold tabular-nums transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40 ${
                    isCurrent
                      ? "bg-slate-900 text-white border-slate-900"
                      : choice === "A"
                      ? "bg-blue-50 text-blue-800 border-blue-300 hover:bg-blue-100"
                      : choice === "B"
                      ? "bg-amber-50 text-amber-900 border-amber-300 hover:bg-amber-100"
                      : "bg-white text-slate-800 border-slate-300 hover:bg-slate-100"
                  }`}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>
        </div>

        {/* Teacher Password & Lock Controls */}
        <div className="mt-8 border-t border-slate-200 pt-8">
          <h3 className="text-[22px] font-bold text-slate-900">
            Teacher Access Lock
          </h3>
          <p className="mt-1 text-[18px] text-slate-600">
            Lock Teacher Controls when students use this screen.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onLockPanel}
              className="min-h-[60px] inline-flex items-center justify-center gap-2.5 rounded-xl border border-teal-300 bg-teal-50 px-6 py-3 text-[19px] font-bold text-teal-950 hover:bg-teal-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/40 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Lock className="w-5 h-5 text-teal-800" aria-hidden="true" />
              <span>Lock Teacher Panel</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setShowPasswordForm((prev) => !prev);
                setPasswordError(null);
              }}
              aria-expanded={showPasswordForm}
              className="min-h-[60px] inline-flex items-center justify-center gap-2.5 rounded-xl border border-slate-300 bg-white px-6 py-3 text-[19px] font-semibold text-slate-800 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40 transition-colors cursor-pointer whitespace-nowrap"
            >
              <KeyRound className="w-5 h-5 text-slate-700" aria-hidden="true" />
              <span>Change Password</span>
            </button>
          </div>

          {showPasswordForm && (
            <form
              onSubmit={handlePasswordSubmit}
              className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-5 space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="block text-[17px] font-semibold text-slate-800 mb-1.5">
                    New Password
                  </span>
                  <input
                    type="password"
                    autoComplete="new-password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="At least 4 characters"
                    className="w-full min-h-[52px] rounded-xl border border-slate-300 bg-white px-4 text-[18px] text-slate-900 focus:border-teal-600 focus:outline-none"
                  />
                </label>

                <label className="block">
                  <span className="block text-[17px] font-semibold text-slate-800 mb-1.5">
                    Confirm New Password
                  </span>
                  <input
                    type="password"
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repeat password"
                    className="w-full min-h-[52px] rounded-xl border border-slate-300 bg-white px-4 text-[18px] text-slate-900 focus:border-teal-600 focus:outline-none"
                  />
                </label>
              </div>

              {passwordError && (
                <p role="alert" className="text-[17px] font-semibold text-rose-800">
                  {passwordError}
                </p>
              )}

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowPasswordForm(false)}
                  className="min-h-[52px] rounded-xl border border-slate-300 bg-white px-5 text-[18px] font-semibold text-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-[52px] rounded-xl bg-teal-700 px-6 text-[18px] font-bold text-white hover:bg-teal-800 cursor-pointer"
                >
                  Update Password
                </button>
              </div>
            </form>
          )}
        </div>

        <div className="mt-8 border-t border-slate-200 pt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <a
            href="/moral-dilemma-challenge.html"
            download="moral-dilemma-challenge.html"
            className="min-h-[60px] inline-flex items-center justify-center gap-3 rounded-xl border border-slate-300 bg-slate-50 px-6 py-3 text-[18px] font-semibold text-slate-800 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40 transition-colors whitespace-nowrap"
          >
            <Download className="w-5 h-5" aria-hidden="true" />
            <span>Download Single HTML File</span>
          </a>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[60px] px-8 py-3 rounded-xl bg-blue-700 text-white text-[20px] font-semibold hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40 transition-colors cursor-pointer whitespace-nowrap"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
