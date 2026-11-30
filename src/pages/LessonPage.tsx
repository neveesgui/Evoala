import { useState, useMemo, useEffect, useCallback } from 'react';
import Confetti from 'react-confetti';
import { useWindowSize } from 'react-use';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Leaf } from 'lucide-react';
import { QuizHeader } from '../components/quiz/QuizHeader';
import { ChallengeCard, type QuizStatus } from '../components/quiz/ChallengeCard';
import { QuizFooter } from '../components/quiz/QuizFooter';
import { ExitModal } from '../components/modals/ExitModal';
import { LeavesModal } from '../components/modals/LeavesModal';
import { CoalaMascot } from '../components/CoalaMascot';
import { Button } from '../components/ui/Button';
import { useBoundStore } from '../stores/useBoundStore';
import { useAppStore } from '../store/useAppStore';
import { useModalStore } from '../stores/useModalStore';
import { useSoundEffects } from '../hooks/useSoundEffects';
import type { SoftSkillQuestion, UnitLessonNode } from '../data/units';
import type { CurriculumLesson } from '../data/curriculum';

export interface LessonPageProps {
  lesson: UnitLessonNode | CurriculumLesson;
  unlockLessonIdsOnPass?: string[];
  onExit: () => void;
}

/**
 * Normalizes either UnitLessonNode (units.ts) or CurriculumLesson (curriculum.ts)
 * into clean SoftSkillQuestion[] for the full-focus Quiz flow.
 */
function extractQuestions(lesson: UnitLessonNode | CurriculumLesson): SoftSkillQuestion[] {
  if ('questions' in lesson && Array.isArray(lesson.questions) && lesson.questions.length > 0) {
    return lesson.questions;
  }

  if ('challenges' in lesson && Array.isArray(lesson.challenges)) {
    return lesson.challenges.map((ch) => {
      if (ch.type === 'dilemma') {
        return {
          id: ch.id,
          context: ch.contextBadge,
          prompt: ch.prompt,
          options: ch.options,
          correctIndex: ch.correctIndex,
          explanation: ch.explanation,
        };
      }
      if (ch.type === 'phrase_complete') {
        return {
          id: ch.id,
          context: ch.contextBadge,
          prompt: `${ch.situation} Complete: "${ch.prefix} [ ___ ] ${ch.suffix}"`,
          options: ch.options,
          correctIndex: ch.correctIndex,
          explanation: ch.explanation,
        };
      }
      if (ch.type === 'emotion_thermometer') {
        return {
          id: ch.id,
          context: `Leitura de Clima • ${ch.messageChannel}`,
          prompt: `${ch.prompt} — "${ch.messageBody}"`,
          options: ch.scaleLabels.slice(0, 4),
          correctIndex: Math.min(3, ch.idealRange[0]),
          explanation: ch.explanation,
        };
      }
      // mini_roleplay first turn normalized
      const firstTurn = ch.turns[0];
      const idealIdx = Math.max(
        0,
        firstTurn.options.findIndex((o) => o.isIdeal)
      );
      return {
        id: ch.id,
        context: `Diálogo • ${ch.personaName}`,
        prompt: `${ch.personaName} disse: "${firstTurn.incoming}"`,
        options: firstTurn.options.map((o) => o.text),
        correctIndex: idealIdx,
        explanation: ch.explanation,
      };
    });
  }

  return [];
}

