import { motion } from 'framer-motion';
import { useKey } from 'react-use';
import { CoalaMascot } from '../CoalaMascot';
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

function getCartoonInstruction(question: SoftSkillQuestion): string {
  if (question.context.includes('Diálogo')) {
    return 'Como você responderia neste diálogo?';
  }
  if (question.context.includes('Leitura')) {
    return 'Qual é a leitura emocional deste cenário?';
  }
  if (question.prompt.includes('Complete:')) {
    return 'Complete a fala com assertividade:';
  }
  return 'Qual é a melhor resposta empática neste cenário?';
}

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

  const instructionTitle = getCartoonInstruction(question);

  return (
    <div className="w-full max-w-[600px] mx-auto px-4 py-3 flex flex-col justify-between gap-5 my-auto">
      {/* Top Instruction Heading */}
      <div className="space-y-2">
        <span className="inline-flex items-center px-3 py-1 rounded-xl bg-sky-500/15 border-2 border-sky-500/40 text-[11px] font-black uppercase tracking-wider text-sky-400">
          {question.context}
        </span>
        <h1 className="font-display text-xl sm:text-2xl font-black tracking-wide text-white leading-snug">
          {instructionTitle}
        </h1>
      </div>

      {/* Coala Mascot + Cartoon Speech Bubble with Left Triangular Pointer */}
      <div className="flex items-center gap-4">
        <motion.div
          key={koalaMood}
          initial={{ scale: 0.92, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 340, damping: 22 }}
          className="w-28 h-28 sm:w-32 sm:h-32 shrink-0 flex items-center justify-center"
        >
          <CoalaMascot
            mood={koalaMood}
            size={124}
            className="w-28 h-28 sm:w-32 sm:h-32"
          />
        </motion.div>

        <div className="relative flex-1 rounded-2xl border-2 border-[#37464F] bg-[#1A2B34] p-4">
          {/* Left Pointer Triangle (Rabicho) */}
          <div className="w-3.5 h-3.5 bg-[#1A2B34] border-l-2 border-b-2 border-[#37464F] rotate-45 absolute -left-[9px] top-1/2 -translate-y-1/2" />
          <p className="relative z-10 font-bold text-base sm:text-lg text-white leading-snug">
            {question.prompt}
          </p>
        </div>
      </div>

      {/* Tactile 3D Option Cards (3-4 Balanced Options) */}
      <div className="grid grid-cols-1 gap-3">
        {question.options.map((opt, idx) => {
          const isSelected = selectedOption === idx;
          const isCorrectChoice = idx === question.correctIndex;

          let cardClasses =
            'border-[#37464F] border-b-[#25323A] bg-[#131F24] hover:bg-[#1A2B34] text-white';
          let badgeClasses = 'border-[#37464F] border-b-[#25323A] bg-[#1A2B34] text-[#778A96]';

          if (status === 'correct' && isCorrectChoice) {
            cardClasses =
              'border-[#58CC02] border-b-[#46A302] bg-[#58CC02]/15 text-[#A8F56E]';
            badgeClasses =
              'border-[#58CC02] border-b-[#46A302] bg-[#58CC02]/20 text-[#58CC02]';
          } else if (status === 'wrong' && isSelected) {
            cardClasses =
              'border-[#FF4B4B] border-b-[#CC2929] bg-[#FF4B4B]/15 text-[#FF9494]';
            badgeClasses =
              'border-[#FF4B4B] border-b-[#CC2929] bg-[#FF4B4B]/20 text-[#FF4B4B]';
          } else if (status === 'wrong' && isCorrectChoice) {
            cardClasses =
              'border-[#58CC02]/70 border-b-[#46A302]/70 bg-[#58CC02]/10 text-[#A8F56E]';
            badgeClasses =
              'border-[#58CC02]/70 border-b-[#46A302]/70 bg-[#58CC02]/15 text-[#58CC02]';
          } else if (isSelected) {
            cardClasses =
              'border-sky-400 border-b-sky-500 bg-sky-500/15 text-sky-300';
            badgeClasses =
              'border-sky-400 border-b-sky-500 bg-sky-500/20 text-sky-300';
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
              className={`w-full text-left rounded-2xl border-2 border-b-[5px] active:border-b-2 active:translate-y-[3px] p-4 font-extrabold transition-all cursor-pointer disabled:cursor-default disabled:active:border-b-[5px] disabled:active:translate-y-0 flex items-center justify-between gap-3.5 ${cardClasses}`}
            >
              <span className="text-sm sm:text-base leading-snug">{opt}</span>
              <span
                className={`w-8 h-8 rounded-lg border-2 border-b-4 font-display font-black text-xs flex items-center justify-center shrink-0 ${badgeClasses}`}
              >
                {idx + 1}
              </span>
            </button>
          );
        })}
      </div>

      <p className="hidden lg:block text-center text-xs font-extrabold text-[#52656D]">
        Atalhos: teclas <span className="text-slate-300">1–{question.options.length}</span> para selecionar • <span className="text-slate-300">Enter</span> para verificar
      </p>
    </div>
  );
}
