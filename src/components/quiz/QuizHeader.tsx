import { X, Leaf } from 'lucide-react';
import { ProgressBar } from '../ui/ProgressBar';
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
        : Math.round((currentIndex / totalChallenges) * 100)
      : 0;

  return (
    <header className="max-w-[1140px] mx-auto w-full flex items-center justify-between gap-x-4 pt-6 px-4 pt-safe shrink-0">
      <button
        type="button"
        onClick={() => {
          playClick();
          openExitModal();
        }}
        aria-label="Sair da lição"
        className="w-10 h-10 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/8 transition-colors cursor-pointer shrink-0"
      >
        <X size={24} strokeWidth={2.8} />
      </button>

      <div className="flex-1 min-w-0">
        <ProgressBar
          value={percentage}
          variant="blue"
          height="md"
          ariaLabel="Progresso da lição"
        />
      </div>

      <button
        type="button"
        onClick={() => {
          playClick();
          if (leaves < MAX_LEAVES) openLeavesModal();
        }}
        title="Folhas restantes"
        className="flex items-center gap-1.5 bg-[#1B2B34] border-2 border-[#2C3E47] rounded-xl px-3 py-1.5 cursor-pointer shrink-0"
      >
        <Leaf size={18} fill="#58CC02" className="text-[#58CC02]" />
        <span className="font-display text-sm font-black text-[#58CC02]">{leaves}</span>
      </button>
    </header>
  );
}
