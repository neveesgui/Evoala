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

const FILL_CLASSES: Record<ProgressBarVariant, string> = {
  blue: 'bg-sky-500',
  green: 'bg-[#58CC02]',
  gold: 'bg-[#FFC800]',
  purple: 'bg-[#9B51E0]',
};

const HEIGHT_CLASSES = {
  sm: 'h-3',
  md: 'h-4',
  lg: 'h-5',
};

/**
 * Flat-Cartoon Duolingo ProgressBar with Framer Motion spring physics
 * and crisp upper cartoon shine band inside the fill.
 */
export function ProgressBar({
  value,
  variant = 'blue',
  height = 'md',
  className = '',
  ariaLabel = 'Progresso',
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, value));
  const fillClass = FILL_CLASSES[variant];

  return (
    <div
      role="progressbar"
      aria-label={ariaLabel}
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
      className={`w-full ${HEIGHT_CLASSES[height]} rounded-full bg-[#37464F] overflow-hidden relative ${className}`}
    >
      <motion.div
        initial={false}
        animate={{ width: `${clamped}%` }}
        transition={{ type: 'spring', stiffness: 120, damping: 18 }}
        className={`h-full rounded-full relative overflow-hidden ${fillClass} after:content-[''] after:block after:h-1.5 after:mx-2 after:mt-1 after:rounded-full after:bg-white/30`}
      />
    </div>
  );
}