export function LessonPage({ lesson, unlockLessonIdsOnPass, onExit }: LessonPageProps) {
  const { width, height } = useWindowSize();
  const leaves = useBoundStore((s) => s.leaves);
  const koalaMood = useBoundStore((s) => s.koalaMood);
  const setKoalaMood = useBoundStore((s) => s.setKoalaMood);
  const loseLeaf = useBoundStore((s) => s.loseLeaf);
  const completeLesson = useBoundStore((s) => s.completeLesson);
  const openLeavesModal = useModalStore((s) => s.openLeavesModal);
  const closeAllModals = useModalStore((s) => s.closeAllModals);

  const { playCorrect, playWrong, playComplete } = useSoundEffects();

  const questions = useMemo(() => extractQuestions(lesson), [lesson]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [status, setStatus] = useState<QuizStatus>('none');
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = questions[currentIndex];

  // Auto-open LeavesModal if leaves hit 0
  useEffect(() => {
    if (leaves === 0 && !isFinished) {
      openLeavesModal();
    }
  }, [leaves, isFinished, openLeavesModal]);

  // Reset Koala mood when starting a fresh question
  useEffect(() => {
    if (status === 'none' && !isFinished) {
      setKoalaMood(selectedOption !== null ? 'thinking' : 'idle');
    }
  }, [status, selectedOption, isFinished, setKoalaMood]);

  const handleExitClean = useCallback(() => {
    closeAllModals();
    setKoalaMood('idle');
    onExit();
  }, [closeAllModals, setKoalaMood, onExit]);

  const handlePrimaryAction = useCallback(() => {
    if (!currentQuestion) return;

    if (leaves === 0) {
      openLeavesModal();
      return;
    }

    if (status === 'none') {
      if (selectedOption === null) return;
      const isRight = selectedOption === currentQuestion.correctIndex;
      if (isRight) {
        setStatus('correct');
        setKoalaMood('happy');
        playCorrect();
      } else {
        setStatus('wrong');
        loseLeaf();
        useAppStore.getState().loseLeaf();
        playWrong();
      }
      return;
    }

    if (status === 'wrong') {
      setStatus('none');
      setSelectedOption(null);
      setKoalaMood('idle');
      return;
    }

    if (status === 'correct') {
      if (currentIndex < questions.length - 1) {
        setCurrentIndex((prev) => prev + 1);
        setSelectedOption(null);
        setStatus('none');
        setKoalaMood('idle');
      } else {
        setIsFinished(true);
        setStatus('completed');
        completeLesson(lesson.id, lesson.xpReward);
        useAppStore
          .getState()
          .completeLesson(
            lesson.id,
            lesson.xpReward,
            'skillBoost' in lesson ? lesson.skillBoost : undefined
          );
        if (unlockLessonIdsOnPass && unlockLessonIdsOnPass.length > 0) {
          useBoundStore.getState().unlockLessonsSilently(unlockLessonIdsOnPass);
          useAppStore.getState().unlockLessonsSilently(unlockLessonIdsOnPass);
        }
        playComplete();
      }
    }
  }, [
    currentQuestion,
    leaves,
    openLeavesModal,
    status,
    selectedOption,
    setKoalaMood,
    playCorrect,
    loseLeaf,
    playWrong,
    currentIndex,
    questions.length,
    completeLesson,
    lesson,
    unlockLessonIdsOnPass,
    playComplete,
  ]);

  /* =========================================================
     LESSON COMPLETION SCREEN (Confetti + Celebrating Coala)
     ========================================================= */
  if (isFinished) {
    return (
      <div className="min-h-[100dvh] w-full bg-[#131F24] flex flex-col justify-between overflow-x-hidden">
        <Confetti
          width={width}
          height={height}
          recycle={false}
          numberOfPieces={280}
          tweenDuration={5500}
        />

        <div className="flex-1 flex flex-col items-center justify-center px-5 py-10 text-center max-w-[520px] mx-auto w-full">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="mb-4"
          >
            <CoalaMascot mood="happy" size={164} />
          </motion.div>

          <h1 className="font-display text-3xl sm:text-4xl font-black text-[#FFC800] mb-2">
            Lição Concluída!
          </h1>
          <p className="text-sm sm:text-base font-semibold text-slate-300 mb-8">
            Você completou <strong className="text-white">{lesson.title}</strong> com sucesso.
          </p>

          <div className="grid grid-cols-2 gap-4 w-full max-w-[360px] mb-8">
            <div className="bg-[#FFC800] p-[2px] rounded-2xl shadow-[0_4px_0_#CC9600]">
              <div className="bg-[#1B2B34] rounded-[14px] py-4 px-3 flex flex-col items-center">
                <span className="text-[11px] font-extrabold uppercase text-[#FFC800] mb-1">
                  XP Ganho
                </span>
                <div className="flex items-center gap-1.5 font-display text-2xl font-black text-[#FFC800]">
                  <Sparkles size={18} fill="#FFC800" />+{lesson.xpReward}
                </div>
              </div>
            </div>

            <div className="bg-[#58CC02] p-[2px] rounded-2xl shadow-[0_4px_0_#46A302]">
              <div className="bg-[#1B2B34] rounded-[14px] py-4 px-3 flex flex-col items-center">
                <span className="text-[11px] font-extrabold uppercase text-[#58CC02] mb-1">
                  Folhas Restantes
                </span>
                <div className="flex items-center gap-1.5 font-display text-2xl font-black text-[#58CC02]">
                  <Leaf size={18} fill="#58CC02" />
                  {leaves}
                </div>
              </div>
            </div>
          </div>

          <Button
            variant="success"
            size="lg"
            fullWidth
            className="max-w-[360px]"
            onClick={handleExitClean}
          >
            Continuar
          </Button>
        </div>

        <QuizFooter status="completed" disabled={false} onAction={handleExitClean} />
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] w-full bg-[#131F24] flex flex-col justify-between overflow-x-hidden">
      <QuizHeader
        currentIndex={currentIndex + (status === 'correct' ? 1 : 0)}
        totalChallenges={questions.length}
      />

      <main className="flex-1 flex flex-col justify-center overflow-y-auto py-2">
        <AnimatePresence mode="wait">
          {currentQuestion && (
            <motion.div
              key={currentQuestion.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.2 }}
              className="w-full flex-1 flex flex-col justify-center"
            >
              <ChallengeCard
                question={currentQuestion}
                selectedOption={selectedOption}
                status={status}
                koalaMood={koalaMood}
                onSelect={setSelectedOption}
                onPrimaryAction={handlePrimaryAction}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <QuizFooter
        status={status}
        disabled={selectedOption === null && status === 'none'}
        explanation={currentQuestion?.explanation}
        onAction={handlePrimaryAction}
      />

      {/* Global Quiz Modals */}
      <ExitModal onConfirmExit={handleExitClean} />
      <LeavesModal onExitToLearn={handleExitClean} />
    </div>
  );
}
