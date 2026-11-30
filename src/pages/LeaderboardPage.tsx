import {
  ShieldAlert,
  Shield,
  ShieldCheck,
  Medal,
  Star,
  Gem,
  Trophy,
  Crown,
  Flame,
  Rocket,
  Sparkles,
  ArrowUp,
} from 'lucide-react';
import {
  ELO_TIERS,
  getEloFromXp,
  useBoundStore,
  type EloName,
} from '../stores/useBoundStore';
import { useAppStore } from '../store/useAppStore';

const ELO_ICON_MAP: Record<EloName, typeof Shield> = {
  Ferro: ShieldAlert,
  Bronze: Shield,
  Prata: ShieldCheck,
  Ouro: Medal,
  Platina: Star,
  Esmeralda: Gem,
  Diamante: Gem,
  Mestre: Trophy,
  'Grão-Mestre': Flame,
  Desafiante: Rocket,
};

const DEMO_PARTICIPANTS = [
  { id: 'p1', name: 'Camila Ferreira', initials: 'CF', color: '#CE82FF', xp: 1420 },
  { id: 'p2', name: 'Rafael Monteiro', initials: 'RM', color: '#FF9600', xp: 1180 },
  { id: 'p3', name: 'Beatriz Nogueira', initials: 'BN', color: '#10D998', xp: 920 },
  { id: 'p4', name: 'Lucas Cavalcanti', initials: 'LC', color: '#1CB0F6', xp: 640 },
  { id: 'p5', name: 'Fernanda Dias', initials: 'FD', color: '#FFC800', xp: 410 },
  { id: 'p6', name: 'Bruno Teixeira', initials: 'BT', color: '#FF66B2', xp: 245 },
  { id: 'p7', name: 'Juliana Prado', initials: 'JP', color: '#2DD4BF', xp: 110 },
  { id: 'p8', name: 'Thiago Mendes', initials: 'TM', color: '#64748B', xp: 40 },
];

export function LeaderboardPage() {
  const xp = useBoundStore((s) => s.xp);
  const currentElo = useBoundStore((s) => s.currentElo);
  const userName = useAppStore((s) => s.userName);

  const currentTier = ELO_TIERS.find((t) => t.name === currentElo) || ELO_TIERS[0];
  const CurrentEloIcon = ELO_ICON_MAP[currentElo];

  const displayName = userName?.trim() || 'Você';
  const userInitials = displayName
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const entries = [
    ...DEMO_PARTICIPANTS.map((p) => ({ ...p, isCurrentUser: false })),
    {
      id: 'current-user',
      name: displayName,
      initials: userInitials || 'VC',
      color: '#1CB0F6',
      xp,
      isCurrentUser: true,
    },
  ].sort((a, b) => b.xp - a.xp);

  const userRank = entries.findIndex((e) => e.isCurrentUser) + 1;

  return (
    <div className="space-y-5 pb-8">
      {/* Header Card with Current Elo Emblem */}
      <div className="tactile-card p-5">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border-2"
              style={{
                backgroundColor: `${currentTier.color}20`,
                borderColor: `${currentTier.color}66`,
              }}
            >
              <CurrentEloIcon size={28} style={{ color: currentTier.color }} />
            </div>
            <div className="min-w-0">
              <span className="block text-[11px] font-extrabold uppercase tracking-wider text-[#1CB0F6]">
                Ranking Semanal de Soft Skills
              </span>
              <h1 className="font-display text-2xl font-black text-white leading-tight truncate">
                Elo {currentElo}
              </h1>
              <p className="text-xs font-medium text-slate-400 mt-0.5">
                Ganhe XP em cenários reais para subir no ranking e conquistar o próximo Elo.
              </p>
            </div>
          </div>

          <div className="bg-[#131F24] border-2 border-[#2C3E47] rounded-2xl px-3.5 py-2 text-center shrink-0">
            <span className="block text-[10px] font-bold uppercase text-slate-400">Posição</span>
            <span className="font-display text-2xl font-black text-[#FFC800]">#{userRank}</span>
          </div>
        </div>

        {/* All 10 Elos Ladder Strip */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {ELO_TIERS.map((tier) => {
            const TierIcon = ELO_ICON_MAP[tier.name];
            const isCurrent = tier.name === currentElo;
            return (
              <div
                key={tier.name}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold shrink-0 border ${
                  isCurrent
                    ? 'bg-[#1CB0F6]/20 border-[#1CB0F6] text-white'
                    : 'bg-[#131F24] border-[#263740] text-slate-400'
                }`}
              >
                <TierIcon size={12} style={{ color: tier.color }} />
                <span>{tier.name}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Ordered Leaderboard */}
      <div className="tactile-card p-3 sm:p-4 space-y-2">
        <div className="flex items-center gap-1.5 px-2 pb-1 text-[11px] font-extrabold uppercase tracking-wider text-[#10D998]">
          <ArrowUp size={14} strokeWidth={2.8} /> Zona de Promoção — Top 3 da Semana
        </div>

        {entries.map((entry, idx) => {
          const position = idx + 1;
          const entryElo = getEloFromXp(entry.xp);
          const isTop3 = position <= 3;

          return (
            <div key={entry.id}>
              {position === 4 && (
                <div className="flex items-center gap-2 my-2.5 px-2">
                  <div className="h-px flex-1 bg-[#263740]" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    Demais Participantes
                  </span>
                  <div className="h-px flex-1 bg-[#263740]" />
                </div>
              )}

              <div
                className={`flex items-center justify-between gap-3 p-3 rounded-2xl transition-colors ${
                  entry.isCurrentUser
                    ? 'bg-[#1CB0F6]/15 border-2 border-[#1CB0F6]'
                    : isTop3
                      ? 'bg-[#10D998]/8 border border-[#10D998]/25'
                      : 'bg-[#131F24] border border-[#23323A]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  {/* Position Medal */}
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-display text-xs font-black shrink-0 ${
                      position === 1
                        ? 'bg-[#FFC800] text-[#1C1200]'
                        : position === 2
                          ? 'bg-slate-300 text-[#131F24]'
                          : position === 3
                            ? 'bg-[#FF9600] text-[#1C0F00]'
                            : 'text-slate-400'
                    }`}
                  >
                    {position === 1 ? <Crown size={15} /> : `${position}º`}
                  </div>

                  {/* Avatar Initials */}
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-display text-xs font-black text-[#131F24] shrink-0"
                    style={{ backgroundColor: entry.color }}
                  >
                    {entry.initials}
                  </div>

                  <div className="min-w-0">
                    <p className="font-display text-sm font-extrabold text-white truncate">
                      {entry.name} {entry.isCurrentUser && '(Você)'}
                    </p>
                    <span className="text-[11px] font-bold text-slate-400">Elo {entryElo}</span>
                  </div>
                </div>

                {/* XP Pill */}
                <div className="inline-flex items-center gap-1 bg-[#1B2B34] border border-[#2C3E47] px-3 py-1 rounded-full shrink-0">
                  <Sparkles size={12} className="text-[#FFC800]" />
                  <span className="font-display text-xs font-black text-[#FFC800]">
                    {entry.xp} XP
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
