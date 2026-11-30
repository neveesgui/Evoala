import { motion } from 'framer-motion';

export type ProgressBarVariant = 'blue' | 'green' | 'gold' | 'purple';

export interface ProgressBarProps {
  /** Progress percentage from 0 to 100 */
  value: number;
  variant?: ProgressBarVariant;
  height?: 'sm' | 'md' | 'lg';
  className?: string;
  ariaLabel?: string;
}

const FILL_CLASSES: Record<ProgressBarVariant, { bar: string; glow: string }> = {
  blue: {
    bar: 'bg-[#1CB0F6]',
    glow: 'bg-[#9BE2FF] shadow-[0_0_12px_3px_rgba(41,182,246,0.9)]',
  },
  green: {
    bar: 'bg-[#58CC02]',
    glow: 'bg-[#B8FF7A] shadow-[0_0_12px_3px_rgba(88,204,2,0.9)]',
  },
  gold: {
    bar: 'bg-[#FFC800]',
    glow: 'bg-[#FFF099] shadow-[0_0_12px_3px_rgba(255,200,0,0.9)]',
  },
  purple: {
    bar: 'bg-[#CE82FF]',
    glow: 'bg-[#F0D4FF] shadow-[0_0_12px_3px_rgba(206,130,255,0.9)]',
  },
};

const HEIGHT_CLASSES = {
  sm: 'h-2.5',
  md: 'h-4',
  lg: 'h-5',
};

/**
 * Elastic Duolingo-inspired ProgressBar with Framer Motion spring physics
 * and a luminous leading-edge tip highlight.
 */
export function ProgressBar({
  value,
  variant = 'blue',
  height = 'md',
  className = '',
  ariaLabel = 'Progresso',
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, value));
  const styles = FILL_CLASSES[variant];

  return (
    <div
      role="progressbar"
      aria-label={ariaLabel}
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`w-full ${HEIGHT_CLASSES[height]} rounded-full bg-[#24353E] overflow-hidden relative ${className}`}
    >
      <motion.div
        initial={false}
        animate={{ width: `${clamped}%` }}
        transition={{ type: 'spring', stiffness: 120, damping: 18 }}
        className={`h-full rounded-full relative ${styles.bar}`}
      >
        {/* Top subtle gloss band */}
        <div className="absolute top-[2px] left-2 right-2 h-[30%] rounded-full bg-white/30 pointer-events-none" />

        {/* Subtle glowing tip when advancing */}
        {clamped > 4 && (
          <span
            className={`absolute right-0.5 top-1/2 -translate-y-1/2 w-2.5 h-[70%] rounded-full pointer-events-none ${styles.glow}`}
          />
        )}
      </motion.div>
    </div>
  );
}
