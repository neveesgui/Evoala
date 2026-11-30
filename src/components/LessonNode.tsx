import { Lock, Star, Dumbbell, BookOpen, Trophy } from 'lucide-react';
import { soundFX } from '../utils/soundEffects';

export type NodeVisualType = 'star' | 'book' | 'refresh' | 'trophy';

interface LessonNodeProps {
  lessonId: string;
  isCompleted: boolean;
  isCurrent: boolean;
  isLocked: boolean;
  isPreviewOpen: boolean;
  visualType?: NodeVisualType;
  accentColor?: string;
  shadowColor?: string;
  /** 0..1 progress value displayed on the concentric active oval ring */
  ringProgress?: number;
  onClick: () => void;
}

/**
 * Duolingo Flat-Cartoon Tactile Stepping Stone Node:
 * - Horizontal oval ellipse (76x64px, rounded-[50%]) with solid bottom ledge (`border-b-[7px]`)
 * - Click press animation (`active:border-b-0 active:translate-y-[7px]`)
 * - High-contrast white floating "COMEÇAR" bubble with downward pointer
 * - Thick solid cartoon icons (strokeWidth={3})
 */
export function LessonNode({
  isCompleted,
  isCurrent,
  isLocked,
  isPreviewOpen,
  visualType = 'star',
  accentColor = '#1CB0F6',
  shadowColor = '#1484B8',
  ringProgress = 0.38,
  onClick,
}: LessonNodeProps) {
  const clampedPct = Math.round(Math.max(22, Math.min(100, ringProgress * 100)));

  const handlePress = () => {
    if (isLocked) {
      soundFX.playWrong();
      return;
    }
    soundFX.playTap();
    onClick();
  };

  const renderInnerIcon = () => {
    if (isLocked) {
      return <Lock size={25} strokeWidth={3} className="text-[#52656D]" />;
    }

    const iconColor = isCompleted ? '#9E5E00' : '#FFFFFF';

    switch (visualType) {
      case 'book':
        return <BookOpen size={27} strokeWidth={3} style={{ color: iconColor }} />;
      case 'refresh':
        return <Dumbbell size={27} strokeWidth={3} style={{ color: iconColor }} />;
      case 'trophy':
        return (
          <Trophy
            size={28}
            strokeWidth={2.8}
            fill={iconColor}
            style={{ color: iconColor }}
          />
        );
      case 'star':
      default:
        return (
          <Star
            size={30}
            fill={iconColor}
            stroke={iconColor}
            strokeWidth={2.5}
          />
        );
    }
  };

  const buttonColors = isCompleted
    ? {
        backgroundColor: '#FFC800',
        borderColor: '#FFC800',
        borderBottomColor: '#CC9600',
      }
    : isCurrent
      ? {
          backgroundColor: accentColor,
          borderColor: accentColor,
          borderBottomColor: shadowColor,
        }
      : {
          backgroundColor: '#37464F',
          borderColor: '#37464F',
          borderBottomColor: '#243138',
        };

  return (
    <div className="relative w-[104px] h-[88px] flex items-center justify-center shrink-0">
      {/* High-Contrast Duolingo "COMEÇAR" Bubble */}
      {isCurrent && !isPreviewOpen && (
        <div className="absolute bottom-[calc(100%+4px)] left-1/2 -translate-x-1/2 z-30 pointer-events-none">
          <div className="relative bg-white text-sky-500 border-2 border-slate-200 font-black tracking-wider uppercase text-sm px-4 py-2 rounded-xl shadow-md animate-bounce whitespace-nowrap">
            <span style={{ color: accentColor }}>COMEÇAR</span>
            <div className="w-3 h-3 bg-white border-r-2 border-b-2 border-slate-200 rotate-45 absolute left-1/2 -translate-x-1/2 -bottom-[7px]" />
          </div>
        </div>
      )}

      {/* Concentric Elliptical SVG Progress Ring (Strictly Centered around 76x64 Oval) */}
      {isCurrent && (
        <svg
          viewBox="0 0 104 88"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          <path
            d="M 52 5 A 46 39 0 1 1 51.99 5"
            fill="none"
            stroke="#26363F"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M 52 5 A 46 39 0 1 1 51.99 5"
            fill="none"
            stroke={accentColor}
            strokeWidth="7"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray="100"
            strokeDashoffset={100 - clampedPct}
          />
        </svg>
      )}

      {/* Flat-Cartoon Horizontal Oval 3D Button (76x64px) */}
      <div className="relative z-10 h-[64px] flex items-center justify-center">
        <button
          type="button"
          onClick={handlePress}
          style={buttonColors}
          className={`relative w-[76px] h-[64px] rounded-[50%] border-2 border-b-[7px] transition-all flex items-center justify-center overflow-hidden outline-none select-none ${
            isLocked
              ? 'cursor-not-allowed'
              : 'active:border-b-0 active:translate-y-[7px] cursor-pointer'
          }`}
        >
          {/* Crisp Flat Cartoon Diagonal Shine Bands (No blurry gradients) */}
          {!isLocked && (
            <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[50%]">
              <div
                className="absolute -top-4 left-2 w-4 h-24 rotate-[35deg]"
                style={{
                  backgroundColor: isCompleted
                    ? 'rgba(255, 244, 163, 0.5)'
                    : 'rgba(255, 255, 255, 0.24)',
                }}
              />
              <div
                className="absolute -top-4 left-9 w-2 h-24 rotate-[35deg]"
                style={{
                  backgroundColor: isCompleted
                    ? 'rgba(255, 244, 163, 0.35)'
                    : 'rgba(255, 255, 255, 0.16)',
                }}
              />
            </div>
          )}

          <span className="relative z-10 flex items-center justify-center">
            {renderInnerIcon()}
          </span>
        </button>
      </div>
    </div>
  );
}
