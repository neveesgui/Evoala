import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Confetti from 'react-confetti';
import { useWindowSize } from 'react-use';
import { Sparkles, Leaf } from 'lucide-react';
import { CoalaMascot } from '../CoalaMascot';
import { Button } from '../ui/Button';
import { useSoundEffects } from '../../hooks/useSoundEffects';

interface ChestOpeningModalProps {
  isOpen: boolean;
  unitTitle: string;
  rewardXp: number;
  bonusLeaf?: boolean;
  onClaim: () => void;
  onClose: () => void;
}

/**
 * Duolingo-style 3-Step Interactive Chest Opening Modal ("Toque na tela!"):
 * Step 0 -> Closed glowing 3D chest shaking gently ("TOQUE NA TELA!")
 * Step 1 -> Cracked open with golden light beams ("TOQUE MAIS UMA VEZ!")
 * Step 2 -> Burst open with Confetti, Coala celebrating, +XP and optional +1 Leaf!
 */
export function ChestOpeningModal({
  isOpen,
  unitTitle,
  rewardXp,
  bonusLeaf = true,
  onClaim,
  onClose,
}: ChestOpeningModalProps) {
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const { width, height } = useWindowSize();
  const { playClick, playComplete } = useSoundEffects();

  const handleTapScreen = () => {
    if (step === 0) {
      playClick();
      setStep(1);
    } else if (step === 1) {
      playComplete();
      setStep(2);
    }
  };

  const handleFinish = () => {
    onClaim();
    setStep(0);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={step < 2 ? handleTapScreen : undefined}
          className={`fixed inset-0 z-50 bg-[#0D171C]/95 backdrop-blur-sm flex flex-col items-center justify-between px-6 py-12 pt-safe pb-safe select-none ${
            step < 2 ? 'cursor-pointer' : ''
          }`}
        >
          {step === 2 && (
            <Confetti
              width={width}
              height={height}
              recycle={false}
              numberOfPieces={260}
              tweenDuration={5000}
            />
          )}

          {/* Top Progress Dots (3 steps) */}
          <div className="flex flex-col items-center gap-2 z-10">
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#FFC800]">
              Baú de Recompensa • {unitTitle}
            </span>
            <div className="flex items-center gap-2">
              {[0, 1, 2].map((idx) => (
                <div
                  key={idx}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx <= step ? 'w-7 bg-[#FFC800]' : 'w-2.5 bg-[#2A3942]'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Center Interactive Chest Stage */}
          <div className="flex-1 flex flex-col items-center justify-center w-full max-w-[380px] relative z-10">
            {step < 2 ? (
              <div className="flex flex-col items-center">
                {/* Ambient Golden Light Behind Chest */}
                <motion.div
                  animate={{
                    scale: step === 1 ? [1.05, 1.35, 1.05] : [1, 1.15, 1],
                    opacity: step === 1 ? [0.55, 0.85, 0.55] : [0.25, 0.45, 0.25],
                  }}
                  transition={{ duration: 1.4, repeat: Infinity }}
                  className="absolute w-52 h-52 rounded-full bg-[#FFC800]/30 blur-3xl pointer-events-none"
                />

                {/* Animated 3D Chest */}
                <motion.div
                  key={step}
                  initial={step === 1 ? { scale: 0.85, rotate: -6 } : { scale: 0.8 }}
                  animate={
                    step === 1
                      ? {
                          scale: [1, 1.08, 1],
                          rotate: [-4, 4, -4, 4, 0],
                          y: [0, -10, 0],
                        }
                      : {
                          y: [0, -8, 0],
                          rotate: [-2, 2, -2],
                        }
                  }
                  transition={{ duration: step === 1 ? 0.65 : 1.3, repeat: Infinity }}
                  className="relative z-10 mb-8"
                >
                  <InteractiveChestIllustration stage={step === 1 ? 1 : 0} />
                </motion.div>

                <motion.p
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 1.2, repeat: Infinity }}
                  className="font-display text-2xl sm:text-3xl font-black text-white text-center"
                >
                  {step === 0 ? 'Toque na tela!' : 'Mais um toque!'}
                </motion.p>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mt-2">
                  {step === 0 ? 'Abra seu baú de conquista' : 'A recompensa está saindo...'}
                </p>
              </div>
            ) : (
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                className="flex flex-col items-center text-center w-full"
              >
                <CoalaMascot mood="happy" size={146} className="mb-2" />

                <h2 className="font-display text-3xl font-black text-[#FFC800] mb-1">
                  Baú Aberto!
                </h2>
                <p className="text-sm font-medium text-slate-300 mb-6">
                  Você desbloqueou sua recompensa de Soft Skills
                </p>

                <div className="grid grid-cols-2 gap-3 w-full max-w-[320px] mb-6">
                  <div className="bg-[#FFC800] p-[2px] rounded-2xl shadow-[0_4px_0_#CC9600]">
                    <div className="bg-[#1B2B34] rounded-[14px] py-3.5 px-3 flex flex-col items-center">
                      <span className="text-[10px] font-extrabold uppercase text-[#FFC800] mb-1">
                        Bônus XP
                      </span>
                      <div className="flex items-center gap-1 font-display text-2xl font-black text-[#FFC800]">
                        <Sparkles size={18} fill="#FFC800" /> +{rewardXp}
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#58CC02] p-[2px] rounded-2xl shadow-[0_4px_0_#46A302]">
                    <div className="bg-[#1B2B34] rounded-[14px] py-3.5 px-3 flex flex-col items-center">
                      <span className="text-[10px] font-extrabold uppercase text-[#58CC02] mb-1">
                        Energia Extra
                      </span>
                      <div className="flex items-center gap-1 font-display text-2xl font-black text-[#58CC02]">
                        <Leaf size={18} fill="#58CC02" /> {bonusLeaf ? '+1' : 'Cheia'}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Bottom CTA */}
          <div className="w-full max-w-[360px] z-10">
            {step < 2 ? (
              <Button variant="glass" size="lg" fullWidth onClick={handleTapScreen}>
                {step === 0 ? 'Tocar para Abrir (1/3)' : 'Abrir Agora (2/3)'}
              </Button>
            ) : (
              <Button variant="success" size="lg" fullWidth onClick={handleFinish}>
                Resgatar Recompensa
              </Button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function InteractiveChestIllustration({ stage }: { stage: 0 | 1 }) {
  const lidOffset = stage === 1 ? -10 : 0;
  return (
    <svg width="168" height="148" viewBox="0 0 140 124" fill="none">
      {/* Ground shadow */}
      <ellipse cx="70" cy="115" rx="52" ry="8" fill="#000000" opacity="0.4" />

      {/* Golden light ray crack on step 1 */}
      {stage === 1 && (
        <path d="M22 50 L118 50 L108 32 L32 32 Z" fill="#FFE066" opacity="0.85" />
      )}

      {/* Chest Base */}
      <rect x="16" y="48" width="108" height="60" rx="14" fill="#8D4E19" />
      <rect x="20" y="48" width="100" height="54" rx="12" fill="#A96022" />

      {/* Metal/Gold Vertical Bands on Base */}
      <rect x="30" y="48" width="14" height="58" rx="3" fill="#FFC800" />
      <rect x="96" y="48" width="14" height="58" rx="3" fill="#FFC800" />

      {/* Chest Lid */}
      <g transform={`translate(0, ${lidOffset})`}>
        <path
          d="M14 48 C14 22, 126 22, 126 48 L126 56 L14 56 Z"
          fill="#C2742B"
        />
        <path
          d="M20 44 C20 26, 120 26, 120 44"
          stroke="#DE8E42"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <rect x="30" y="29" width="14" height="27" rx="3" fill="#FFD54F" />
        <rect x="96" y="29" width="14" height="27" rx="3" fill="#FFD54F" />
        <rect x="14" y="48" width="112" height="8" rx="3" fill="#E5A400" />

        {/* Center Lock Plate */}
        <rect x="57" y="41" width="26" height="28" rx="6" fill="#FFD54F" stroke="#B27B00" strokeWidth="3" />
        <circle cx="70" cy="53" r="3.8" fill="#6E3B10" />
        <rect x="68" y="55" width="4" height="7" rx="2" fill="#6E3B10" />
      </g>
    </svg>
  );
}
