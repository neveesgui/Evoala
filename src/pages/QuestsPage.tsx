import { Flame, Zap, Crown, BrainCircuit, Check } from 'lucide-react';
import { useBoundStore } from '../stores/useBoundStore';
import type { MainRoute } from '../components/layout/LeftSidebar';

interface QuestsPageProps {
  onNavigate?: (route: MainRoute) => void;
}

const XP_QUESTS = [
  {
    id: 'xp-20',
    title: 'Ganhe 20 XP',
    description: 'Dê o primeiro passo concluindo um cenário de Soft Skills.',
    targetXp: 20,
    color: '#FF9600',
    ledge: '#CC6F00',
    icon: Flame,
  },
  {
    id: 'xp-50',
    title: 'Ganhe 50 XP',
    description: 'Bata sua meta diária padrão com foco em comunicação.',
    targetXp: 50,
    color: '#1CB0F6',
    ledge: '#0369A1',
    icon: Zap,
  },
  {
    id: 'xp-100',
    title: 'Ganhe 100 XP',
    description: 'Construa consistência em decisões de liderança prática.',
    targetXp: 100,
    color: '#9B51E0',
    ledge: '#6B21A8',
    icon: BrainCircuit,
  },
  {
    id: 'xp-250',
    title: 'Ganhe 250 XP',
    description: 'Acelere sua subida de Elo dominando conversas difíceis.',
    targetXp: 250,
    color: '#00CD9C',
    ledge: '#047857',
    icon: Zap,
  },
  {
    id: 'xp-500',
    title: 'Ganhe 500 XP',
    description: 'Nível avançado de inteligência emocional sob pressão.',
    targetXp: 500,
    color: '#FFC800',
    ledge: '#CC9600',
    icon: Crown,
  },
];

