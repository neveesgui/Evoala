import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Send,
  Star,
  RotateCcw,
  Sparkles,
  Zap,
  ChevronLeft,
  ShieldAlert,
  Cpu,
  BrainCircuit,
  HeartHandshake,
  ShieldCheck,
  Target,
  Play,
} from 'lucide-react';
import {
  GATEKEEPER_SCENARIOS,
  type GatekeeperScenario,
} from '../data/curriculum';
import {
  evaluateGatekeeperResponseAsync,
  type GatekeeperEvaluation,
} from '../utils/gatekeeperEngine';
import { useAppStore } from '../store/useAppStore';
import { useBoundStore } from '../stores/useBoundStore';
import { CoalaMascot } from '../components/CoalaMascot';
import { TactileButton, TactileCard } from '../components/ui/TactileUI';
import { soundFX } from '../utils/soundEffects';

export function GatekeeperTab() {
  const { recordGatekeeperSession, geminiApiKey } = useAppStore();
  const [activeScenario, setActiveScenario] = useState<GatekeeperScenario | null>(null);
  const [inputText, setInputText] = useState('');
  const [sentMessage, setSentMessage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [evaluation, setEvaluation] = useState<GatekeeperEvaluation | null>(null);

  const startScenario = (scenario: GatekeeperScenario) => {
    soundFX.playTap();
    setActiveScenario(scenario);
    setInputText('');
    setSentMessage(null);
    setEvaluation(null);
    setIsAnalyzing(false);
  };

  const handleSubmit = async (
    text: string,
    presetQuality?: 'master' | 'good' | 'reactive'
  ) => {
    if (!activeScenario || !text.trim() || isAnalyzing) return;
    soundFX.playSelect();
    setSentMessage(text.trim());
    setInputText('');
    setIsAnalyzing(true);

    const result = await evaluateGatekeeperResponseAsync(activeScenario, text.trim(), {
      presetQuality,
      userGeminiKey: geminiApiKey,
    });

    setEvaluation(result);
    setIsAnalyzing(false);

    recordGatekeeperSession({
      scenarioId: activeScenario.id,
      scenarioTitle: activeScenario.title,
      clarity: result.clarity,
      empathy: result.empathy,
      control: result.control,
      stars: result.stars,
      xpEarned: result.xpEarned,
    });
    useBoundStore.getState().addXp(result.xpEarned);

    if (result.stars >= 4) {
      soundFX.playVictory();
      confetti({
        particleCount: 55,
        spread: 60,
        origin: { y: 0.65 },
        colors: ['#00CD9C', '#1CB0F6', '#FFC800', '#CE82FF'],
      });
    } else {
      soundFX.playWrong();
    }
  };

  if (!activeScenario) {
    return (
      <div className="space-y-5 pb-10">
        {/* Cartoon Hero Card — Coala Avaliador Gatekeeper */}
        <div className="rounded-3xl bg-[#7C4DFF] border-2 border-[#9B75FF] border-b-[6px] border-b-[#5B2FD6] p-5 text-white">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-black/15 border-2 border-white/20 flex items-center justify-center shrink-0">
              <CoalaMascot mood="thinking" size={98} />
            </div>
            <div className="min-w-0">
              <span className="inline-flex items-center gap-1.5 bg-black/25 px-3 py-1 rounded-xl text-[11px] font-black uppercase tracking-wider mb-1.5">
                <BrainCircuit size={13} strokeWidth={2.8} /> Avaliador Gatekeeper IA
              </span>
              <h1 className="font-display text-2xl sm:text-3xl font-black tracking-wide leading-tight">
                Simulador Sob Pressão
              </h1>
              <p className="text-xs sm:text-sm font-bold text-white/90 mt-1 leading-snug">
                O Coala avalia sua resposta real em conversas difíceis do trabalho!
              </p>
            </div>
          </div>

          {/* 3 Tactile Cartoon Competence Indicators */}
          <div className="grid grid-cols-3 gap-2.5 mb-4">
            <div className="rounded-2xl bg-[#131F24]/85 border-2 border-[#37464F] border-b-4 p-2.5 text-center">
              <HeartHandshake size={22} strokeWidth={2.8} className="text-[#FF66B2] mx-auto mb-1" />
              <span className="block font-display text-[11px] font-black uppercase tracking-wide text-white">
                Empatia
              </span>
            </div>
            <div className="rounded-2xl bg-[#131F24]/85 border-2 border-[#37464F] border-b-4 p-2.5 text-center">
              <ShieldCheck size={22} strokeWidth={2.8} className="text-[#00CD9C] mx-auto mb-1" />
              <span className="block font-display text-[11px] font-black uppercase tracking-wide text-white">
                Resiliência
              </span>
            </div>
            <div className="rounded-2xl bg-[#131F24]/85 border-2 border-[#37464F] border-b-4 p-2.5 text-center">
              <Target size={22} strokeWidth={2.8} className="text-sky-400 mx-auto mb-1" />
              <span className="block font-display text-[11px] font-black uppercase tracking-wide text-white">
                Decisão
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => startScenario(GATEKEEPER_SCENARIOS[0])}
            className="w-full rounded-2xl border-2 border-white border-b-[5px] border-b-slate-300 bg-white hover:bg-slate-50 text-[#5B2FD6] py-3.5 px-6 font-display font-black uppercase tracking-wider text-sm sm:text-base active:border-b-2 active:translate-y-[3px] transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <Play size={18} fill="currentColor" strokeWidth={2.5} /> INICIAR SIMULAÇÃO
          </button>
        </div>

        <p className="font-display text-xs font-black uppercase tracking-wider text-slate-400 px-1">
          Escolha um Cenário Corporativo
        </p>

        <div className="flex flex-col gap-3">
          {GATEKEEPER_SCENARIOS.map((scenario) => {
            const diffBadge =
              scenario.difficulty === 'Extremo'
                ? 'bg-[#FF4B4B] text-white'
                : scenario.difficulty === 'Alto'
                  ? 'bg-[#FF9600] text-[#1C1200]'
                  : 'bg-[#00CD9C] text-[#052920]';

            return (
              <motion.button
                key={scenario.id}
                whileTap={{ y: 2 }}
                onClick={() => startScenario(scenario)}
                className="w-full rounded-2xl bg-[#1A2B34] hover:bg-[#213540] border-2 border-[#37464F] border-b-[5px] border-b-[#25323A] active:border-b-2 active:translate-y-[3px] p-4 text-left transition-all cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-black uppercase tracking-wide text-[#CE82FF] bg-[#CE82FF]/15 border border-[#CE82FF]/40 px-2.5 py-0.5 rounded-xl">
                    {scenario.channel} • {scenario.category}
                  </span>
                  <span
                    className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-xl ${diffBadge}`}
                  >
                    {scenario.difficulty}
                  </span>
                </div>

                <h3 className="font-display text-base sm:text-lg font-black text-white mb-1">
                  {scenario.title}
                </h3>
                <p className="text-xs font-bold text-slate-300 line-clamp-2 leading-relaxed">
                  {scenario.context}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="pt-2 pb-10">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => {
            soundFX.playTap();
            setActiveScenario(null);
          }}
          className="inline-flex items-center gap-1 bg-[#1A2B34] border-2 border-[#37464F] border-b-4 px-3.5 py-2 rounded-2xl font-display text-xs font-black uppercase tracking-wide text-white hover:bg-[#213540] active:border-b-2 active:translate-y-[2px] transition-all cursor-pointer"
        >
          <ChevronLeft size={16} strokeWidth={3} /> Cenários
        </button>

        <span className="inline-flex items-center gap-1.5 bg-[#CE82FF]/15 border-2 border-[#CE82FF]/40 text-[#CE82FF] px-3 py-1 rounded-xl text-xs font-black">
          <ShieldAlert size={14} strokeWidth={2.8} /> {activeScenario.difficulty}
        </span>
      </div>

      <TactileCard className="p-4 mb-4 !border-2 !border-[#37464F] !border-b-[5px]">
        <div className="flex items-center gap-3 pb-3 mb-3 border-b-2 border-[#2A3942]">
          <div className="w-11 h-11 rounded-2xl bg-[#FF4B4B] border-b-4 border-[#CC2929] text-white font-display font-black text-sm flex items-center justify-center shrink-0">
            {activeScenario.personaInitials}
          </div>
          <div className="min-w-0">
            <h2 className="font-display text-base font-black text-white truncate">
              {activeScenario.personaName}
            </h2>
            <p className="text-xs font-bold text-slate-400">
              {activeScenario.personaRole} • {activeScenario.channel}
            </p>
          </div>
        </div>

        <p className="text-xs font-bold text-slate-300 bg-[#131F24] border border-[#2C3E47] rounded-2xl p-3 mb-3.5 leading-relaxed">
          {activeScenario.context}
        </p>

        <div className="bg-[#233540] border-2 border-[#37464F] rounded-2xl rounded-tl-sm p-4 mb-3">
          <p className="text-sm sm:text-base font-bold text-white leading-relaxed">
            "{activeScenario.openingMessage}"
          </p>
        </div>

        {sentMessage && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-end mb-3"
          >
            <div className="bg-sky-500 border-2 border-sky-400 border-b-4 border-b-sky-600 rounded-2xl rounded-tr-sm p-3.5 max-w-[90%] text-white text-sm font-extrabold">
              {sentMessage}
            </div>
          </motion.div>
        )}

        {evaluation?.personaReply && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#233540] border-2 border-[#37464F] rounded-2xl rounded-tl-sm p-4 mt-1"
          >
            <span className="block text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1">
              {activeScenario.personaName} respondeu:
            </span>
            <p className="text-sm font-bold text-slate-100 leading-relaxed">
              "{evaluation.personaReply}"
            </p>
          </motion.div>
        )}

        {isAnalyzing && (
          <div className="flex items-center gap-3 bg-[#CE82FF]/15 border-2 border-[#CE82FF]/40 rounded-2xl p-3.5 mt-3">
            <CoalaMascot mood="thinking" size={56} className="shrink-0" />
            <div>
              <p className="font-display text-sm font-black text-[#CE82FF]">
                Gatekeeper IA analisando...
              </p>
              <p className="text-xs font-bold text-slate-300">
                Avaliando Clareza, Empatia e Controle em tempo real
              </p>
            </div>
          </div>
        )}
      </TactileCard>

      {!sentMessage && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-[#1A2B34] border-2 border-[#37464F] border-b-[5px] p-4">
            <label className="block text-xs font-black uppercase tracking-wider text-slate-300 mb-2">
              Escreva sua resposta (analisada por IA real):
            </label>
            <div className="flex gap-2.5">
              <textarea
                rows={2}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Digite como você responderia na vida real..."
                className="flex-1 bg-[#131F24] border-2 border-[#37464F] rounded-2xl p-3 text-sm font-bold text-white placeholder-slate-500 focus:outline-none focus:border-sky-400 resize-none transition-all"
              />
              <TactileButton
                variant="blue"
                size="sm"
                disabled={inputText.trim().length < 5}
                onClick={() => handleSubmit(inputText)}
                className="self-end h-12 px-4"
              >
                <Send size={18} strokeWidth={2.8} />
              </TactileButton>
            </div>
          </div>

          <div>
            <p className="text-xs font-black text-slate-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5 px-1">
              <Zap size={14} className="text-[#FFC800]" fill="#FFC800" /> Ou teste uma abordagem pronta:
            </p>
            <div className="space-y-2.5">
              {activeScenario.tacticalSuggestions.map((sug, idx) => (
                <motion.button
                  key={idx}
                  whileTap={{ y: 2 }}
                  onClick={() => handleSubmit(sug.text, sug.quality)}
                  className="w-full rounded-2xl bg-[#1A2B34] hover:bg-[#213540] border-2 border-[#37464F] border-b-[5px] border-b-[#25323A] active:border-b-2 active:translate-y-[3px] p-4 text-left transition-all cursor-pointer"
                >
                  <span className="inline-block text-[11px] font-black uppercase tracking-wider text-[#CE82FF] mb-1">
                    {sug.label}
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-slate-200 leading-relaxed">
                    "{sug.text}"
                  </p>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      )}

      <AnimatePresence>
        {evaluation && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          >
            <div className="rounded-3xl bg-[#1A2B34] border-2 border-[#37464F] border-b-[6px] p-5">
              <div className="flex items-center gap-3.5 mb-4">
                <CoalaMascot
                  mood={
                    evaluation.stars >= 4
                      ? 'happy'
                      : evaluation.stars === 3
                        ? 'thinking'
                        : 'sad'
                  }
                  size={84}
                  className="shrink-0"
                />
                <div>
                  <div className="flex items-center gap-1.5 flex-wrap mb-1">
                    <span className="inline-flex items-center gap-1 bg-[#FFC800] text-[#4A2E00] px-2.5 py-0.5 rounded-xl text-xs font-black">
                      <Sparkles size={12} /> +{evaluation.xpEarned} XP
                    </span>
                    <span className="inline-flex items-center gap-1 bg-[#131F24] border border-[#37464F] px-2.5 py-0.5 rounded-xl text-[10px] font-black text-slate-300">
                      <Cpu size={11} /> {evaluation.provider}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-black text-white leading-tight">
                    {evaluation.headline}
                  </h3>
                </div>
              </div>

              <div className="flex items-center justify-center gap-2 bg-[#131F24] border-2 border-[#2C3E47] rounded-2xl py-3 mb-4">
                {[1, 2, 3, 4, 5].map((starIdx) => (
                  <motion.div
                    key={starIdx}
                    initial={{ scale: 0, rotate: -24 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: starIdx * 0.08, type: 'spring', stiffness: 400 }}
                  >
                    <Star
                      size={28}
                      fill={starIdx <= evaluation.stars ? '#FFC800' : '#2C3C45'}
                      stroke={starIdx <= evaluation.stars ? '#CC9600' : '#2C3C45'}
                      strokeWidth={2.5}
                    />
                  </motion.div>
                ))}
              </div>

              <div className="space-y-3 mb-4">
                <TelemetryBar label="Clareza" value={evaluation.clarity} color="#1CB0F6" delay={0.1} />
                <TelemetryBar label="Empatia" value={evaluation.empathy} color="#FF5E9C" delay={0.22} />
                <TelemetryBar
                  label="Controle / Resiliência"
                  value={evaluation.control}
                  color="#00CD9C"
                  delay={0.34}
                />
              </div>

              <div className="bg-[#131F24] border-2 border-[#2C3E47] rounded-2xl p-3.5 mb-4">
                <p className="text-[11px] font-black text-slate-400 uppercase tracking-wider mb-1">
                  Parecer Comportamental
                </p>
                <p className="text-xs sm:text-sm font-bold text-slate-200 leading-relaxed">
                  {evaluation.reason}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <TactileButton
                  variant="white"
                  size="md"
                  onClick={() => startScenario(activeScenario)}
                >
                  <RotateCcw size={15} strokeWidth={2.8} /> Repetir
                </TactileButton>
                <TactileButton
                  variant="mint"
                  size="md"
                  onClick={() => setActiveScenario(null)}
                >
                  Próximo
                </TactileButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function TelemetryBar({
  label,
  value,
  color,
  delay,
}: {
  label: string;
  value: number;
  color: string;
  delay: number;
}) {
  return (
    <div>
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-xs font-black text-slate-200">{label}</span>
        <span className="font-display text-xs font-black text-white">{value}%</span>
      </div>
      <div className="h-4 bg-[#37464F] rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.75, delay, ease: 'easeOut' }}
          className="h-full rounded-full after:content-[''] after:block after:h-1 after:mx-2 after:mt-1 after:rounded-full after:bg-white/30"
          style={{ backgroundColor: color }}
        />
      </div>
    </div>
  );
}
