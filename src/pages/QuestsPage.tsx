import { Target, CheckCircle2, Sparkles, BrainCircuit } from 'lucide-react';
import { useBoundStore } from '../stores/useBoundStore';
import { ProgressBar } from '../components/ui/ProgressBar';
import { Button } from '../components/ui/Button';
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
  },
  {
    id: 'xp-50',
    title: 'Ganhe 50 XP',
    description: 'Bata sua meta diária padrão com foco em comunicação.',
    targetXp: 50,
  },
  {
    id: 'xp-100',
    title: 'Ganhe 100 XP',
    description: 'Construa consistência em decisões de liderança prática.',
    targetXp: 100,
  },
  {
    id: 'xp-250',
    title: 'Ganhe 250 XP',
    description: 'Acelere sua subida de Elo dominando conversas difíceis.',
    targetXp: 250,
  },
  {
    id: 'xp-500',
    title: 'Ganhe 500 XP',
    description: 'Nível avançado de inteligência emocional sob pressão.',
    targetXp: 500,
  },
];

export function QuestsPage({ onNavigate }: QuestsPageProps) {
  const xp = useBoundStore((s) => s.xp);
  const completedCount = XP_QUESTS.filter((q) => xp >= q.targetXp).length;

  return (
    <div className="space-y-5 pb-8">
      {/* Header Card */}
      <div className="tactile-card p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-13 h-13 rounded-2xl bg-[#1CB0F6]/15 border-2 border-[#1CB0F6]/40 flex items-center justify-center shrink-0">
              <Target size={26} className="text-[#1CB0F6]" />
            </div>
            <div>
              <span className="block text-[11px] font-extrabold uppercase tracking-wider text-[#1CB0F6]">
                {completedCount}/{XP_QUESTS.length} Concluídas
              </span>
              <h1 className="font-display text-2xl font-black text-white leading-tight">
                Missões de XP
              </h1>
              <p className="text-xs font-medium text-slate-400 mt-0.5">
                Complete missões ganhando XP em cenários de Soft Skills.
              </p>
            </div>
          </div>

          {onNavigate && (
            <Button
              variant="glass"
              size="sm"
              onClick={() => onNavigate('gatekeeper')}
              className="self-start sm:self-center shrink-0"
            >
              <BrainCircuit size={15} className="text-[#CE82FF]" /> Gatekeeper IA
            </Button>
          )}
        </div>
      </div>

      {/* Progressive XP Quests List */}
      <div className="tactile-card p-4 sm:p-5 space-y-3.5">
        {XP_QUESTS.map((quest) => {
          const current = Math.min(quest.targetXp, xp);
          const pct = Math.min(100, Math.round((current / quest.targetXp) * 100));
          const isDone = pct >= 100;

          return (
            <div
              key={quest.id}
              className={`rounded-2xl p-4 border-2 transition-colors ${
                isDone
                  ? 'bg-[#58CC02]/10 border-[#58CC02]/45'
                  : 'bg-[#131F24] border-[#263740]'
              }`}
            >
              <div className="flex items-start justify-between gap-3 mb-2.5">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="font-display text-base font-extrabold text-white">
                      {quest.title}
                    </h2>
                    {isDone && (
                      <span className="inline-flex items-center gap-1 bg-[#58CC02] text-[#071908] px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider">
                        <CheckCircle2 size={11} strokeWidth={3} /> Concluída
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-medium text-slate-400 mt-0.5">{quest.description}</p>
                </div>

                <span className="inline-flex items-center gap-1 bg-[#FFC800]/15 text-[#FFC800] px-2.5 py-1 rounded-full text-xs font-extrabold shrink-0">
                  <Sparkles size={12} /> {current}/{quest.targetXp} XP
                </span>
              </div>

              <ProgressBar
                value={pct}
                variant={isDone ? 'green' : 'blue'}
                height="md"
                ariaLabel={quest.title}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
