import { useState } from "react";
import {
  RotateCcw,
  Settings,
  Maximize2,
  Minimize2,
  ChevronDown,
  ChevronUp,
  Home,
} from "lucide-react";
import {
  DilemmaCard,
  REFLECTION_PROMPTS,
  EXTENSION_ACTIVITIES,
} from "../data/dilemmas";

interface ReflectionScreenProps {
  cards: DilemmaCard[];
  choices: Record<number, "A" | "B">;
  onRestart: () => void;
  onGoHome: () => void;
  onOpenTeacherPanel: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export function ReflectionScreen({
  cards,
  choices,
  onRestart,
  onGoHome,
  onOpenTeacherPanel,
  isFullscreen,
  onToggleFullscreen,
}: ReflectionScreenProps) {
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [showExtensions, setShowExtensions] = useState(false);

  const countA = cards.filter((c) => choices[c.id] === "A").length;
  const countB = cards.filter((c) => choices[c.id] === "B").length;
  const totalAnswered = countA + countB;
  const percentA =
    totalAnswered > 0 ? Math.round((countA / totalAnswered) * 100) : 50;
  const percentB = totalAnswered > 0 ? 100 - percentA : 50;

  const promptPalettes = [
    {
      box: "border-sky-200 bg-sky-50/80",
      label: "text-sky-800",
    },
    {
      box: "border-teal-200 bg-teal-50/80",
      label: "text-teal-800",
    },
    {
      box: "border-indigo-200 bg-indigo-50/80",
      label: "text-indigo-800",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-sky-50/85 via-slate-50 to-indigo-50/60 px-5 py-6 md:px-10 md:py-8">
      <header className="w-full max-w-6xl mx-auto flex items-center justify-between gap-4 pb-6">
        <button
          type="button"
          onClick={onGoHome}
          className="min-h-[60px] inline-flex items-center gap-2 rounded-xl border border-sky-200 bg-white/95 px-5 text-[18px] font-semibold text-slate-700 hover:bg-sky-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500/40 transition-colors cursor-pointer whitespace-nowrap"
        >
          <Home className="w-5 h-5 text-sky-800" aria-hidden="true" />
          <span>Welcome Screen</span>
        </button>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? "Exit Full Screen" : "Enter Full Screen"}
            className="min-h-[60px] min-w-[60px] inline-flex items-center justify-center gap-2 rounded-xl border border-sky-200 bg-white/95 px-4 text-[18px] font-medium text-slate-700 hover:bg-sky-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500/40 transition-colors cursor-pointer whitespace-nowrap"
          >
            {isFullscreen ? (
              <Minimize2 className="w-6 h-6 text-sky-700" aria-hidden="true" />
            ) : (
              <Maximize2 className="w-6 h-6 text-sky-700" aria-hidden="true" />
            )}
            <span className="hidden md:inline">
              {isFullscreen ? "Exit Full Screen" : "Full Screen"}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenTeacherPanel}
            aria-label="Open Teacher Controls"
            className="min-h-[60px] min-w-[60px] inline-flex items-center justify-center gap-2 rounded-xl border border-teal-200 bg-white/95 px-4 text-[18px] font-medium text-slate-700 hover:bg-teal-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/40 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Settings className="w-6 h-6 text-teal-700" aria-hidden="true" />
            <span className="hidden md:inline">Teacher Panel</span>
          </button>
        </div>
      </header>

      <main className="w-full max-w-6xl mx-auto flex-1 space-y-8 pb-10">
        {/* Title & Choice A vs B Summary */}
        <section className="rounded-3xl border border-slate-200 bg-white/95 shadow-sm p-8 md:p-12">
          <p className="text-[20px] font-bold text-teal-800">
            Session Complete · {totalAnswered} of {cards.length} Dilemmas Discussed
          </p>
          <h1 className="mt-2 text-[40px] md:text-[48px] font-extrabold text-slate-900 leading-tight">
            Class Reflection
          </h1>
          <p className="mt-3 text-[22px] text-slate-700">
            Look at your class choices. Remember: strong thinking matters more than which letter you picked.
          </p>

          {/* A vs B Count Summary */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-2xl border-2 border-blue-200 bg-blue-50 p-6 flex items-center justify-between gap-4">
              <div>
                <span className="text-[20px] font-bold text-blue-900">
                  Choice A
                </span>
                <p className="mt-1 text-[18px] text-blue-800">
                  Times the class chose Option A
                </p>
              </div>
              <span className="text-[44px] font-display font-extrabold text-blue-800 tabular-nums">
                {countA}
              </span>
            </div>

            <div className="rounded-2xl border-2 border-amber-200 bg-amber-50 p-6 flex items-center justify-between gap-4">
              <div>
                <span className="text-[20px] font-bold text-amber-950">
                  Choice B
                </span>
                <p className="mt-1 text-[18px] text-amber-900">
                  Times the class chose Option B
                </p>
              </div>
              <span className="text-[44px] font-display font-extrabold text-amber-900 tabular-nums">
                {countB}
              </span>
            </div>
          </div>

          {totalAnswered > 0 && (
            <div className="mt-5">
              <div
                className="h-5 w-full rounded-full overflow-hidden flex bg-slate-200"
                role="img"
                aria-label={`Choice A: ${countA} times (${percentA}%), Choice B: ${countB} times (${percentB}%)`}
              >
                <div
                  className="bg-blue-700 h-full transition-all duration-300"
                  style={{ width: `${percentA}%` }}
                />
                <div
                  className="bg-amber-600 h-full transition-all duration-300"
                  style={{ width: `${percentB}%` }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-[18px] font-semibold text-slate-700 tabular-nums">
                <span>Choice A: {percentA}%</span>
                <span>Choice B: {percentB}%</span>
              </div>
            </div>
          )}

          {/* Review All Card Choices Toggle */}
          <div className="mt-6">
            <button
              type="button"
              onClick={() => setShowBreakdown((prev) => !prev)}
              aria-expanded={showBreakdown}
              className="min-h-[60px] inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-[20px] font-semibold text-slate-800 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40 transition-colors cursor-pointer"
            >
              {showBreakdown ? (
                <ChevronUp className="w-6 h-6" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-6 h-6" aria-hidden="true" />
              )}
              <span>
                {showBreakdown
                  ? "Hide Card-by-Card Choices"
                  : "Review Card-by-Card Choices"}
              </span>
            </button>

            {showBreakdown && (
              <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {cards.map((card, idx) => {
                  const chosen = choices[card.id];
                  return (
                    <div
                      key={card.id}
                      className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-[16px] font-semibold text-slate-500 tabular-nums">
                          {card.icon} Card {idx + 1}
                        </p>
                        <p className="text-[19px] font-bold text-slate-900 truncate">
                          {card.title}
                        </p>
                      </div>
                      <span
                        className={`inline-flex h-10 min-w-[44px] items-center justify-center rounded-lg px-3 font-display font-bold text-[18px] shrink-0 ${
                          chosen === "A"
                            ? "bg-blue-700 text-white"
                            : chosen === "B"
                            ? "bg-amber-700 text-white"
                            : "bg-slate-200 text-slate-600"
                        }`}
                      >
                        {chosen ?? "—"}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* 3 Reflection Prompts */}
        <section className="rounded-3xl border border-slate-200 bg-white/95 shadow-sm p-8 md:p-12">
          <h2 className="text-[32px] font-bold text-slate-900">
            Final Discussion Questions
          </h2>
          <p className="mt-2 text-[20px] text-slate-600">
            Discuss these three questions together as a class or in small groups.
          </p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {REFLECTION_PROMPTS.map((promptText, idx) => {
              const p = promptPalettes[idx % promptPalettes.length];
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border p-6 flex flex-col justify-between ${p.box}`}
                >
                  <span className={`text-[18px] font-bold tabular-nums ${p.label}`}>
                    Question {idx + 1}
                  </span>
                  <p className="mt-3 text-[24px] md:text-[26px] font-bold text-slate-900 leading-snug">
                    {promptText}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Actions & Optional Extension Activities */}
        <section className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setShowExtensions((prev) => !prev)}
            aria-expanded={showExtensions}
            className="min-h-[64px] inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-7 py-3 text-[20px] font-semibold text-slate-800 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40 transition-colors cursor-pointer"
          >
            {showExtensions ? (
              <ChevronUp className="w-6 h-6" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-6 h-6" aria-hidden="true" />
            )}
            <span>Extension Activities (3 Ideas)</span>
          </button>

          <button
            type="button"
            onClick={onRestart}
            className="min-h-[64px] inline-flex items-center justify-center gap-3 rounded-xl bg-blue-700 px-10 py-4 text-[22px] font-bold text-white hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40 transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-6 h-6" aria-hidden="true" />
            <span>Restart Game</span>
          </button>
        </section>

        {showExtensions && (
          <section className="rounded-3xl border border-slate-200 bg-white shadow-sm p-8">
            <h2 className="text-[28px] font-bold text-slate-900">
              Extension Activities
            </h2>
            <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-5">
              {EXTENSION_ACTIVITIES.map((act, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-6"
                >
                  <p className="text-[20px] font-bold text-slate-900">
                    {idx + 1}. {act.title}
                  </p>
                  <p className="mt-2 text-[20px] leading-relaxed text-slate-700">
                    {act.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