export function QuestsPage({ onNavigate }: QuestsPageProps) {
  const xp = useBoundStore((s) => s.xp);
  const completedCount = XP_QUESTS.filter((q) => xp >= q.targetXp).length;

  return (
    <div className="space-y-5 pb-10">
      {/* Top Cartoon Banner in Evoala Blue/Purple with Target & Chest Illustration */}
      <div className="rounded-3xl bg-[#7C4DFF] border-2 border-[#9D78FF] border-b-[6px] border-b-[#5B2FD6] p-5 text-white">
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0">
            <span className="inline-flex items-center px-3 py-1 rounded-xl bg-black/20 text-[11px] font-black uppercase tracking-wider text-white mb-2">
              {completedCount}/{XP_QUESTS.length} Concluídas
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-black tracking-wide leading-tight">
              Missões Diárias
            </h1>
            <p className="text-xs sm:text-sm font-bold text-white/90 mt-1 leading-snug">
              Complete desafios de Soft Skills e desbloqueie baús de recompensa!
            </p>
          </div>

          <QuestTargetChestSvg />
        </div>

        {onNavigate && (
          <button
            type="button"
            onClick={() => onNavigate('gatekeeper')}
            className="mt-4 inline-flex items-center gap-2 bg-white text-[#5B2FD6] hover:bg-slate-50 border-2 border-white border-b-4 border-b-slate-300 active:border-b-2 active:translate-y-[2px] px-4 py-2 rounded-xl font-display text-xs font-black uppercase tracking-wider cursor-pointer transition-all"
          >
            <BrainCircuit size={16} strokeWidth={2.8} /> Treinar no Gatekeeper IA
          </button>
        )}
      </div>

      {/* Duolingo-Style Tactile Quest Cards with Thick Progress Bar + Right Gold Chest */}
      <div className="space-y-3.5">
        {XP_QUESTS.map((quest) => {
          const Icon = quest.icon;
          const current = Math.min(quest.targetXp, xp);
          const pct = Math.min(100, Math.round((current / quest.targetXp) * 100));
          const isDone = pct >= 100;

          return (
            <div
              key={quest.id}
              className={`rounded-2xl p-4 border-2 border-b-[5px] transition-all ${
                isDone
                  ? 'bg-[#142D1A] border-[#58CC02] border-b-[#46A302]'
                  : 'bg-[#1A2B34] border-[#37464F] border-b-[#25323A]'
              }`}
            >
              <div className="flex items-center gap-4">
                {/* Large Colorful Cartoon Icon on Left */}
                <div
                  className="w-14 h-14 rounded-2xl border-2 border-b-4 flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: isDone ? '#58CC02' : quest.color,
                    borderColor: isDone ? '#58CC02' : quest.color,
                    borderBottomColor: isDone ? '#46A302' : quest.ledge,
                  }}
                >
                  <Icon
                    size={28}
                    strokeWidth={2.8}
                    fill="rgba(255,255,255,0.22)"
                    className="text-white"
                  />
                </div>

                {/* Title + Progress Track with Gold Chest at Right End */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h2 className="font-display text-base sm:text-lg font-black tracking-wide text-white truncate">
                      {quest.title}
                    </h2>
                    <span
                      className={`font-display text-xs font-black shrink-0 ${
                        isDone ? 'text-[#58CC02]' : 'text-[#FFC800]'
                      }`}
                    >
                      {current} / {quest.targetXp} XP
                    </span>
                  </div>

                  <p className="text-xs font-bold text-slate-300 mb-3 leading-snug">
                    {quest.description}
                  </p>

                  {/* Thick Bar with Top Gloss Highlight + Gold Chest Icon on Right Tip */}
                  <div className="flex items-center">
                    <div className="relative flex-1 h-5 rounded-full bg-[#37464F] overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 after:content-[''] after:block after:h-1.5 after:mx-2 after:mt-1 after:rounded-full after:bg-white/30 ${
                          isDone ? 'bg-[#58CC02]' : 'bg-sky-500'
                        }`}
                        style={{ width: `${Math.max(8, pct)}%` }}
                      />
                    </div>
                    <div className="-ml-2 relative z-10 shrink-0">
                      <QuestRewardChestSvg unlocked={isDone} />
                      {isDone && (
                        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#58CC02] border border-[#131F24] flex items-center justify-center">
                          <Check size={10} strokeWidth={4} className="text-white" />
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function QuestTargetChestSvg() {
  return (
    <svg width="78" height="72" viewBox="0 0 80 74" fill="none" className="shrink-0">
      <circle cx="38" cy="36" r="28" fill="#1CB0F6" stroke="#131F24" strokeWidth="3" />
      <circle cx="38" cy="36" r="19" fill="#FFFFFF" />
      <circle cx="38" cy="36" r="11" fill="#FF4B4B" />
      <circle cx="38" cy="36" r="4.5" fill="#FFC800" />
      <rect
        x="42"
        y="38"
        width="30"
        height="24"
        rx="5"
        fill="#D9822B"
        stroke="#131F24"
        strokeWidth="2.5"
      />
      <rect
        x="42"
        y="35"
        width="30"
        height="9"
        rx="3.5"
        fill="#F5A623"
        stroke="#131F24"
        strokeWidth="2.5"
      />
      <rect x="46" y="36" width="4.5" height="24" fill="#FFC800" />
      <rect x="63" y="36" width="4.5" height="24" fill="#FFC800" />
      <rect x="53.5" y="42" width="7" height="7" rx="2" fill="#FFE066" stroke="#131F24" strokeWidth="1.5" />
    </svg>
  );
}

function QuestRewardChestSvg({ unlocked }: { unlocked: boolean }) {
  return (
    <svg width="34" height="30" viewBox="0 0 36 32" fill="none">
      <rect
        x="3"
        y="9"
        width="30"
        height="19"
        rx="4"
        fill={unlocked ? '#D9822B' : '#4E606B'}
        stroke="#131F24"
        strokeWidth="2"
      />
      <rect
        x="3"
        y="6"
        width="30"
        height="8"
        rx="3"
        fill={unlocked ? '#FFC800' : '#647985'}
        stroke="#131F24"
        strokeWidth="2"
      />
      <rect x="8" y="7" width="4" height="20" fill={unlocked ? '#FFE066' : '#859AA6'} />
      <rect x="24" y="7" width="4" height="20" fill={unlocked ? '#FFE066' : '#859AA6'} />
      <rect
        x="14.5"
        y="12.5"
        width="7"
        height="7"
        rx="2"
        fill={unlocked ? '#FFE066' : '#9EB0BA'}
        stroke="#131F24"
        strokeWidth="1.4"
      />
    </svg>
  );
}
