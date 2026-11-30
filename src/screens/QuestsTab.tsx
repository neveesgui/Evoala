import { Target, BrainCircuit, Sparkles, Flame, CheckCircle2 } from 'lucide-react';
import { useBoundStore } from '../stores/useBoundStore';
import { ProgressBar } from '../components/ui/ProgressBar';
import { Button } from '../components/ui/Button';
import { EvolutionTab } from './EvolutionTab';
import type { MainRoute } from '../components/layout/LeftSidebar';

interface QuestsTabProps {
  onNavigate?: (route: MainRoute) => void;
}

export function QuestsTab({ onNavigate }: QuestsTabProps) {
  const dailyXpEarned = useBoundStore((s) => s.dailyXpEarned);
  const streak = useBoundStore((s) => s.streak);
  const completedLessonIds = useBoundStore((s) => s.completedLessonIds);

  const quests = [
    {
      id: 'q1',
      title: 'Ganhe 20 XP hoje',
      subtitle: 'Complete qualquer lição de Soft Skills',
      current: Math.min(20, dailyXpEarned),
      target: 20,
      reward: '+10 XP',
    },
    {
      id: 'q2',
      title: 'Alcance 50 XP de prática',
      subtitle: 'Mantenha o ritmo constante na trilha',
      current: Math.min(50, dailyXpEarned),
      target: 50,
      reward: '+25 XP',
    },
    {
      id: 'q3',
      title: 'Conclua 2 lições completas',
      subtitle: 'Avance nos módulos de Comunicação ou Liderança',
      current: Math.min(2, completedLessonIds.length),
      target: 2,
      reward: '+30 XP',
    },
    {
      id: 'q4',
      title: 'Mantenha sua Ofensiva ativa',
      subtitle: 'Pratique Soft Skills todos os dias',
      current: Math.min(3, streak),
      target: 3,
      reward: 'Badge Fogo',
    },
  ];

  return (
    <div className="space-y-6 pb-8">
      {/* Daily Quests Header */}
      <div className="px-1 pt-2 flex items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-[#1CB0F6]">
            <Target size={13} /> Desafios do Dia
          </span>
          <h1 className="font-display text-2xl font-black text-white">Missões & Evolução</h1>
        </div>

        {onNavigate && (
          <Button variant="glass" size="sm" onClick={() => onNavigate('gatekeeper')}>
            <BrainCircuit size={15} className="text-[#CE82FF]" /> Gatekeeper
          </Button>
        )}
      </div>

      {/* Quests List */}
      <div className="tactile-card p-5 space-y-4">
        {quests.map((q) => {
          const pct = Math.min(100, Math.round((q.current / q.target) * 100));
          const done = pct >= 100;
          return (
            <div key={q.id} className="bg-[#131F24] border border-[#263740] rounded-2xl p-4">
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <h3 className="font-display text-sm font-extrabold text-white flex items-center gap-1.5">
                    {done ? (
                      <CheckCircle2 size={16} className="text-[#58CC02]" />
                    ) : (
                      <Flame size={15} className="text-[#FF9600]" />
                    )}
                    {q.title}
                  </h3>
                  <p className="text-[11px] font-medium text-slate-400 mt-0.5">{q.subtitle}</p>
                </div>
                <span className="inline-flex items-center gap-1 bg-[#FFC800]/15 text-[#FFC800] px-2.5 py-0.5 rounded-full text-[11px] font-extrabold shrink-0">
                  <Sparkles size={11} /> {q.reward}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <ProgressBar
                  value={pct}
                  variant={done ? 'green' : 'blue'}
                  height="sm"
                  ariaLabel={q.title}
                />
                <span className="text-xs font-extrabold text-slate-300 shrink-0">
                  {q.current}/{q.target}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Behavioral Evolution Dashboard */}
      <EvolutionTab />
    </div>
  );
}
