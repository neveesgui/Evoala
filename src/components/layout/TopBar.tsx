import { Flame, Sparkles, Leaf, Volume2, VolumeX } from 'lucide-react';
import { MAX_LEAVES, useBoundStore } from '../../stores/useBoundStore';
import { useModalStore } from '../../stores/useModalStore';
import { SOFT_SKILL_UNITS } from '../../data/units';
import { useSoundEffects } from '../../hooks/useSoundEffects';

export function TopBar() {
  const xp = useBoundStore((s) => s.xp);
  const streak = useBoundStore((s) => s.streak);
  const leaves = useBoundStore((s) => s.leaves);
  const activeTrackId = useBoundStore((s) => s.activeTrackId);
  const soundEnabled = useBoundStore((s) => s.soundEnabled);
  const toggleSound = useBoundStore((s) => s.toggleSound);
  const openLeavesModal = useModalStore((s) => s.openLeavesModal);
  const { playClick } = useSoundEffects();

  const activeUnit =
    SOFT_SKILL_UNITS.find((u) => u.id === activeTrackId) || SOFT_SKILL_UNITS[0];

  return (
    <header className="lg:hidden sticky top-0 z-40 pt-safe bg-[#131F24] border-b-2 border-[#23323A] px-3 sm:px-4 py-2.5">
      <div className="flex items-center justify-between gap-2">
        {/* Active Track Badge */}
        <div className="flex items-center gap-2 bg-[#1B2B34] border border-[#2C3E47] rounded-xl px-2.5 py-1.5 min-w-0">
          <span
            className="w-2.5 h-2.5 rounded-full shrink-0"
            style={{ backgroundColor: activeUnit.accentColor }}
          />
          <span className="font-display text-xs font-black tracking-wide text-white truncate max-w-[105px]">
            {activeUnit.title}
          </span>
        </div>

        {/* Counters + Sound Button */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div className="flex items-center gap-1" title="Ofensiva">
            <Flame size={18} strokeWidth={2.8} fill="#FF9600" className="text-[#FF9600]" />
            <span className="font-display text-sm font-black tracking-wide text-[#FF9600]">{streak}</span>
          </div>

          <div className="flex items-center gap-1" title="XP">
            <Sparkles size={17} strokeWidth={2.8} fill="#FFC800" className="text-[#FFC800]" />
            <span className="font-display text-sm font-black tracking-wide text-[#FFC800]">{xp}</span>
          </div>

          <button
            type="button"
            onClick={() => {
              playClick();
              if (leaves < MAX_LEAVES) openLeavesModal();
            }}
            title="Folhas (Vidas)"
            className="flex items-center gap-1 cursor-pointer"
          >
            <Leaf size={17} strokeWidth={2.8} fill="#58CC02" className="text-[#58CC02]" />
            <span className="font-display text-sm font-black tracking-wide text-[#58CC02]">{leaves}</span>
          </button>

          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundEnabled ? 'Mutar som' : 'Ativar som'}
            className="w-8 h-8 rounded-xl bg-[#1B2B34] border border-[#2C3E47] flex items-center justify-center cursor-pointer"
          >
            {soundEnabled ? (
              <Volume2 size={15} className="text-[#1CB0F6]" />
            ) : (
              <VolumeX size={15} className="text-slate-500" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
