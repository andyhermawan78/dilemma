import { useEffect, useState } from "react";
import { X, Plus, Trash2, RotateCcw, Check } from "lucide-react";
import { DilemmaCard, VOCABULARY_DEFINITIONS } from "../data/dilemmas";

interface DilemmaEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  cards: DilemmaCard[];
  initialCardIndex: number;
  customDefinitions: Record<string, string>;
  onSave: (
    updatedCards: DilemmaCard[],
    updatedDefinitions: Record<string, string>
  ) => void;
  onRestoreDefaults: () => void;
}

const EMOJI_PRESETS = ["🤝", "🔒", "📚", "💬", "⚖️", "🌱", "💰", "🏆", "💝", "🌟"];

export function DilemmaEditorModal({
  isOpen,
  onClose,
  cards,
  initialCardIndex,
  customDefinitions,
  onSave,
  onRestoreDefaults,
}: DilemmaEditorModalProps) {
  const [draftCards, setDraftCards] = useState<DilemmaCard[]>(cards);
  const [draftDefs, setDraftDefs] = useState<Record<string, string>>({
    ...VOCABULARY_DEFINITIONS,
    ...customDefinitions,
  });
  const [selectedIndex, setSelectedIndex] = useState<number>(initialCardIndex);
  const [confirmRestore, setConfirmRestore] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setDraftCards(cards.map((c) => ({
        ...c,
        choices: { ...c.choices },
        questions: [...c.questions] as [string, string, string],
        vocabulary: [...c.vocabulary] as [string, string, string],
      })));
      setDraftDefs({ ...VOCABULARY_DEFINITIONS, ...customDefinitions });
      setSelectedIndex(
        initialCardIndex >= 0 && initialCardIndex < cards.length
          ? initialCardIndex
          : 0
      );
      setConfirmRestore(false);
    }
  }, [isOpen, cards, initialCardIndex, customDefinitions]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeCard = draftCards[selectedIndex] ?? draftCards[0];

  const updateActiveCard = (updater: (card: DilemmaCard) => DilemmaCard) => {
    setDraftCards((prev) =>
      prev.map((card, idx) => (idx === selectedIndex ? updater(card) : card))
    );
  };

  const handleAddCard = () => {
    const maxId = draftCards.reduce((max, c) => Math.max(max, c.id), 0);
    const newCard: DilemmaCard = {
      id: maxId + 1,
      title: "New Classroom Dilemma",
      theme: "Values & Choices",
      icon: "🌟",
      prompt:
        "Write a short story here (3 to 5 simple sentences) describing a hard choice between two options.",
      choices: {
        A: "First option.",
        B: "Second option.",
      },
      questions: [
        "What is the problem?",
        "What are your choices?",
        "What would you do? Why?",
      ],
      vocabulary: ["dilemma", "fairness", "consequence"],
      tip: "Ask: What is the strongest reason for each choice?",
    };
    const nextCards = [...draftCards, newCard];
    setDraftCards(nextCards);
    setSelectedIndex(nextCards.length - 1);
  };

  const handleDeleteActiveCard = () => {
    if (draftCards.length <= 1) return;
    const nextCards = draftCards.filter((_, idx) => idx !== selectedIndex);
    setDraftCards(nextCards);
    setSelectedIndex(Math.max(0, selectedIndex - 1));
  };

  const handleSaveAndClose = () => {
    onSave(draftCards, draftDefs);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-3 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dilemma-editor-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-6xl h-[92vh] flex flex-col rounded-3xl bg-white border border-slate-200 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 bg-sky-50/70 px-6 py-5 shrink-0">
          <div>
            <h2
              id="dilemma-editor-title"
              className="text-[28px] md:text-[32px] font-bold text-slate-900 leading-tight"
            >
              Edit Dilemmas
            </h2>
            <p className="text-[18px] text-slate-600">
              Customize cards, choices, vocabulary, and questions for your class.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Dilemma Editor"
            className="min-h-[60px] min-w-[60px] inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500/40 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-7 h-7" aria-hidden="true" />
          </button>
        </div>

        {/* Body: Card List + Editor Form */}
        <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-[300px_1fr]">
          {/* Card List Sidebar */}
          <aside className="border-b lg:border-b-0 lg:border-r border-slate-200 bg-slate-50 p-4 flex flex-col min-h-0">
            <button
              type="button"
              onClick={handleAddCard}
              className="min-h-[60px] w-full inline-flex items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-[18px] font-bold text-white hover:bg-teal-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-teal-500/40 transition-colors cursor-pointer shrink-0"
            >
              <Plus className="w-5 h-5" aria-hidden="true" />
              <span>Add New Card</span>
            </button>

            <div className="mt-4 flex-1 overflow-y-auto space-y-2 pr-1 max-h-44 lg:max-h-none">
              {draftCards.map((card, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    className={`w-full min-h-[60px] rounded-xl border px-4 py-3 text-left flex items-center gap-3 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500/40 ${
                      isSelected
                        ? "border-sky-600 bg-sky-100 text-slate-900 font-bold"
                        : "border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    <span className="text-[22px] shrink-0" aria-hidden="true">
                      {card.icon}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[14px] font-semibold text-slate-500 tabular-nums">
                        Card {idx + 1}
                      </span>
                      <span className="block text-[17px] truncate">
                        {card.title || "Untitled"}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Active Card Form */}
          {activeCard && (
            <div className="overflow-y-auto p-6 md:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h3 className="text-[24px] font-bold text-slate-900 tabular-nums">
                  Editing Card {selectedIndex + 1} of {draftCards.length}
                </h3>

                <button
                  type="button"
                  disabled={draftCards.length <= 1}
                  onClick={handleDeleteActiveCard}
                  className="min-h-[60px] inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-[17px] font-semibold text-slate-700 hover:bg-rose-50 hover:text-rose-800 hover:border-rose-300 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-rose-400/40 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-5 h-5" aria-hidden="true" />
                  <span>Delete Card</span>
                </button>
              </div>

              {/* Title, Theme, Icon */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <label className="block">
                  <span className="block text-[18px] font-semibold text-slate-800 mb-2">
                    Card Title
                  </span>
                  <input
                    type="text"
                    value={activeCard.title}
                    onChange={(e) =>
                      updateActiveCard((c) => ({ ...c, title: e.target.value }))
                    }
                    className="w-full min-h-[56px] rounded-xl border border-slate-300 bg-white px-4 text-[19px] text-slate-900 focus:border-sky-600 focus:outline-none focus:ring-4 focus:ring-sky-500/20"
                  />
                </label>

                <label className="block">
                  <span className="block text-[18px] font-semibold text-slate-800 mb-2">
                    Theme Label
                  </span>
                  <input
                    type="text"
                    value={activeCard.theme}
                    onChange={(e) =>
                      updateActiveCard((c) => ({ ...c, theme: e.target.value }))
                    }
                    className="w-full min-h-[56px] rounded-xl border border-slate-300 bg-white px-4 text-[19px] text-slate-900 focus:border-sky-600 focus:outline-none focus:ring-4 focus:ring-sky-500/20"
                  />
                </label>
              </div>

              <div>
                <span className="block text-[18px] font-semibold text-slate-800 mb-2">
                  Theme Icon (Emoji)
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={activeCard.icon}
                    aria-label="Custom Emoji Icon"
                    onChange={(e) =>
                      updateActiveCard((c) => ({ ...c, icon: e.target.value }))
                    }
                    className="w-20 min-h-[56px] rounded-xl border border-slate-300 bg-white text-center text-[26px] focus:border-sky-600 focus:outline-none focus:ring-4 focus:ring-sky-500/20"
                  />
                  {EMOJI_PRESETS.map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => updateActiveCard((c) => ({ ...c, icon: emoji }))}
                      aria-label={`Use ${emoji} icon`}
                      className={`min-h-[56px] min-w-[56px] rounded-xl border text-[24px] cursor-pointer transition-colors ${
                        activeCard.icon === emoji
                          ? "border-sky-600 bg-sky-100"
                          : "border-slate-200 bg-slate-50 hover:bg-slate-100"
                      }`}
                    >
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dilemma Prompt */}
              <label className="block">
                <span className="block text-[18px] font-semibold text-slate-800 mb-2">
                  Dilemma Story (Short sentences, CEFR A2–B1)
                </span>
                <textarea
                  rows={4}
                  value={activeCard.prompt}
                  onChange={(e) =>
                    updateActiveCard((c) => ({ ...c, prompt: e.target.value }))
                  }
                  className="w-full rounded-xl border border-slate-300 bg-sky-50/40 p-4 text-[20px] leading-relaxed text-slate-900 focus:border-sky-600 focus:outline-none focus:ring-4 focus:ring-sky-500/20"
                />
              </label>

              {/* Choice A & Choice B */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <label className="block">
                  <span className="block text-[18px] font-bold text-blue-800 mb-2">
                    Choice A (Blue)
                  </span>
                  <input
                    type="text"
                    value={activeCard.choices.A}
                    onChange={(e) =>
                      updateActiveCard((c) => ({
                        ...c,
                        choices: { ...c.choices, A: e.target.value },
                      }))
                    }
                    className="w-full min-h-[56px] rounded-xl border-2 border-blue-200 bg-blue-50/50 px-4 text-[19px] text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-500/20"
                  />
                </label>

                <label className="block">
                  <span className="block text-[18px] font-bold text-amber-900 mb-2">
                    Choice B (Amber)
                  </span>
                  <input
                    type="text"
                    value={activeCard.choices.B}
                    onChange={(e) =>
                      updateActiveCard((c) => ({
                        ...c,
                        choices: { ...c.choices, B: e.target.value },
                      }))
                    }
                    className="w-full min-h-[56px] rounded-xl border-2 border-amber-200 bg-amber-50/50 px-4 text-[19px] text-slate-900 focus:border-amber-600 focus:outline-none focus:ring-4 focus:ring-amber-500/20"
                  />
                </label>
              </div>

              {/* 3 Discussion Questions */}
              <div>
                <span className="block text-[18px] font-semibold text-slate-800 mb-2">
                  Discussion Questions (3)
                </span>
                <div className="space-y-3">
                  {[0, 1, 2].map((qIdx) => (
                    <input
                      key={qIdx}
                      type="text"
                      aria-label={`Discussion Question ${qIdx + 1}`}
                      value={activeCard.questions[qIdx]}
                      onChange={(e) =>
                        updateActiveCard((c) => {
                          const nextQ = [...c.questions] as [string, string, string];
                          nextQ[qIdx] = e.target.value;
                          return { ...c, questions: nextQ };
                        })
                      }
                      className="w-full min-h-[52px] rounded-xl border border-slate-300 bg-white px-4 text-[18px] text-slate-900 focus:border-sky-600 focus:outline-none focus:ring-4 focus:ring-sky-500/20"
                    />
                  ))}
                </div>
              </div>

              {/* 3 Key Vocabulary Words + Definitions */}
              <div>
                <span className="block text-[18px] font-semibold text-slate-800 mb-2">
                  Key Vocabulary (3 Words &amp; Simple Definitions)
                </span>
                <div className="space-y-3">
                  {[0, 1, 2].map((vIdx) => {
                    const word = activeCard.vocabulary[vIdx];
                    const wordKey = word.trim().toLowerCase();
                    return (
                      <div
                        key={vIdx}
                        className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-3 rounded-xl border border-emerald-200 bg-emerald-50/40 p-3"
                      >
                        <input
                          type="text"
                          aria-label={`Vocabulary Word ${vIdx + 1}`}
                          placeholder="Word"
                          value={word}
                          onChange={(e) => {
                            const val = e.target.value;
                            updateActiveCard((c) => {
                              const nextV = [...c.vocabulary] as [
                                string,
                                string,
                                string
                              ];
                              nextV[vIdx] = val;
                              return { ...c, vocabulary: nextV };
                            });
                          }}
                          className="min-h-[48px] rounded-lg border border-slate-300 bg-white px-3 text-[18px] font-semibold text-slate-900 focus:border-emerald-600 focus:outline-none"
                        />
                        <input
                          type="text"
                          aria-label={`Definition for ${word || `word ${vIdx + 1}`}`}
                          placeholder="Short definition..."
                          value={draftDefs[wordKey] ?? ""}
                          onChange={(e) => {
                            const defVal = e.target.value;
                            setDraftDefs((prev) => ({
                              ...prev,
                              [wordKey]: defVal,
                            }));
                          }}
                          className="min-h-[48px] rounded-lg border border-slate-300 bg-white px-3 text-[18px] text-slate-800 focus:border-emerald-600 focus:outline-none"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Facilitation Tip */}
              <label className="block">
                <span className="block text-[18px] font-semibold text-slate-800 mb-2">
                  Teacher Facilitation Tip
                </span>
                <input
                  type="text"
                  value={activeCard.tip}
                  onChange={(e) =>
                    updateActiveCard((c) => ({ ...c, tip: e.target.value }))
                  }
                  className="w-full min-h-[56px] rounded-xl border border-slate-300 bg-amber-50/40 px-4 text-[19px] text-slate-900 focus:border-amber-600 focus:outline-none focus:ring-4 focus:ring-amber-500/20"
                />
              </label>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-slate-200 bg-slate-50 px-6 py-4 flex flex-wrap items-center justify-between gap-4 shrink-0">
          <div>
            {!confirmRestore ? (
              <button
                type="button"
                onClick={() => setConfirmRestore(true)}
                className="min-h-[60px] inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-[18px] font-semibold text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500/40 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-5 h-5" aria-hidden="true" />
                <span>Restore Default 15 Cards</span>
              </button>
            ) : (
              <div className="flex items-center gap-3">
                <span className="text-[18px] font-semibold text-slate-800">
                  Reset all edits?
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onRestoreDefaults();
                    onClose();
                  }}
                  className="min-h-[60px] rounded-xl bg-rose-700 px-5 py-2 text-[18px] font-bold text-white hover:bg-rose-800 cursor-pointer"
                >
                  Yes, Restore
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmRestore(false)}
                  className="min-h-[60px] rounded-xl border border-slate-300 bg-white px-4 py-2 text-[18px] font-semibold text-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[60px] rounded-xl border border-slate-300 bg-white px-6 py-3 text-[19px] font-semibold text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500/40 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSaveAndClose}
              className="min-h-[60px] inline-flex items-center gap-2 rounded-xl bg-blue-700 px-8 py-3 text-[20px] font-bold text-white hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40 transition-colors cursor-pointer"
            >
              <Check className="w-6 h-6" aria-hidden="true" />
              <span>Save Changes</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
