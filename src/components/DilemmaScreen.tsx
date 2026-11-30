import { useState } from "react";
import {
  MessageSquare,
  ChevronRight,
  ChevronLeft,
  Settings,
  Maximize2,
  Minimize2,
  BookOpen,
  Lightbulb,
  CheckCircle2,
  Home,
  Pencil,
  RotateCcw,
} from "lucide-react";
import {
  DilemmaCard,
  SENTENCE_FRAMES,
  getThemePalette,
} from "../data/dilemmas";

interface DilemmaScreenProps {
  card: DilemmaCard;
  currentIndex: number;
  totalCards: number;
  selectedChoice: "A" | "B" | undefined;
  onSelectChoice: (choice: "A" | "B") => void;
  onNext: () => void;
  onPrev: () => void;
  onGoHome: () => void;
  onReset: () => void;
  showSentenceFrames: boolean;
  showVocabulary: boolean;
  vocabDefinitions: Record<string, string>;
  onOpenTeacherPanel: () => void;
  onEditCurrentCard: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

const CORE_VOCABULARY_BANK = [
  "dilemma",
  "loyalty",
  "integrity",
  "consequence",
  "perspective",
  "values",
  "empathy",
  "peer pressure",
  "temptation",
  "fairness",
  "responsibility",
  "bystander",
];

export function DilemmaScreen({
  card,
  currentIndex,
  totalCards,
  selectedChoice,
  onSelectChoice,
  onNext,
  onPrev,
  onGoHome,
  onReset,
  showSentenceFrames,
  showVocabulary,
  vocabDefinitions,
  onOpenTeacherPanel,
  onEditCurrentCard,
  isFullscreen,
  onToggleFullscreen,
}: DilemmaScreenProps) {
  const [showDiscuss, setShowDiscuss] = useState(false);
  const [showTeacherNotes, setShowTeacherNotes] = useState(false);
  const [showFullBank, setShowFullBank] = useState(false);

  const progressPercent = Math.round(((currentIndex + 1) / totalCards) * 100);
  const hasSupportSidebar = showVocabulary || showSentenceFrames;
  const isLastCard = currentIndex === totalCards - 1;
  const palette = getThemePalette(card.id);

  const handleCardNavigation = (action: () => void) => {
    setShowDiscuss(false);
    setShowTeacherNotes(false);
    action();
  };

  const getDefinition = (word: string) => {
    const key = word.trim().toLowerCase();
    return vocabDefinitions[key] || "Important word for this dilemma.";
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-sky-50/85 via-slate-50 to-teal-50/65 px-5 py-6 md:px-10 md:py-8">
      {/* Top Bar: Progress & Essential Room Controls */}
      <header className="w-full max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-4 pb-6">
        <div className="flex items-center gap-5 min-w-[240px] flex-1 max-w-xl">
          <button
            type="button"
            onClick={onGoHome}
            aria-label="Back to Welcome Screen"
            className="min-h-[60px] min-w-[60px] inline-flex items-center justify-center rounded-xl border border-sky-200 bg-white/95 text-slate-700 hover:bg-sky-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500/40 transition-colors cursor-pointer shrink-0"
          >
            <Home className="w-6 h-6 text-sky-800" aria-hidden="true" />
          </button>

          <div className="flex-1">
            <div className="flex items-center justify-between gap-3 mb-2">
              <span className="text-[20px] font-bold text-slate-900 tabular-nums whitespace-nowrap">
                Card {currentIndex + 1} of {totalCards}
              </span>
              <span className="text-[18px] font-semibold text-slate-600 tabular-nums whitespace-nowrap">
                {progressPercent}%
              </span>
            </div>
            <div
              className="h-3.5 w-full rounded-full bg-white border border-slate-200 overflow-hidden"
              role="progressbar"
              aria-valuenow={currentIndex + 1}
              aria-valuemin={1}
              aria-valuemax={totalCards}
              aria-label={`Progress: Card ${currentIndex + 1} of ${totalCards}`}
            >
              <div
                className={`h-full rounded-full transition-all duration-300 ${palette.progressFill}`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onReset}
            aria-label="Reset game progress"
            className="min-h-[60px] min-w-[60px] inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white/95 px-4 text-[18px] font-medium text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-slate-400/40 transition-colors cursor-pointer whitespace-nowrap"
          >
            <RotateCcw className="w-5 h-5 text-slate-700" aria-hidden="true" />
            <span className="hidden md:inline">Reset</span>
          </button>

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

      {/* Main Content Stage */}
      <main
        className={`w-full mx-auto flex-1 grid gap-8 items-start ${
          hasSupportSidebar
            ? "max-w-[1440px] lg:grid-cols-[1fr_390px] xl:grid-cols-[1fr_420px]"
            : "max-w-4xl grid-cols-1"
        }`}
      >
        {/* Primary Dilemma Card */}
        <section
          aria-labelledby="dilemma-card-title"
          className="rounded-3xl border border-slate-200/90 bg-white shadow-sm p-6 md:p-10"
        >
          {/* Card Header Metadata */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 text-[20px] md:text-[22px] font-semibold">
              <span
                role="img"
                aria-label={card.theme}
                className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border text-[26px] leading-none shrink-0 ${palette.iconBg}`}
              >
                {card.icon}
              </span>
              <span className={`tabular-nums ${palette.kickerText}`}>
                Card {currentIndex + 1}
              </span>
              <span className="text-slate-400" aria-hidden="true">
                ·
              </span>
              <span className={palette.kickerText}>{card.theme}</span>
            </div>
          </div>

          <h1
            id="dilemma-card-title"
            className="mt-4 text-[36px] md:text-[42px] font-extrabold text-slate-900 leading-tight tracking-tight"
          >
            {card.title}
          </h1>

          {/* Large Shaded Prompt Box (Calming Theme Tint) */}
          <div
            className={`mt-6 rounded-2xl border p-6 md:p-8 ${palette.promptBg} ${palette.promptBorder}`}
          >
            <p className="text-[28px] lg:text-[30px] leading-[1.45] font-medium text-slate-900">
              {card.prompt}
            </p>
          </div>

          {/* Choice Buttons A (Blue) & B (Amber) */}
          <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => onSelectChoice("A")}
              aria-pressed={selectedChoice === "A"}
              className={`min-h-[96px] rounded-2xl border-2 p-5 text-left flex items-start gap-4 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40 ${
                selectedChoice === "A"
                  ? "border-blue-700 bg-blue-50 shadow-sm opacity-100"
                  : selectedChoice === "B"
                  ? "border-slate-200 bg-white opacity-45 hover:opacity-85 hover:border-blue-400"
                  : "border-blue-300 bg-blue-50/60 hover:bg-blue-50 hover:border-blue-600"
              }`}
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-700 text-white font-display font-extrabold text-[24px] shrink-0">
                A
              </span>
              <span className="flex-1">
                <span className="block text-[22px] font-semibold text-slate-900 leading-snug">
                  {card.choices.A}
                </span>
                {selectedChoice === "A" && (
                  <span className="mt-2 inline-flex items-center gap-1.5 text-[18px] font-bold text-blue-800">
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                    Selected
                  </span>
                )}
              </span>
            </button>

            <button
              type="button"
              onClick={() => onSelectChoice("B")}
              aria-pressed={selectedChoice === "B"}
              className={`min-h-[96px] rounded-2xl border-2 p-5 text-left flex items-start gap-4 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-500/40 ${
                selectedChoice === "B"
                  ? "border-amber-700 bg-amber-50 shadow-sm opacity-100"
                  : selectedChoice === "A"
                  ? "border-slate-200 bg-white opacity-45 hover:opacity-85 hover:border-amber-400"
                  : "border-amber-300 bg-amber-50/60 hover:bg-amber-50 hover:border-amber-600"
              }`}
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-amber-700 text-white font-display font-extrabold text-[24px] shrink-0">
                B
              </span>
              <span className="flex-1">
                <span className="block text-[22px] font-semibold text-slate-900 leading-snug">
                  {card.choices.B}
                </span>
                {selectedChoice === "B" && (
                  <span className="mt-2 inline-flex items-center gap-1.5 text-[18px] font-bold text-amber-900">
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                    Selected
                  </span>
                )}
              </span>
            </button>
          </div>

          {/* Neutral Encouragement Message after Choice */}
          {selectedChoice && (
            <div
              role="status"
              className={`mt-6 rounded-xl border px-6 py-4 flex items-center gap-3 text-[22px] font-semibold text-slate-900 ${
                selectedChoice === "A"
                  ? "border-blue-200 bg-blue-50/70"
                  : "border-amber-200 bg-amber-50/70"
              }`}
            >
              <CheckCircle2
                className={`w-6 h-6 shrink-0 ${
                  selectedChoice === "A" ? "text-blue-700" : "text-amber-700"
                }`}
                aria-hidden="true"
              />
              <span>Good choice! Now explain your thinking.</span>
            </div>
          )}

          {/* Action Controls Row */}
          <div className="mt-7 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled={!selectedChoice}
                onClick={() => setShowDiscuss((prev) => !prev)}
                aria-expanded={showDiscuss}
                className={`min-h-[60px] inline-flex items-center justify-center gap-2.5 rounded-xl px-6 py-3 text-[20px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40 whitespace-nowrap ${
                  selectedChoice
                    ? showDiscuss
                      ? "bg-slate-900 text-white hover:bg-slate-800 cursor-pointer"
                      : "bg-blue-700 text-white hover:bg-blue-800 cursor-pointer"
                    : "bg-slate-200 text-slate-500 cursor-not-allowed"
                }`}
              >
                <MessageSquare className="w-6 h-6" aria-hidden="true" />
                <span>
                  {showDiscuss ? "Hide Discussion Questions" : "Discuss"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setShowTeacherNotes((prev) => !prev)}
                aria-expanded={showTeacherNotes}
                className={`min-h-[60px] inline-flex items-center justify-center gap-2.5 rounded-xl border px-5 py-3 text-[20px] font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/40 whitespace-nowrap ${
                  showTeacherNotes
                    ? "border-teal-800 bg-teal-800 text-white"
                    : "border-teal-300 bg-teal-50/70 text-teal-950 hover:bg-teal-100"
                }`}
              >
                <Lightbulb className="w-6 h-6" aria-hidden="true" />
                <span>Teacher Notes</span>
              </button>
            </div>

            <div className="flex items-center gap-3">
              {currentIndex > 0 && (
                <button
                  type="button"
                  onClick={() => handleCardNavigation(onPrev)}
                  className="min-h-[60px] inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-[20px] font-semibold text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ChevronLeft className="w-6 h-6" aria-hidden="true" />
                  <span>Previous</span>
                </button>
              )}

              {selectedChoice && (
                <button
                  type="button"
                  onClick={() => handleCardNavigation(onNext)}
                  className="min-h-[60px] inline-flex items-center justify-center gap-2 rounded-xl bg-teal-800 px-7 py-3 text-[20px] font-bold text-white hover:bg-teal-900 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/40 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>
                    {isLastCard ? "Finish & Reflect" : "Next Card"}
                  </span>
                  <ChevronRight className="w-6 h-6" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {!selectedChoice && (
            <p className="mt-3 text-[18px] text-slate-500">
              Choose A or B to open Discuss and Next Card.
            </p>
          )}

          {/* Discussion Questions Reveal */}
          {selectedChoice && showDiscuss && (
            <div className="mt-6 rounded-2xl border border-sky-200 bg-sky-50/80 p-6 md:p-7">
              <h2 className="text-[24px] font-bold text-slate-900">
                Class Discussion Questions
              </h2>
              <ol className="mt-4 space-y-3">
                {card.questions.map((question, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-[22px] leading-relaxed text-slate-900"
                  >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-sky-700 text-white font-display font-bold text-[18px] tabular-nums shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{question}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Teacher Notes Toggle Panel (Hidden by Default) */}
          {showTeacherNotes && (
            <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/70 p-6 md:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-[22px] font-bold text-slate-900">
                  Teacher Notes
                </h2>
                <button
                  type="button"
                  onClick={onEditCurrentCard}
                  className="min-h-[48px] inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-white px-4 py-2 text-[17px] font-semibold text-slate-800 hover:bg-amber-100/70 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-amber-500/40 transition-colors cursor-pointer"
                >
                  <Pencil className="w-4 h-4" aria-hidden="true" />
                  <span>Edit This Card</span>
                </button>
              </div>
              <p className="mt-3 text-[20px] text-slate-800 leading-relaxed">
                <span className="font-bold">Facilitation Tip: </span>
                {card.tip}
              </p>
              <div className="mt-5 pt-4 border-t border-amber-200/80">
                <p className="text-[18px] font-bold text-slate-700">
                  Card Key Vocabulary:
                </p>
                <ul className="mt-2 space-y-2">
                  {card.vocabulary.map((word, idx) => (
                    <li key={`${word}-${idx}`} className="text-[20px] text-slate-800">
                      <span className="font-bold capitalize">{word}:</span>{" "}
                      {getDefinition(word)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </section>

        {/* Language Support Deck (Calming Sage Mint & Soft Lavender) */}
        {hasSupportSidebar && (
          <aside className="space-y-6" aria-label="Language Support">
            {showVocabulary && (
              <div className="rounded-3xl border border-emerald-200 bg-emerald-50/55 shadow-sm p-6 md:p-7">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 border border-emerald-200">
                    <BookOpen
                      className="w-5 h-5 text-emerald-800 shrink-0"
                      aria-hidden="true"
                    />
                  </span>
                  <h2 className="text-[24px] font-bold text-emerald-950">
                    Key Vocabulary
                  </h2>
                </div>

                <dl className="mt-5 space-y-4">
                  {card.vocabulary.map((word, idx) => (
                    <div
                      key={`${word}-${idx}`}
                      className="rounded-xl bg-white/90 border border-emerald-100 px-4 py-3"
                    >
                      <dt className="text-[21px] font-bold text-emerald-950 capitalize">
                        {word}
                      </dt>
                      <dd className="mt-1 text-[20px] leading-snug text-slate-700">
                        {getDefinition(word)}
                      </dd>
                    </div>
                  ))}
                </dl>

                <button
                  type="button"
                  onClick={() => setShowFullBank((prev) => !prev)}
                  aria-expanded={showFullBank}
                  className="mt-5 w-full min-h-[60px] rounded-xl border border-emerald-300 bg-white px-4 py-3 text-[18px] font-semibold text-emerald-950 hover:bg-emerald-100/60 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/40 transition-colors cursor-pointer"
                >
                  {showFullBank
                    ? "Hide Full Word Bank"
                    : "Show Full Vocabulary Bank (12 Words)"}
                </button>

                {showFullBank && (
                  <dl className="mt-4 pt-4 border-t border-emerald-200 space-y-3 max-h-80 overflow-y-auto pr-1">
                    {CORE_VOCABULARY_BANK.map((word) => (
                      <div key={word}>
                        <dt className="text-[19px] font-bold text-emerald-950 capitalize">
                          {word}
                        </dt>
                        <dd className="text-[18px] text-slate-700">
                          {getDefinition(word)}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            )}

            {showSentenceFrames && (
              <div className="rounded-3xl border border-indigo-200 bg-indigo-50/55 shadow-sm p-6 md:p-7">
                <h2 className="text-[24px] font-bold text-indigo-950">
                  Sentence Frames
                </h2>
                <p className="mt-1 text-[18px] text-indigo-900/80">
                  Use these starters to share your ideas:
                </p>

                <ul className="mt-4 space-y-3">
                  {SENTENCE_FRAMES.map((frame) => (
                    <li
                      key={frame.functionLabel}
                      className="rounded-xl bg-white/95 border border-indigo-100 px-4 py-3"
                    >
                      <span className="block text-[16px] font-semibold text-indigo-800">
                        {frame.functionLabel}
                      </span>
                      <span className="mt-0.5 block text-[20px] font-semibold text-slate-900">
                        {frame.starter}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
        )}
      </main>
    </div>
  );
}
