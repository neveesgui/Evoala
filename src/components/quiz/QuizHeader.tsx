import { X, Leaf } from 'lucide-react';
import { motion } from 'framer-motion';
import { MAX_LEAVES, useBoundStore } from '../../stores/useBoundStore';
import { useModalStore } from '../../stores/useModalStore';
import { useSoundEffects } from '../../hooks/useSoundEffects';

interface QuizHeaderProps {
  currentIndex: number;
  totalChallenges: number;
  isCompleted?: boolean;
}

export function QuizHeader({
  currentIndex,
  totalChallenges,
  isCompleted = false,
}: QuizHeaderProps) {
  const leaves = useBoundStore((s) => s.leaves);
  const openExitModal = useModalStore((s) => s.openExitModal);
  const openLeavesModal = useModalStore((s) => s.openLeavesModal);
  const { playClick } = useSoundEffects();

  const percentage =
    totalChallenges > 0
      ? isCompleted
        ? 100
        : Math.max(8, Math.round((currentIndex / totalChallenges) * 100))
      : 0;

  return (
    <header className="max-w-[900px] mx-auto w-full flex items-center justify-between gap-x-4 pt-5 pb-2 px-4 pt-safe shrink-0">
      <button
        type="button"
        onClick={() => {
          playClick();
          openExitModal();
        }}
        aria-label="Sair da lição"
        className="w-10 h-10 rounded-xl flex items-center justify-center text-[#778A96] hover:text-white hover:bg-[#1B2B34] transition-colors cursor-pointer shrink-0"
      >
        <X size={26} strokeWidth={3} />
      </button>

      {/* Thick Cartoon Progress Bar with Top Highlight Band */}
      <div
        role="progressbar"
        aria-label="Progresso da lição"
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
        className="flex-1 min-w-0 h-4 rounded-full bg-[#37464F] overflow-hidden relative"
      >
        <motion.div
          initial={false}
          animate={{ width: `${percentage}%` }}
          transition={{ type: 'spring', stiffness: 130, damping: 18 }}
          className="h-full rounded-full bg-sky-500 after:content-[''] after:block after:h-1.5 after:mx-2 after:mt-1 after:rounded-full after:bg-white/30"
        />
      </div>

      {/* Cartoon Leaves Pill Counter */}
      <button
        type="button"
        onClick={() => {
          playClick();
          if (leaves < MAX_LEAVES) openLeavesModal();
        }}
        title="Folhas restantes"
        className="flex items-center gap-1.5 bg-[#1A2B34] border-2 border-[#37464F] border-b-4 rounded-2xl px-3 py-1.5 cursor-pointer shrink-0 active:border-b-2 active:translate-y-[2px] transition-all"
      >
        <Leaf size={20} strokeWidth={2.8} fill="#58CC02" className="text-[#58CC02]" />
        <span className="font-display text-base font-black tracking-wide text-[#58CC02]">
          {leaves}
        </span>
      </button>
    </header>
  );
}
