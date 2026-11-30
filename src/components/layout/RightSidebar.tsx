import { Flame, Sparkles, Leaf, BrainCircuit, Shield, Target } from 'lucide-react';
import { ELO_TIERS, MAX_LEAVES, useBoundStore } from '../../stores/useBoundStore';
import { useModalStore } from '../../stores/useModalStore';
import { SOFT_SKILL_UNITS } from '../../data/units';
import { ProgressBar } from '../ui/ProgressBar';
import { Button } from '../ui/Button';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import type { MainRoute } from './LeftSidebar';

interface RightSidebarProps {
  onNavigate: (route: MainRoute) => void;
}

export function RightSidebar({ onNavigate }: RightSidebarProps) {
  const xp = useBoundStore((s) => s.xp);
  const streak = useBoundStore((s) => s.streak);
  const leaves = useBoundStore((s) => s.leaves);
  const currentElo = useBoundStore((s) => s.currentElo);
  const dailyXpGoal = useBoundStore((s) => s.dailyXpGoal);
  const dailyXpEarned = useBoundStore((s) => s.dailyXpEarned);
  const activeTrackId = useBoundStore((s) => s.activeTrackId);
  const completedLessonIds = useBoundStore((s) => s.completedLessonIds);
  const openLeavesModal = useModalStore((s) => s.openLeavesModal);
  const { playClick } = useSoundEffects();

  const activeUnit =
    SOFT_SKILL_UNITS.find((u) => u.id === activeTrackId) || SOFT_SKILL_UNITS[0];

  const currentTierIdx = ELO_TIERS.findIndex((t) => t.name === currentElo);
  const currentTier = ELO_TIERS[Math.max(0, currentTierIdx)];
  const nextTier = ELO_TIERS[currentTierIdx + 1];

  const eloProgress = nextTier
    ? Math.min(
        100,
        Math.max(
          0,
          Math.round(((xp - currentTier.minXp) / (nextTier.minXp - currentTier.minXp)) * 100)
        )
      )
    : 100;

  const dailyGoalPct = Math.min(100, Math.round((dailyXpEarned / Math.max(1, dailyXpGoal)) * 100));

  const dailyQuests = [
    {
      id: 'q-xp-20',
      title: 'Ganhe 20 XP hoje',
      current: Math.min(20, dailyXpEarned),
      target: 20,
    },
    {
      id: 'q-xp-50',
      title: 'Alcance 50 XP de prática',
      current: Math.min(50, dailyXpEarned),
      target: 50,
    },
    {
      id: 'q-lesson-1',
      title: 'Conclua 1 lição de Soft Skills',
      current: Math.min(1, completedLessonIds.length),
      target: 1,
    },
  ];

  return (
    <aside className="hidden lg:flex w-[368px] shrink-0 flex-col">
      <div className="sticky top-6 flex flex-col gap-4">
        {/* Top Status Bar: Active Track + Streak + XP + Leaves */}
        <div className="flex items-center justify-between gap-2 bg-[#1B2B34] border-2 border-[#2C3E47] rounded-2xl px-4 py-3">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className="w-3 h-3 rounded-full shrink-0"
              style={{ backgroundColor: activeUnit.accentColor }}
            />
            <span className="font-display text-xs font-black tracking-wide text-white truncate max-w-[110px]">
              {activeUnit.title}
            </span>
          </div>

          <div className="flex items-center gap-3.5 shrink-0">
            <div className="flex items-center gap-1" title="Ofensiva">
              <Flame size={19} strokeWidth={2.8} fill="#FF9600" className="text-[#FF9600]" />
              <span className="font-display text-sm font-black tracking-wide text-[#FF9600]">{streak}</span>
            </div>

            <div className="flex items-center gap-1" title="XP Total">
              <Sparkles size={18} strokeWidth={2.8} fill="#FFC800" className="text-[#FFC800]" />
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
              <Leaf size={18} strokeWidth={2.8} fill="#58CC02" className="text-[#58CC02]" />
              <span className="font-display text-sm font-black tracking-wide text-[#58CC02]">{leaves}</span>
            </button>
          </div>
        </div>

        {/* Card 1 — Elo & Gatekeeper */}
        <div className="tactile-card p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${currentTier.color}22` }}
              >
                <Shield size={19} style={{ color: currentTier.color }} />
              </div>
              <div>
                <span className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  Elo Atual
                </span>
                <h3 className="font-display text-base font-black text-white leading-tight">
                  {currentElo}
                </h3>
              </div>
            </div>
            <span className="text-xs font-extrabold text-[#FFC800]">{xp} XP</span>
          </div>

          <ProgressBar value={eloProgress} variant="gold" height="sm" ariaLabel="Progresso de Elo" />

          <p className="text-[11px] font-semibold text-slate-400 mt-2 mb-4">
            {nextTier
              ? `Faltam ${Math.max(0, nextTier.minXp - xp)} XP para subir para ${nextTier.name}.`
              : 'Você atingiu o Elo máximo: Desafiante!'}
          </p>

          <Button
            variant="glass"
            size="sm"
            fullWidth
            onClick={() => {
              playClick();
              onNavigate('gatekeeper');
            }}
          >
            <BrainCircuit size={15} className="text-[#CE82FF]" />
            Diagnóstico Gatekeeper IA
          </Button>
        </div>

        {/* Card 2 — Missões Diárias */}
        <div className="tactile-card p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display text-base font-black text-white flex items-center gap-2">
              <Target size={18} className="text-[#1CB0F6]" />
              Missões Diárias
            </h3>
            <button
              type="button"
              onClick={() => {
                playClick();
                onNavigate('quests');
              }}
              className="text-[11px] font-extrabold uppercase tracking-wider text-[#1CB0F6] hover:text-[#38C6FF] cursor-pointer"
            >
              Ver todas
            </button>
          </div>

          <div className="space-y-3.5">
            {dailyQuests.map((quest) => {
              const pct = Math.min(100, Math.round((quest.current / quest.target) * 100));
              return (
                <div key={quest.id}>
                  <div className="flex items-center justify-between text-xs font-bold mb-1.5">
                    <span className="text-slate-200">{quest.title}</span>
                    <span className="text-slate-400">
                      {quest.current}/{quest.target}
                    </span>
                  </div>
                  <ProgressBar
                    value={pct}
                    variant={pct >= 100 ? 'green' : 'blue'}
                    height="sm"
                    ariaLabel={quest.title}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Card 3 — Meta Diária de XP */}
        <div className="tactile-card p-5">
          <div className="flex items-center justify-between mb-2.5">
            <span className="font-display text-sm font-black text-white">Meta Diária de XP</span>
            <span className="font-display text-xs font-extrabold text-[#10D998]">
              {dailyXpEarned} / {dailyXpGoal} XP
            </span>
          </div>
          <ProgressBar
            value={dailyGoalPct}
            variant={dailyGoalPct >= 100 ? 'green' : 'blue'}
            height="md"
            ariaLabel="Meta diária de XP"
          />
          <p className="text-[11px] font-medium text-slate-400 mt-2">
            {dailyGoalPct >= 100
              ? 'Meta diária batida! Continue praticando para subir de Elo.'
              : `Faltam ${Math.max(0, dailyXpGoal - dailyXpEarned)} XP para completar sua meta de hoje.`}
          </p>
        </div>
      </div>
    </aside>
  );
}
