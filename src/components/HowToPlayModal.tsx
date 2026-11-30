import { useEffect } from "react";
import { X, BookOpen, MessageSquare, Compass, CheckCircle2 } from "lucide-react";
import { HOW_TO_USE_IN_CLASS, EXTENSION_ACTIVITIES } from "../data/dilemmas";

interface HowToPlayModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function HowToPlayModal({ isOpen, onClose }: HowToPlayModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const steps = [
    {
      num: "1",
      title: "Read",
      text: "Read the dilemma together. Check the Key Vocabulary words if any word is new.",
      icon: BookOpen,
    },
    {
      num: "2",
      title: "Choose",
      text: "Think quietly, then choose A or B. There is no right or wrong answer.",
      icon: CheckCircle2,
    },
    {
      num: "3",
      title: "Discuss",
      text: "Click Discuss to see 3 questions. Use the Sentence Frames to share your reasons.",
      icon: MessageSquare,
    },
    {
      num: "4",
      title: "Reflect",
      text: "After all 15 cards, look at your class choices and talk about what you learned.",
      icon: Compass,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="how-to-play-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white border border-slate-200 shadow-xl p-6 md:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <h2
              id="how-to-play-title"
              className="text-[32px] md:text-[36px] font-bold text-slate-900 leading-tight"
            >
              How to Play
            </h2>
            <p className="mt-1 text-[20px] text-slate-600">
              Four simple steps for the whole class.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close How to Play"
            className="min-h-[60px] min-w-[60px] inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-7 h-7" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="rounded-xl border border-slate-200 bg-slate-50 p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-blue-700 text-white font-display font-bold text-[20px] tabular-nums">
                    {step.num}
                  </span>
                  <Icon className="w-6 h-6 text-blue-700" aria-hidden="true" />
                  <h3 className="text-[24px] font-bold text-slate-900">
                    {step.title}
                  </h3>
                </div>
                <p className="mt-3 text-[20px] leading-relaxed text-slate-700">
                  {step.text}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 border-t border-slate-200 pt-8">
          <h3 className="text-[24px] font-bold text-slate-900">
            How to Use in Class (Teacher Guide)
          </h3>
          <ul className="mt-4 space-y-3 text-[20px] text-slate-700 leading-relaxed">
            {HOW_TO_USE_IN_CLASS.map((item, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="font-display font-bold text-blue-700 tabular-nums shrink-0">
                  {idx + 1}.
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-8">
          <h3 className="text-[24px] font-bold text-slate-900">
            3 Extension Activities
          </h3>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
            {EXTENSION_ACTIVITIES.map((act, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-slate-200 bg-slate-50 p-5"
              >
                <p className="text-[20px] font-bold text-slate-900">
                  {act.title}
                </p>
                <p className="mt-2 text-[18px] leading-relaxed text-slate-700">
                  {act.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[60px] px-8 py-3 rounded-xl bg-blue-700 text-white text-[20px] font-semibold hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40 transition-colors cursor-pointer whitespace-nowrap"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
}
