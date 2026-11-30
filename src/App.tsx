/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from "react";
import {
  DILEMMAS,
  DilemmaCard,
  VOCABULARY_DEFINITIONS,
} from "./data/dilemmas";
import { WelcomeScreen } from "./components/WelcomeScreen";
import { DilemmaScreen } from "./components/DilemmaScreen";
import { ReflectionScreen } from "./components/ReflectionScreen";
import { HowToPlayModal } from "./components/HowToPlayModal";
import { TeacherPanelModal } from "./components/TeacherPanelModal";
import { DilemmaEditorModal } from "./components/DilemmaEditorModal";
import { TeacherAuthModal } from "./components/TeacherAuthModal";
import { RotateCcw, X } from "lucide-react";

type Screen = "welcome" | "card" | "reflection";

const STORAGE_KEY = "myp_moral_dilemma_session_v2";
const PASSWORD_HASH_KEY = "myp_moral_dilemma_teacher_hash_v1";

interface SavedSession {
  cards: DilemmaCard[];
  customDefinitions: Record<string, string>;
  currentIndex: number;
  choices: Record<number, "A" | "B">;
  showSentenceFrames: boolean;
  showVocabulary: boolean;
}

function loadSession(): SavedSession | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SavedSession;
    if (
      !Array.isArray(parsed.cards) ||
      parsed.cards.length === 0 ||
      typeof parsed.currentIndex !== "number" ||
      typeof parsed.choices !== "object"
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function loadPasswordHash(): string | null {
  try {
    return localStorage.getItem(PASSWORD_HASH_KEY);
  } catch {
    return null;
  }
}

export default function App() {
  const initialSession = loadSession();

  const [screen, setScreen] = useState<Screen>("welcome");
  const [cards, setCards] = useState<DilemmaCard[]>(
    () => initialSession?.cards ?? DILEMMAS
  );
  const [customDefinitions, setCustomDefinitions] = useState<
    Record<string, string>
  >(() => initialSession?.customDefinitions ?? {});

  const [currentIndex, setCurrentIndex] = useState<number>(() => {
    const len = initialSession?.cards?.length ?? DILEMMAS.length;
    const idx = initialSession?.currentIndex ?? 0;
    return idx >= 0 && idx < len ? idx : 0;
  });

  const [choices, setChoices] = useState<Record<number, "A" | "B">>(
    () => initialSession?.choices ?? {}
  );
  const [showSentenceFrames, setShowSentenceFrames] = useState<boolean>(
    () => initialSession?.showSentenceFrames ?? true
  );
  const [showVocabulary, setShowVocabulary] = useState<boolean>(
    () => initialSession?.showVocabulary ?? true
  );

  const [teacherPasswordHash, setTeacherPasswordHash] = useState<string | null>(
    () => loadPasswordHash()
  );
  const [isTeacherUnlocked, setIsTeacherUnlocked] = useState(false);
  const [pendingTeacherTarget, setPendingTeacherTarget] = useState<
    "panel" | "editor" | null
  >(null);

  const [isHowToPlayOpen, setIsHowToPlayOpen] = useState(false);
  const [isTeacherPanelOpen, setIsTeacherPanelOpen] = useState(false);
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Persist custom deck and anonymous session progress locally
  useEffect(() => {
    try {
      const payload: SavedSession = {
        cards,
        customDefinitions,
        currentIndex,
        choices,
        showSentenceFrames,
        showVocabulary,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota / privacy mode issues
    }
  }, [
    cards,
    customDefinitions,
    currentIndex,
    choices,
    showSentenceFrames,
    showVocabulary,
  ]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  useEffect(() => {
    if (!isResetConfirmOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsResetConfirmOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isResetConfirmOpen]);

  const handleToggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {
        // Fullscreen may be blocked by iframe permissions; fail silently
      });
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  const requestTeacherAccess = (target: "panel" | "editor") => {
    if (isTeacherUnlocked) {
      if (target === "panel") setIsTeacherPanelOpen(true);
      else setIsEditorOpen(true);
    } else {
      setPendingTeacherTarget(target);
    }
  };

  const handleSavePasswordHash = (newHash: string) => {
    setTeacherPasswordHash(newHash);
    try {
      localStorage.setItem(PASSWORD_HASH_KEY, newHash);
    } catch {
      // Ignore storage error
    }
  };

  const handleAuthSetupSuccess = (newHash: string) => {
    handleSavePasswordHash(newHash);
    setIsTeacherUnlocked(true);
    const target = pendingTeacherTarget;
    setPendingTeacherTarget(null);
    if (target === "editor") setIsEditorOpen(true);
    else setIsTeacherPanelOpen(true);
  };

  const handleAuthUnlockSuccess = () => {
    setIsTeacherUnlocked(true);
    const target = pendingTeacherTarget;
    setPendingTeacherTarget(null);
    if (target === "editor") setIsEditorOpen(true);
    else setIsTeacherPanelOpen(true);
  };

  const handleLockTeacherPanel = () => {
    setIsTeacherUnlocked(false);
    setIsTeacherPanelOpen(false);
    setIsEditorOpen(false);
  };

  const handleSelectChoice = (choice: "A" | "B") => {
    const card = cards[currentIndex];
    if (!card) return;
    setChoices((prev) => ({
      ...prev,
      [card.id]: choice,
    }));
  };

  const handleNext = () => {
    if (currentIndex < cards.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setScreen("reflection");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleShuffleCards = () => {
    const shuffled = [...cards];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    setCards(shuffled);
    setCurrentIndex(0);
    setChoices({});
    if (screen === "reflection") {
      setScreen("card");
    }
  };

  const handleResetProgress = () => {
    setCurrentIndex(0);
    setChoices({});
    if (screen === "reflection") {
      setScreen("card");
    }
  };

  const handleRestartFromReflection = () => {
    handleResetProgress();
    setScreen("card");
  };

  const handleJumpToCard = (index: number) => {
    setCurrentIndex(index);
    setScreen("card");
  };

  const handleSaveEditedDilemmas = (
    updatedCards: DilemmaCard[],
    updatedDefinitions: Record<string, string>
  ) => {
    setCards(updatedCards);
    setCustomDefinitions(updatedDefinitions);
    if (currentIndex >= updatedCards.length) {
      setCurrentIndex(Math.max(0, updatedCards.length - 1));
    }
  };

  const handleRestoreDefaultDilemmas = () => {
    setCards(DILEMMAS);
    setCustomDefinitions({});
    setCurrentIndex(0);
    setChoices({});
  };

  const mergedDefinitions = {
    ...VOCABULARY_DEFINITIONS,
    ...customDefinitions,
  };

  const currentCard = cards[currentIndex] ?? cards[0];
  const answeredCount = Object.keys(choices).length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {screen === "welcome" && (
        <WelcomeScreen
          onStart={() => setScreen("card")}
          onOpenHowToPlay={() => setIsHowToPlayOpen(true)}
          onOpenTeacherPanel={() => requestTeacherAccess("panel")}
          onReset={() => setIsResetConfirmOpen(true)}
          isFullscreen={isFullscreen}
          onToggleFullscreen={handleToggleFullscreen}
          answeredCount={answeredCount}
          totalCards={cards.length}
        />
      )}

      {screen === "card" && currentCard && (
        <DilemmaScreen
          key={currentCard.id}
          card={currentCard}
          currentIndex={currentIndex}
          totalCards={cards.length}
          selectedChoice={choices[currentCard.id]}
          onSelectChoice={handleSelectChoice}
          onNext={handleNext}
          onPrev={handlePrev}
          onGoHome={() => setScreen("welcome")}
          onReset={() => setIsResetConfirmOpen(true)}
          showSentenceFrames={showSentenceFrames}
          showVocabulary={showVocabulary}
          vocabDefinitions={mergedDefinitions}
          onOpenTeacherPanel={() => requestTeacherAccess("panel")}
          onEditCurrentCard={() => requestTeacherAccess("editor")}
          isFullscreen={isFullscreen}
          onToggleFullscreen={handleToggleFullscreen}
        />
      )}

      {screen === "reflection" && (
        <ReflectionScreen
          cards={cards}
          choices={choices}
          onRestart={handleRestartFromReflection}
          onGoHome={() => setScreen("welcome")}
          onOpenTeacherPanel={() => requestTeacherAccess("panel")}
          isFullscreen={isFullscreen}
          onToggleFullscreen={handleToggleFullscreen}
        />
      )}

      <HowToPlayModal
        isOpen={isHowToPlayOpen}
        onClose={() => setIsHowToPlayOpen(false)}
      />

      <TeacherAuthModal
        isOpen={pendingTeacherTarget !== null}
        mode={teacherPasswordHash ? "unlock" : "setup"}
        storedHash={teacherPasswordHash}
        onClose={() => setPendingTeacherTarget(null)}
        onSetupSuccess={handleAuthSetupSuccess}
        onUnlockSuccess={handleAuthUnlockSuccess}
      />

      <TeacherPanelModal
        isOpen={isTeacherPanelOpen && isTeacherUnlocked}
        onClose={() => setIsTeacherPanelOpen(false)}
        showSentenceFrames={showSentenceFrames}
        onToggleSentenceFrames={() => setShowSentenceFrames((prev) => !prev)}
        showVocabulary={showVocabulary}
        onToggleVocabulary={() => setShowVocabulary((prev) => !prev)}
        onShuffleCards={handleShuffleCards}
        onResetProgress={handleResetProgress}
        onOpenEditor={() => requestTeacherAccess("editor")}
        onLockPanel={handleLockTeacherPanel}
        onChangePassword={handleSavePasswordHash}
        cards={cards}
        currentIndex={currentIndex}
        choices={choices}
        onJumpToCard={handleJumpToCard}
      />

      <DilemmaEditorModal
        isOpen={isEditorOpen && isTeacherUnlocked}
        onClose={() => setIsEditorOpen(false)}
        cards={cards}
        initialCardIndex={currentIndex}
        customDefinitions={customDefinitions}
        onSave={handleSaveEditedDilemmas}
        onRestoreDefaults={handleRestoreDefaultDilemmas}
      />

      {isResetConfirmOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-confirm-title"
          onClick={() => setIsResetConfirmOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-white border border-slate-200 shadow-2xl p-6 md:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5">
              <div className="flex items-center gap-3.5">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100 border border-sky-200 text-sky-800 shrink-0">
                  <RotateCcw className="w-6 h-6" aria-hidden="true" />
                </span>
                <h2
                  id="reset-confirm-title"
                  className="text-[28px] font-bold text-slate-900 leading-tight"
                >
                  Reset Game Progress?
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsResetConfirmOpen(false)}
                aria-label="Close Reset Dialog"
                className="min-h-[60px] min-w-[60px] inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-sky-500/40 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-7 h-7" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-5 text-[20px] text-slate-700 leading-relaxed">
              This clears all A and B choices from this session and returns to Card 1.
            </p>

            <div className="mt-8 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsResetConfirmOpen(false)}
                className="min-h-[60px] rounded-xl border border-slate-300 bg-white px-6 py-3 text-[20px] font-semibold text-slate-700 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-slate-400/40 transition-colors cursor-pointer whitespace-nowrap"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  handleResetProgress();
                  setIsResetConfirmOpen(false);
                }}
                className="min-h-[60px] inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-8 py-3 text-[20px] font-bold text-white hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/40 transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-5 h-5" aria-hidden="true" />
                <span>Reset to Card 1</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
