import { HelpCircle, Play, Settings, Maximize2, Minimize2, RotateCcw } from "lucide-react";

interface WelcomeScreenProps {
  onStart: () => void;
  onOpenHowToPlay: () => void;
  onOpenTeacherPanel: () => void;
  onReset: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  answeredCount: number;
  totalCards: number;
}

export function WelcomeScreen({
  onStart,
  onOpenHowToPlay,
  onOpenTeacherPanel,
  onReset,
  isFullscreen,
  onToggleFullscreen,
  answeredCount,
  totalCards,
}: WelcomeScreenProps) {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-gradient-to-br from-sky-50 via-teal-50/45 to-indigo-50/60 px-6 py-8 md:px-12 md:py-10">
      <header className="w-full max-w-6xl mx-auto flex items-center justify-between gap-6">
        <span className="text-[20px] font-display font-semibold text-teal-900 whitespace-nowrap shrink-0">
          IB MYP Phase 1–2 | Grade 9
        </span>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? "Exit Full Screen" : "Enter Full Screen"}
            className="min-h-[60px] min-w-[60px] inline-flex items-center justify-center gap-2 rounded-xl border border-sky-200 bg-white/90 px-4 text-[18px] font-medium text-slate-700 hover:bg-sky-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500/40 transition-colors cursor-pointer whitespace-nowrap"
          >
            {isFullscreen ? (
              <Minimize2 className="w-6 h-6 text-sky-700" aria-hidden="true" />
            ) : (
              <Maximize2 className="w-6 h-6 text-sky-700" aria-hidden="true" />
            )}
            <span className="hidden sm:inline">
              {isFullscreen ? "Exit Full Screen" : "Full Screen"}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenTeacherPanel}
            aria-label="Open Teacher Controls"
            className="min-h-[60px] min-w-[60px] inline-flex items-center justify-center gap-2 rounded-xl border border-sky-200 bg-white/90 px-4 text-[18px] font-medium text-slate-700 hover:bg-sky-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500/40 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Settings className="w-6 h-6 text-teal-700" aria-hidden="true" />
            <span className="hidden sm:inline">Teacher Panel</span>
          </button>
        </div>
      </header>

      <main className="w-full max-w-5xl mx-auto my-auto py-8">
        <div className="rounded-3xl border border-sky-200/80 bg-white/95 shadow-sm p-8 md:p-14 lg:p-16">
          <p className="text-[20px] md:text-[22px] font-bold text-teal-800">
            IB MYP Phase 1–2 | Grade 9
          </p>

          <h1 className="mt-4 text-[40px] md:text-[52px] lg:text-[56px] font-extrabold text-slate-900 leading-[1.12] tracking-tight max-w-4xl">
            What Would You Do? — Moral Dilemma Challenge
          </h1>

          <p className="mt-6 text-[24px] md:text-[28px] text-slate-700 leading-relaxed max-w-3xl">
            Read the dilemma. Choose A or B. Then discuss: Why?
          </p>

          <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-2xl border border-sky-200 bg-sky-50/75 p-5">
              <span className="text-[18px] font-bold text-sky-900 tabular-nums">
                01. Read
              </span>
              <p className="mt-1.5 text-[19px] text-slate-700 leading-snug">
                Understand the story and new words.
              </p>
            </div>
            <div className="rounded-2xl border border-teal-200 bg-teal-50/75 p-5">
              <span className="text-[18px] font-bold text-teal-900 tabular-nums">
                02. Choose
              </span>
              <p className="mt-1.5 text-[19px] text-slate-700 leading-snug">
                Pick Choice A or Choice B.
              </p>
            </div>
            <div className="rounded-2xl border border-indigo-200 bg-indigo-50/75 p-5">
              <span className="text-[18px] font-bold text-indigo-900 tabular-nums">
                03. Discuss
              </span>
              <p className="mt-1.5 text-[19px] text-slate-700 leading-snug">
                Share your thinking with the class.
              </p>
            </div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50/75 p-5">
              <span className="text-[18px] font-bold text-amber-900 tabular-nums">
                04. Reflect
              </span>
              <p className="mt-1.5 text-[19px] text-slate-700 leading-snug">
                Look back at your hardest choices.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-4">
            <button
              type="button"
              onClick={onStart}
              className="min-h-[68px] inline-flex items-center justify-center gap-3 rounded-xl bg-blue-700 px-10 py-4 text-[22px] font-bold text-white hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Play className="w-6 h-6 fill-current" aria-hidden="true" />
              <span>
                {answeredCount > 0 && answeredCount < totalCards
                  ? "Continue Game"
                  : "Start Game"}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenHowToPlay}
              className="min-h-[68px] inline-flex items-center justify-center gap-3 rounded-xl border-2 border-teal-300 bg-teal-50/70 px-8 py-4 text-[22px] font-semibold text-teal-950 hover:bg-teal-100/80 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/40 transition-colors cursor-pointer whitespace-nowrap"
            >
              <HelpCircle className="w-6 h-6 text-teal-800" aria-hidden="true" />
              <span>How to Play</span>
            </button>

            {answeredCount > 0 && (
              <button
                type="button"
                onClick={onReset}
                className="min-h-[68px] inline-flex items-center justify-center gap-3 rounded-xl border border-slate-300 bg-white px-7 py-4 text-[20px] font-semibold text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-slate-400/40 transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-5 h-5 text-slate-700" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>
      </main>

      <footer className="w-full max-w-6xl mx-auto text-center sm:text-left">
        <p className="text-[18px] text-slate-600 tabular-nums">
          {totalCards} Classroom Moral Dilemmas · No right or wrong answers — focus on your reasoning.
        </p>
      </footer>
    </div>
  );
}
