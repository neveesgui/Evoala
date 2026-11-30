import React from 'react';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'glass'
  | 'success'
  | 'danger'
  | 'locked'
  | 'ghost'
  | 'sidebar'
  | 'sidebarOutline';

export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon' | 'rounded';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-[#1CB0F6] text-[#07161F] border-2 border-[#38C6FF]/40 border-b-[#1484B8] hover:bg-[#31BCFF] shadow-[0_6px_18px_-4px_rgba(28,176,246,0.45)]',
  secondary:
    'bg-[#1B2B34] text-white border-2 border-[#2F424C] border-b-[#101A1F] hover:bg-[#223540]',
  glass:
    'backdrop-blur-md bg-white/15 text-white border border-white/25 border-b-white/30 hover:bg-white/20 shadow-[inset_0_1px_1px_rgba(255,255,255,0.35)]',
  success:
    'bg-[#58CC02] text-[#071908] border-2 border-[#76E022]/40 border-b-[#46A302] hover:bg-[#61DA06] shadow-[0_6px_18px_-4px_rgba(88,204,2,0.4)]',
  danger:
    'bg-[#FF4B4B] text-white border-2 border-[#FF7070]/40 border-b-[#CC2929] hover:bg-[#FF5F5F] shadow-[0_6px_18px_-4px_rgba(255,75,75,0.4)]',
  locked:
    'bg-[#37464F] text-[#6B7E88] border-2 border-[#435560] border-b-[#243138] cursor-not-allowed',
  ghost:
    'bg-transparent text-slate-300 border-0 border-b-0 hover:bg-white/8 hover:text-white active:translate-y-0',
  sidebar:
    'bg-transparent text-slate-300 border-2 border-transparent border-b-0 hover:bg-white/8 hover:text-white justify-start active:translate-y-0',
  sidebarOutline:
    'bg-[#1CB0F6]/15 text-[#38C6FF] border-2 border-[#1CB0F6] border-b-0 hover:bg-[#1CB0F6]/20 justify-start active:translate-y-0',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-xs rounded-xl',
  md: 'h-11 px-5 text-sm rounded-2xl',
  lg: 'h-13 px-6 text-[15px] rounded-2xl',
  icon: 'h-10 w-10 p-0 rounded-xl',
  rounded: 'h-[74px] w-[74px] p-0 rounded-full',
};

const TACTILE_3D_BASE =
  'border-b-4 active:border-b-0 active:translate-y-1';

const TACTILE_3D_ROUNDED =
  'border-b-8 active:border-b-0 active:translate-y-2';

const NO_3D_VARIANTS = new Set<ButtonVariant>(['ghost', 'sidebar', 'sidebarOutline']);

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      disabled,
      className = '',
      children,
      type = 'button',
      ...props
    },
    ref
  ) => {
    const effectiveVariant: ButtonVariant = disabled && variant !== 'ghost' ? 'locked' : variant;
    const isFlat = NO_3D_VARIANTS.has(effectiveVariant);
    const tactileDepthClass = isFlat
      ? ''
      : size === 'rounded'
        ? TACTILE_3D_ROUNDED
        : TACTILE_3D_BASE;

    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || effectiveVariant === 'locked'}
        className={[
          'inline-flex items-center justify-center gap-2 font-display font-black uppercase tracking-wide select-none transition-all cursor-pointer disabled:pointer-events-none',
          SIZE_CLASSES[size],
          tactileDepthClass,
          VARIANT_CLASSES[effectiveVariant],
          fullWidth ? 'w-full' : '',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
