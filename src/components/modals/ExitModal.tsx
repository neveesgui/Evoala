import { AnimatePresence, motion } from 'framer-motion';
import { useModalStore } from '../../stores/useModalStore';
import { CoalaMascot } from '../CoalaMascot';
import { Button } from '../ui/Button';
import { useSoundEffects } from '../../hooks/useSoundEffects';

interface ExitModalProps {
  onConfirmExit: () => void;
}

export function ExitModal({ onConfirmExit }: ExitModalProps) {
  const isOpen = useModalStore((s) => s.isExitModalOpen);
  const closeExitModal = useModalStore((s) => s.closeExitModal);
  const { playClick } = useSoundEffects();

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
            className="w-full max-w-[380px] tactile-card p-6 text-center"
          >
            <CoalaMascot mood="sad" size={118} className="mx-auto mb-3" />

            <h2 className="font-display text-2xl font-black text-white mb-2">
              Espera, não vá!
            </h2>
            <p className="text-sm font-medium text-slate-300 mb-6 leading-relaxed">
              Você vai perder o progresso deste cenário se sair agora.
            </p>

            <div className="flex flex-col gap-3">
              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={() => {
                  playClick();
                  closeExitModal();
                }}
              >
                Continuar Praticando
              </Button>

              <Button
                variant="ghost"
                size="md"
                fullWidth
                className="text-[#FF5E5E] hover:text-[#FF7A7A] hover:bg-[#FF4B4B]/10"
                onClick={() => {
                  playClick();
                  closeExitModal();
                  onConfirmExit();
                }}
              >
                Sair da Lição
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
