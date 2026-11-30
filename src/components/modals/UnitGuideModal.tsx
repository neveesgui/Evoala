import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, X, CheckCircle2, Sparkles } from 'lucide-react';
import type { CurriculumUnit } from '../../data/curriculum';
import { Button } from '../ui/Button';
import { useSoundEffects } from '../../hooks/useSoundEffects';

interface UnitGuideModalProps {
  unit: CurriculumUnit | null;
  onClose: () => void;
}

/**
 * Duolingo-style Unit Guidebook Modal opened by clicking the "GUIA" button on any Unit Banner.
 * Summarizes the unit's Soft Skills takeaways and golden phrases.
 */
export function UnitGuideModal({ unit, onClose }: UnitGuideModalProps) {
  const { playClick } = useSoundEffects();

  if (!unit) return null;

  const takeaways = unit.lessons.slice(0, 4).map((lesson) => {
    const firstExplanation =
      lesson.challenges.find((c) => c.explanation)?.explanation || lesson.subtitle;
    return {
      title: lesson.title,
      tip: firstExplanation,
    };
  });

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ scale: 0.94, opacity: 0, y: 16 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.94, opacity: 0, y: 16 }}
          transition={{ type: 'spring', stiffness: 360, damping: 26 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-[460px] max-h-[85dvh] flex flex-col tactile-card overflow-hidden"
        >
          {/* Colored Unit Header */}
          <div
            className="px-5 py-4 text-white flex items-start justify-between gap-3"
            style={{ backgroundColor: unit.accentColor }}
          >
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-white/90 mb-0.5">
                <BookOpen size={13} /> Guia da Unidade • {unit.sectionLabel}
              </span>
              <h2 className="font-display text-xl font-black leading-tight">{unit.title}</h2>
            </div>

            <button
              type="button"
              onClick={() => {
                playClick();
                onClose();
              }}
              aria-label="Fechar guia"
              className="w-8 h-8 rounded-xl bg-black/15 hover:bg-black/25 flex items-center justify-center cursor-pointer shrink-0"
            >
              <X size={18} strokeWidth={2.8} />
            </button>
          </div>

          {/* Guidebook Takeaways */}
          <div className="p-5 overflow-y-auto space-y-3.5">
            <p className="text-xs font-semibold text-slate-300 leading-relaxed">
              {unit.subtitle}
            </p>

            <div className="space-y-2.5">
              {takeaways.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#131F24] border border-[#263740] rounded-2xl p-3.5 flex items-start gap-3"
                >
                  <CheckCircle2
                    size={18}
                    className="text-[#58CC02] shrink-0 mt-0.5"
                    strokeWidth={2.5}
                  />
                  <div>
                    <h3 className="font-display text-sm font-extrabold text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs font-medium text-slate-300 mt-0.5 leading-relaxed">
                      {item.tip}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#FFC800]/10 border border-[#FFC800]/30 rounded-2xl p-3.5 flex items-center gap-2.5">
              <Sparkles size={18} className="text-[#FFC800] shrink-0" />
              <p className="text-xs font-bold text-[#FFE066]">
                Dica de ouro: complete as lições da unidade para destravar o Baú de +{unit.chestRewardXp} XP!
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-[#263740]">
            <Button
              variant="primary"
              size="md"
              fullWidth
              onClick={() => {
                playClick();
                onClose();
              }}
            >
              Entendi, vamos praticar!
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
