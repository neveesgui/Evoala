import { Crown, Sparkles, ArrowUp, ArrowDown, Medal } from 'lucide-react';
import {
  ELO_TIERS,
  getEloFromXp,
  useBoundStore,
  type EloName,
} from '../stores/useBoundStore';
import { useAppStore } from '../store/useAppStore';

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

  const currentIdx = Math.max(
    0,
    ELO_TIERS.findIndex((t) => t.name === currentElo)
  );

  // Rotate display window so current Elo sits prominently in the center of the showcase
  const showcaseTiers = [-2, -1, 0, 1, 2].map((offset) => {
    const idx = Math.max(0, Math.min(ELO_TIERS.length - 1, currentIdx + offset));
    return { tier: ELO_TIERS[idx], offset, uniqueKey: `${idx}-${offset}` };
  });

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
  const demotionStartIndex = Math.max(4, entries.length - 2);

  return (
    <div className="space-y-5 pb-10">
      {/* Top Vector Shields / Trophies Showcase with Current Elo Glowing Center */}
      <div className="rounded-3xl bg-[#1A2B34] border-2 border-[#37464F] border-b-[6px] p-5 text-center">
        <span className="inline-flex items-center px-3 py-1 rounded-xl bg-sky-500/15 border-2 border-sky-500/40 text-[11px] font-black uppercase tracking-wider text-sky-400 mb-4">
          Ligas de Soft Skills • Semana Atual
        </span>

        {/* Side-by-Side Cartoon Shields Showcase (Center Current Elo Enlarged & Glowing) */}
        <div className="flex items-end justify-center gap-2 sm:gap-4 mb-4 py-1">
          {showcaseTiers.map(({ tier, offset, uniqueKey }) => {
            const isCenter = offset === 0;
            const isLocked = ELO_TIERS.findIndex((t) => t.name === tier.name) > currentIdx;
            const size = isCenter ? 76 : Math.abs(offset) === 1 ? 52 : 42;

            return (
              <div
                key={uniqueKey}
                className={`flex flex-col items-center transition-transform ${
                  isCenter ? 'scale-105 z-10' : 'opacity-70'
                }`}
              >
                <div
                  className="relative flex items-center justify-center rounded-full"
                  style={
                    isCenter
                      ? {
                          filter: `drop-shadow(0 0 14px ${tier.color}88)`,
                        }
                      : undefined
                  }
                >
                  <EloShieldSvg
                    eloName={tier.name}
                    color={isLocked ? '#435561' : tier.color}
                    size={size}
                    highlight={isCenter}
                  />
                </div>
                {isCenter && (
                  <span
                    className="mt-1 px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider text-[#131F24]"
                    style={{ backgroundColor: tier.color }}
                  >
                    Atual
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <h1 className="font-display text-2xl sm:text-3xl font-black tracking-wide text-white">
          Divisão {currentElo}
        </h1>
        <p className="text-xs sm:text-sm font-bold text-slate-300 mt-1 mb-4">
          Os 3 primeiros sobem de Elo • Você está em{' '}
          <span className="text-[#FFC800] font-black">#{userRank}</span> ({xp} XP)
        </p>

        {/* Compact Full 10-Elo Ladder Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1">
          {ELO_TIERS.map((tier) => {
            const isCurrent = tier.name === currentElo;
            return (
              <div
                key={tier.name}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-black shrink-0 border-2 ${
                  isCurrent
                    ? 'bg-sky-500/20 border-sky-400 text-white'
                    : 'bg-[#131F24] border-[#2B3B44] text-slate-400'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: tier.color }}
                />
                <span>{tier.name}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Clean Rounded Leaderboard Rows + Green Promotion / Red Demotion Dividers */}
      <div className="space-y-2.5">
        {/* Green Promotion Zone Header */}
        <div className="flex items-center justify-center gap-2 py-1.5 px-3 rounded-xl bg-[#58CC02]/15 border-2 border-[#58CC02]/40 text-[#58CC02] font-display text-xs font-black uppercase tracking-wider">
          <ArrowUp size={15} strokeWidth={3} />
          Zona de Promoção — Top 3
          <ArrowUp size={15} strokeWidth={3} />
        </div>

        {entries.map((entry, idx) => {
          const position = idx + 1;
          const entryElo = getEloFromXp(entry.xp);
          const isTop3 = position <= 3;

          return (
            <div key={entry.id} className="space-y-2.5">
              {/* Green Promotion Divider after #3 */}
              {idx === 3 && (
                <div className="flex items-center gap-3 py-1">
                  <div className="h-1 flex-1 rounded-full bg-[#58CC02]" />
                  <span className="text-[11px] font-black uppercase tracking-wider text-[#58CC02] flex items-center gap-1 shrink-0">
                    <ArrowUp size={14} strokeWidth={3} /> Sobem de Elo
                  </span>
                  <div className="h-1 flex-1 rounded-full bg-[#58CC02]" />
                </div>
              )}

              {/* Red Demotion Divider before Bottom 2 */}
              {idx === demotionStartIndex && (
                <div className="flex items-center gap-3 py-1">
                  <div className="h-1 flex-1 rounded-full bg-[#FF4B4B]" />
                  <span className="text-[11px] font-black uppercase tracking-wider text-[#FF4B4B] flex items-center gap-1 shrink-0">
                    <ArrowDown size={14} strokeWidth={3} /> Zona de Rebaixamento
                  </span>
                  <div className="h-1 flex-1 rounded-full bg-[#FF4B4B]" />
                </div>
              )}

              <div
                className={`flex items-center justify-between gap-3 p-3.5 rounded-2xl border-2 border-b-4 transition-all ${
                  entry.isCurrentUser
                    ? 'bg-sky-500/15 border-sky-400 border-b-sky-500'
                    : isTop3
                      ? 'bg-[#1A2B34] border-[#37464F] border-b-[#25323A]'
                      : idx >= demotionStartIndex
                        ? 'bg-[#26181D] border-[#522931] border-b-[#3A1C22]'
                        : 'bg-[#17252D] border-[#2B3B44] border-b-[#1D2A32]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  {/* Top 3 Cartoon Medals or Position */}
                  <div
                    className={`w-9 h-9 rounded-xl border-b-[3px] flex items-center justify-center font-display text-sm font-black shrink-0 ${
                      position === 1
                        ? 'bg-[#FFC800] border-b-[#CC9600] text-[#5C3A00]'
                        : position === 2
                          ? 'bg-[#CBD5E1] border-b-[#94A3B8] text-[#1E293B]'
                          : position === 3
                            ? 'bg-[#FF9600] border-b-[#CC6F00] text-[#4A2500]'
                            : 'bg-[#131F24] border border-[#2B3B44] border-b-[#2B3B44] text-slate-400'
                    }`}
                  >
                    {position === 1 ? (
                      <Crown size={18} strokeWidth={3} />
                    ) : position <= 3 ? (
                      <Medal size={18} strokeWidth={3} />
                    ) : (
                      position
                    )}
                  </div>

                  {/* Avatar Circle */}
                  <div
                    className="w-11 h-11 rounded-full border-2 border-[#131F24] flex items-center justify-center font-display text-sm font-black text-[#131F24] shrink-0"
                    style={{ backgroundColor: entry.color }}
                  >
                    {entry.initials}
                  </div>

                  <div className="min-w-0">
                    <p className="font-display text-sm sm:text-base font-black text-white truncate">
                      {entry.name} {entry.isCurrentUser && '(Você)'}
                    </p>
                    <span className="text-xs font-extrabold text-slate-400">
                      Elo {entryElo}
                    </span>
                  </div>
                </div>

                {/* Tactile XP Chip */}
                <div className="inline-flex items-center gap-1 bg-[#131F24] border-2 border-[#37464F] px-3 py-1.5 rounded-xl shrink-0">
                  <Sparkles size={13} fill="#FFC800" className="text-[#FFC800]" />
                  <span className="font-display text-xs sm:text-sm font-black text-[#FFC800]">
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

function EloShieldSvg({
  eloName,
  color,
  size,
  highlight,
}: {
  eloName: EloName;
  color: string;
  size: number;
  highlight?: boolean;
}) {
  const showCrown = eloName === 'Desafiante' || eloName === 'Grão-Mestre' || eloName === 'Mestre';
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none">
      <path
        d="M32 6 L54 14 V31 C54 45.5 44 55.2 32 59 C20 55.2 10 45.5 10 31 V14 L32 6 Z"
        fill={color}
        stroke="#131F24"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M17 17.5 L32 12 L47 17.5 V30.5 C47 41.2 40.2 48.5 32 51.8"
        fill="rgba(255,255,255,0.18)"
      />
      {showCrown ? (
        <path
          d="M21 37 L23.5 25 L29 30.5 L32 23 L35 30.5 L40.5 25 L43 37 H21 Z"
          fill={highlight ? '#FFFFFF' : 'rgba(255,255,255,0.88)'}
          stroke="#131F24"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M32 21 L35.2 27.6 L42.5 28.6 L37.2 33.7 L38.5 41 L32 37.5 L25.5 41 L26.8 33.7 L21.5 28.6 L28.8 27.6 Z"
          fill={highlight ? '#FFFFFF' : 'rgba(255,255,255,0.88)'}
          stroke="#131F24"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
    </svg>
  );
}
