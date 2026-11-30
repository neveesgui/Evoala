import { AnimatePresence, motion } from 'framer-motion';
import { Leaf } from 'lucide-react';
import { useModalStore } from '../../stores/useModalStore';
import { useBoundStore } from '../../stores/useBoundStore';
import { CoalaMascot } from '../CoalaMascot';
import { Button } from '../ui/Button';
import { useSoundEffects } from '../../hooks/useSoundEffects';

interface LeavesModalProps {
  onPracticeRecover?: () => void;
  onExitToLearn?: () => void;
}

export function LeavesModal({ onPracticeRecover, onExitToLearn }: LeavesModalProps) {
  const isOpen = useModalStore((s) => s.isLeavesModalOpen);
  const closeLeavesModal = useModalStore((s) => s.closeLeavesModal);
  const refillLeaves = useBoundStore((s) => s.refillLeaves);
  const { playClick, playCorrect } = useSoundEffects();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 12 }}
            transition={{ type: 'spring', stiffness: 360, damping: 26 }}
            className="w-full max-w-[390px] tactile-card p-6 text-center"
          >
            <CoalaMascot mood="sad" size={118} className="mx-auto mb-3" />

            <div className="inline-flex items-center gap-1.5 bg-[#58CC02]/15 text-[#58CC02] px-3 py-1 rounded-full text-xs font-extrabold mb-2">
              <Leaf size={14} fill="#58CC02" /> Sem folhas disponíveis
            </div>

            <h2 className="font-display text-2xl font-black text-white mb-2">
              Suas folhas acabaram!
            </h2>
            <p className="text-sm font-medium text-slate-300 mb-6 leading-relaxed">
              Sem problemas! Você pode praticar uma revisão rápida gratuitamente para recuperar suas
              5 folhas agora mesmo.
            </p>

            <div className="flex flex-col gap-3">
              <Button
                variant="success"
                size="lg"
                fullWidth
                onClick={() => {
                  refillLeaves();
                  playCorrect();
                  closeLeavesModal();
                  onPracticeRecover?.();
                }}
              >
                <Leaf size={17} /> Recuperar Folhas Grátis
              </Button>

              <Button
                variant="ghost"
                size="md"
                fullWidth
                onClick={() => {
                  playClick();
                  closeLeavesModal();
                  onExitToLearn?.();
                }}
              >
                Voltar para Aprender
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
