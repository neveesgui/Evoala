import { motion } from 'framer-motion';
import { useKey } from 'react-use';
import { CoalaMascot, type CoalaPose } from '../CoalaMascot';
import type { KoalaMood } from '../../stores/useBoundStore';
import type { SoftSkillQuestion } from '../../data/units';
import { useSoundEffects } from '../../hooks/useSoundEffects';

export type QuizStatus = 'none' | 'correct' | 'wrong' | 'completed';

interface ChallengeCardProps {
  question: SoftSkillQuestion;
  selectedOption: number | null;
  status: QuizStatus;
  koalaMood: KoalaMood;
  onSelect: (index: number) => void;
  onPrimaryAction: () => void;
}

const MOOD_TO_POSE: Record<KoalaMood, CoalaPose> = {
  idle: 'waving',
  thinking: 'thinking',
  happy: 'thumbsUp',
  sad: 'sad',
};

export function ChallengeCard({
  question,
  selectedOption,
  status,
  koalaMood,
  onSelect,
  onPrimaryAction,
}: ChallengeCardProps) {
  const { playClick } = useSoundEffects();

  const handleShortcutSelect = (idx: number) => {
    if (status !== 'none') return;
    if (idx >= 0 && idx < question.options.length) {
      playClick();
      onSelect(idx);
    }
  };

  /* Keyboard shortcuts: 1-4 to pick options, Enter to verify/continue */
  useKey('1', () => handleShortcutSelect(0), {}, [status, question.id, question.options.length]);
  useKey('2', () => handleShortcutSelect(1), {}, [status, question.id, question.options.length]);
  useKey('3', () => handleShortcutSelect(2), {}, [status, question.id, question.options.length]);
  useKey('4', () => handleShortcutSelect(3), {}, [status, question.id, question.options.length]);
  useKey(
    'Enter',
    () => {
      if (status !== 'none' || selectedOption !== null) {
        onPrimaryAction();
      }
    },
    {},
    [status, selectedOption, onPrimaryAction]
  );

  return (
    <div className="w-full max-w-[680px] mx-auto px-4 py-6 flex flex-col gap-6">
      {/* Context Pill */}
      <div>
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#1CB0F6]/15 border border-[#1CB0F6]/35 text-[11px] font-extrabold uppercase tracking-wider text-[#38C6FF]">
          {question.context}
        </span>
      </div>

      {/* Koala Mascot + Liquid Glass Speech Bubble */}
      <div className="flex items-center gap-4">
        <motion.div
          key={koalaMood}
          initial={{ scale: 0.92, opacity: 0.8 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 320, damping: 22 }}
          className="w-[84px] h-[84px] sm:w-[96px] sm:h-[96px] shrink-0 overflow-hidden flex items-center justify-center"
        >
          <CoalaMascot pose={MOOD_TO_POSE[koalaMood]} size={84} />
        </motion.div>

        <div className="relative flex-1 bg-[#1B2B34] border-2 border-[#2C3E47] rounded-2xl rounded-tl-sm px-4 py-3.5 shadow-sm">
          <h2 className="font-display text-base sm:text-lg font-extrabold text-white leading-snug">
            {question.prompt}
          </h2>
        </div>
      </div>

      {/* Tactile 3D Options Grid with Keyboard Shortcut Badges */}
      <div className="grid grid-cols-1 gap-3">
        {question.options.map((opt, idx) => {
          const isSelected = selectedOption === idx;
          const isCorrectChoice = idx === question.correctIndex;

          let cardClasses =
            'bg-[#1B2B34] border-[#2F424C] border-b-[#101A1F] text-slate-100 hover:bg-[#223540]';
          let badgeClasses = 'border-[#3A4F5B] text-slate-400';

          if (status === 'correct' && isCorrectChoice) {
            cardClasses =
              'bg-[#58CC02]/15 border-[#58CC02] border-b-[#46A302] text-[#A8F56E]';
            badgeClasses = 'border-[#58CC02] text-[#58CC02] bg-[#58CC02]/15';
          } else if (status === 'wrong' && isSelected) {
            cardClasses =
              'bg-[#FF4B4B]/15 border-[#FF4B4B] border-b-[#CC2929] text-[#FF9494]';
            badgeClasses = 'border-[#FF4B4B] text-[#FF4B4B] bg-[#FF4B4B]/15';
          } else if (status === 'wrong' && isCorrectChoice) {
            cardClasses =
              'bg-[#58CC02]/10 border-[#58CC02]/60 border-b-[#46A302]/60 text-[#A8F56E]';
            badgeClasses = 'border-[#58CC02]/70 text-[#58CC02]';
          } else if (isSelected) {
            cardClasses =
              'bg-[#1CB0F6]/15 border-[#1CB0F6] border-b-[#1484B8] text-[#8CE0FF]';
            badgeClasses = 'border-[#1CB0F6] text-[#38C6FF] bg-[#1CB0F6]/15';
          }

          return (
            <button
              key={idx}
              type="button"
              disabled={status !== 'none'}
              onClick={() => {
                playClick();
                onSelect(idx);
              }}
              className={`w-full text-left p-4 rounded-2xl border-2 border-b-4 active:border-b-2 active:translate-y-[2px] transition-all cursor-pointer disabled:cursor-default flex items-center justify-between gap-3 ${cardClasses}`}
            >
              <span className="text-sm sm:text-[15px] font-semibold leading-snug">{opt}</span>
              <span
                className={`w-7 h-7 rounded-lg border-2 flex items-center justify-center font-display text-xs font-black shrink-0 ${badgeClasses}`}
              >
                {idx + 1}
              </span>
            </button>
          );
        })}
      </div>

      <p className="hidden lg:block text-center text-[11px] font-semibold text-slate-500">
        Dica: use as teclas <strong className="text-slate-300">1–4</strong> para escolher e{' '}
        <strong className="text-slate-300">Enter</strong> para confirmar.
      </p>
    </div>
  );
}
