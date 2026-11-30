import { useState } from 'react';
import {
  Flame,
  Award,
  Sparkles,
  BookOpen,
  BrainCircuit,
  Volume2,
  VolumeX,
  Share2,
  Check,
  Briefcase,
  KeyRound,
  RotateCcw,
  Trophy,
  Zap,
} from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { ELO_TIERS, useBoundStore } from '../stores/useBoundStore';
import { WORK_AREAS, getAreaMeta, getPersonalizedLessons } from '../data/curriculum';
import { CoalaMascot } from '../components/CoalaMascot';
import { TactileButton } from '../components/ui/TactileUI';
import { soundFX } from '../utils/soundEffects';

export function ProfileTab() {
  const {
    userName,
    userLevel,
    userArea,
    xp: appXp,
    streak: appStreak,
    completedLessons,
    gatekeeperHistory,
    metrics,
    soundEnabled,
    geminiApiKey,
    toggleSound,
    setUserArea,
    setGeminiApiKey,
    resetProgress,
  } = useAppStore();

  const boundXp = useBoundStore((s) => s.xp);
  const boundStreak = useBoundStore((s) => s.streak);
  const boundElo = useBoundStore((s) => s.currentElo);
  const boundCompleted = useBoundStore((s) => s.completedLessonIds);

  const xp = Math.max(appXp, boundXp);
  const streak = Math.max(appStreak, boundStreak);
  const mergedCompletedCount = new Set([...completedLessons, ...boundCompleted]).size;

  const [copiedPortfolio, setCopiedPortfolio] = useState(false);
  const [keyInput, setKeyInput] = useState(geminiApiKey);
  const [keySaved, setKeySaved] = useState(false);

  const areaMeta = getAreaMeta(userArea);
  const totalLessons = getPersonalizedLessons(userArea).length;

  const currentIdx = Math.max(
    0,
    ELO_TIERS.findIndex((t) => t.name === boundElo)
  );
  const currentTier = ELO_TIERS[currentIdx];
  const nextTier = ELO_TIERS[currentIdx + 1];

  const progressPct = nextTier
    ? Math.min(
        100,
        Math.max(
          8,
          Math.round(((xp - currentTier.minXp) / (nextTier.minXp - currentTier.minXp)) * 100)
        )
      )
    : 100;

  const readinessScore = Math.round(
    (metrics.clarity +
      metrics.empathy +
      metrics.control +
      metrics.leadership +
      metrics.negotiation) /
      5
  );

  const statCards = [
    {
      label: 'Ofensiva',
      value: `${streak} ${streak === 1 ? 'dia' : 'dias'}`,
      color: '#FF9600',
      ledge: '#CC6F00',
      icon: Flame,
    },
    {
      label: 'XP Total',
      value: `${xp}`,
      color: '#FFC800',
      ledge: '#CC9600',
      icon: Zap,
    },
    {
      label: 'Elo Atual',
      value: boundElo,
      color: currentTier.color,
      ledge: '#25323A',
      icon: Trophy,
    },
    {
      label: 'Lições Concluídas',
      value: `${mergedCompletedCount}/${totalLessons}`,
      color: '#58CC02',
      ledge: '#46A302',
      icon: BookOpen,
    },
  ];

  const badges = [
    {
      id: 'b1',
      title: 'Primeiro Passo',
      desc: 'Conclua 1 lição',
      unlocked: mergedCompletedCount >= 1,
      icon: BookOpen,
      color: '#00CD9C',
    },
    {
      id: 'b2',
      title: 'Sob Pressão',
      desc: '1 cenário no Gatekeeper',
      unlocked: gatekeeperHistory.length >= 1,
      icon: BrainCircuit,
      color: '#CE82FF',
    },
    {
      id: 'b3',
      title: 'Em Chamas',
      desc: 'Ofensiva de 3 dias',
      unlocked: streak >= 3,
      icon: Flame,
      color: '#FF9600',
    },
    {
      id: 'b4',
      title: 'Elo Ouro',
      desc: 'Alcance 800 XP',
      unlocked: xp >= 800,
      icon: Award,
      color: '#FFC800',
    },
  ];

  const handleCopyCertificate = () => {
    soundFX.playCorrect();
    const summary = `Evoala — Portfólio de Soft Skills | ${userName || 'Profissional'} (${areaMeta.label}) | Elo ${boundElo} (${xp} XP) | Prontidão: ${readinessScore}% (Clareza ${metrics.clarity}%, Empatia ${metrics.empathy}%, Controle ${metrics.control}%)`;
    navigator.clipboard?.writeText(summary).catch(() => {});
    setCopiedPortfolio(true);
    setTimeout(() => setCopiedPortfolio(false), 2400);
  };

  const handleSaveKey = () => {
    setGeminiApiKey(keyInput);
    soundFX.playCorrect();
    setKeySaved(true);
    setTimeout(() => setKeySaved(false), 2000);
  };

  return (
    <div className="space-y-5 pb-10">
      {/* Cartoon Hero Profile Banner */}
      <div className="rounded-3xl bg-[#1A2B34] border-2 border-[#37464F] border-b-[6px] p-5 text-center relative">
        <div className="absolute top-4 right-4">
          <button
            onClick={() => {
              toggleSound();
              useBoundStore.getState().toggleSound();
            }}
            className="w-10 h-10 rounded-xl bg-[#131F24] border-2 border-[#37464F] border-b-4 hover:bg-[#223540] active:border-b-2 active:translate-y-[2px] flex items-center justify-center cursor-pointer transition-all"
            title={soundEnabled ? 'Desativar sons' : 'Ativar sons'}
          >
            {soundEnabled ? (
              <Volume2 size={18} strokeWidth={2.8} className="text-[#58CC02]" />
            ) : (
              <VolumeX size={18} strokeWidth={2.8} className="text-slate-500" />
            )}
          </button>
        </div>

        {/* Prominent Avatar Frame */}
        <div className="w-28 h-28 rounded-3xl bg-[#1CB0F6]/15 border-2 border-sky-400 border-b-4 border-b-sky-500 mx-auto mb-3 flex items-center justify-center">
          <CoalaMascot mood="happy" size={104} />
        </div>

        <h1 className="font-display text-2xl sm:text-3xl font-black tracking-wide text-white">
          {userName || 'Competidor Evoala'}
        </h1>
        <p className="text-xs sm:text-sm font-bold text-slate-300 mt-0.5 mb-3">
          {areaMeta.emoji} {areaMeta.label} • {userLevel || 'Júnior'}
        </p>

        <div className="inline-flex items-center gap-1.5 bg-[#FFC800] text-[#4A2E00] px-3.5 py-1 rounded-full mb-4">
          <Sparkles size={14} strokeWidth={2.8} />
          <span className="font-display text-xs font-black uppercase tracking-wider">
            Elo {boundElo} • {xp} XP
          </span>
        </div>

        {nextTier && (
          <div className="text-left bg-[#131F24] border-2 border-[#2B3B44] rounded-2xl p-3.5">
            <div className="flex justify-between text-xs font-black text-white mb-2">
              <span>{currentTier.name}</span>
              <span className="text-sky-400">
                {nextTier.name} ({nextTier.minXp} XP)
              </span>
            </div>
            <div className="h-4 bg-[#37464F] rounded-full overflow-hidden">
              <div
                className="h-full bg-sky-500 rounded-full transition-all duration-500 after:content-[''] after:block after:h-1 after:mx-2 after:mt-1 after:rounded-full after:bg-white/30"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <p className="text-[11px] font-bold text-slate-400 mt-2 text-center">
              Faltam {Math.max(0, nextTier.minXp - xp)} XP para alcançar {nextTier.name}
            </p>
          </div>
        )}
      </div>

      {/* Tactile 2x2 Cartoon Statistics Grid */}
      <div>
        <h2 className="font-display text-xs font-black uppercase tracking-wider text-slate-400 mb-2.5 px-1">
          Estatísticas Gerais
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {statCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="border-2 border-b-4 border-[#37464F] rounded-2xl p-4 bg-[#1A2B34] flex items-center gap-3"
              >
                <div
                  className="w-12 h-12 rounded-2xl border-b-4 flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: stat.color,
                    borderBottomColor: stat.ledge,
                  }}
                >
                  <Icon
                    size={24}
                    strokeWidth={2.8}
                    fill="rgba(255,255,255,0.22)"
                    className="text-white"
                  />
                </div>
                <div className="min-w-0">
                  <span className="block font-display text-lg sm:text-xl font-black text-white leading-tight truncate">
                    {stat.value}
                  </span>
                  <span className="block text-[11px] font-extrabold text-slate-400 truncate">
                    {stat.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Switch Professional Area Anytime */}
      <div className="rounded-2xl bg-[#1A2B34] border-2 border-[#37464F] border-b-4 p-4">
        <div className="flex items-center gap-2 mb-3">
          <Briefcase size={16} strokeWidth={2.8} className="text-[#00CD9C]" />
          <h3 className="font-display text-sm font-black tracking-wide text-white">
            Sua Área de Atuação
          </h3>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {WORK_AREAS.map((area) => {
            const active = area.id === userArea;
            return (
              <button
                key={area.id}
                onClick={() => {
                  soundFX.playSelect();
                  setUserArea(area.id);
                }}
                className={`p-2.5 rounded-2xl border-2 border-b-4 text-center transition-all cursor-pointer active:border-b-2 active:translate-y-[2px] ${
                  active
                    ? 'bg-[#00CD9C]/15 border-[#00CD9C] border-b-[#047857] text-white'
                    : 'bg-[#131F24] border-[#2E3F49] border-b-[#1D2A32] text-slate-400 hover:text-white'
                }`}
              >
                <span className="block text-lg">{area.emoji}</span>
                <span className="text-[11px] font-black">{area.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Soft Skills Readiness Certificate */}
      <div className="rounded-2xl bg-[#1A2B34] border-2 border-[#37464F] border-b-4 p-5">
        <div className="flex items-start justify-between gap-2 mb-2.5">
          <div>
            <span className="inline-block bg-[#00CD9C]/15 border border-[#00CD9C]/40 px-2.5 py-0.5 rounded-xl text-[10px] font-black uppercase text-[#00CD9C] mb-1">
              Portfólio RH / B2B
            </span>
            <h2 className="font-display text-base font-black text-white">
              Certificado de Prontidão
            </h2>
          </div>
          <span className="font-display text-2xl font-black text-[#00CD9C]">
            {readinessScore}%
          </span>
        </div>

        <p className="text-xs font-bold text-slate-300 mb-4 leading-relaxed">
          Compartilhe seu índice de Soft Skills (Clareza {metrics.clarity}%, Empatia{' '}
          {metrics.empathy}%, Controle {metrics.control}%) no LinkedIn ou processos seletivos.
        </p>

        <TactileButton variant="blue" size="md" fullWidth onClick={handleCopyCertificate}>
          {copiedPortfolio ? (
            <>
              <Check size={16} strokeWidth={3} /> Resumo Copiado!
            </>
          ) : (
            <>
              <Share2 size={16} strokeWidth={2.8} /> Copiar Resumo do Portfólio
            </>
          )}
        </TactileButton>
      </div>

      {/* Achievements */}
      <div>
        <h2 className="font-display text-xs font-black uppercase tracking-wider text-slate-400 mb-2.5 px-1">
          Conquistas
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {badges.map((badge) => {
            const Icon = badge.icon;
            return (
              <div
                key={badge.id}
                className={`rounded-2xl bg-[#1A2B34] border-2 border-b-4 border-[#37464F] p-4 text-center ${
                  badge.unlocked ? '' : 'opacity-45'
                }`}
              >
                <div
                  className="w-12 h-12 rounded-2xl border-b-4 flex items-center justify-center mx-auto mb-2"
                  style={{
                    backgroundColor: badge.unlocked ? badge.color : '#26353D',
                    borderBottomColor: badge.unlocked ? 'rgba(0,0,0,0.25)' : '#1B272E',
                  }}
                >
                  <Icon
                    size={22}
                    className={badge.unlocked ? 'text-[#131F24]' : 'text-slate-500'}
                    strokeWidth={2.8}
                  />
                </div>
                <p className="font-display text-xs font-black text-white">{badge.title}</p>
                <p className="text-[11px] font-bold text-slate-400 mt-0.5">{badge.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Optional Free Gemini API Key */}
      <div className="rounded-2xl bg-[#1A2B34] border-2 border-[#37464F] border-b-4 p-4">
        <div className="flex items-center gap-2 mb-1.5">
          <KeyRound size={16} strokeWidth={2.8} className="text-[#CE82FF]" />
          <h3 className="font-display text-sm font-black text-white">IA Real no Gatekeeper</h3>
        </div>
        <p className="text-xs font-bold text-slate-400 mb-3 leading-relaxed">
          O Gatekeeper já usa IA gratuita automaticamente. Para velocidade dedicada com{' '}
          <strong className="text-white">Google Gemini 2.5 Flash</strong> (grátis), cole sua chave:
        </p>
        <div className="flex gap-2">
          <input
            type="password"
            value={keyInput}
            onChange={(e) => setKeyInput(e.target.value)}
            placeholder="AIza... (opcional)"
            className="flex-1 min-w-0 bg-[#131F24] border-2 border-[#37464F] rounded-xl px-3 py-2 text-xs font-bold text-white focus:outline-none focus:border-[#CE82FF]"
          />
          <TactileButton variant="purple" size="sm" onClick={handleSaveKey} className="shrink-0">
            {keySaved ? 'Salvo!' : 'Salvar'}
          </TactileButton>
        </div>
      </div>

      {/* Reset Demo */}
      <div className="pt-1">
        <TactileButton
          variant="white"
          size="sm"
          fullWidth
          onClick={() => {
            resetProgress();
            useBoundStore.getState().resetProgress();
          }}
        >
          <RotateCcw size={14} strokeWidth={2.8} /> Reiniciar Progresso e Onboarding
        </TactileButton>
      </div>
    </div>
  );
}
