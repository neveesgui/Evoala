import { useId } from 'react';
import { motion } from 'framer-motion';

export type KoalaMood = 'idle' | 'thinking' | 'happy' | 'sad';

/** Legacy pose names kept for seamless backwards compatibility across screens */
export type CoalaPose =
  | 'waving'
  | 'celebrating'
  | 'thinking'
  | 'sad'
  | 'encouraging'
  | 'confused'
  | 'listening'
  | 'idea'
  | 'thumbsUp';

export type CoalaLegacyMood = 'happy' | 'pointing' | 'stressed';

export interface CoalaMascotProps {
  mood?: KoalaMood | CoalaPose | CoalaLegacyMood;
  pose?: CoalaPose;
  size?: number;
  animated?: boolean;
  className?: string;
}

function normalizeMood(
  mood?: KoalaMood | CoalaPose | CoalaLegacyMood,
  pose?: CoalaPose
): KoalaMood {
  const raw = mood || pose || 'idle';
  switch (raw) {
    case 'happy':
    case 'celebrating':
    case 'thumbsUp':
    case 'pointing':
      return 'happy';
    case 'thinking':
    case 'confused':
    case 'idea':
      return 'thinking';
    case 'sad':
    case 'stressed':
      return 'sad';
    case 'idle':
    case 'waving':
    case 'listening':
    case 'encouraging':
    default:
      return 'idle';
  }
}

/**
 * Pure Vector Lineless Flat-Cartoon Evoala Koala Mascot:
 * - Zero thin black sticker outlines; separated via cool slate/white cel-shading (#F8FAFC, #E2E8F0, #CBD5E1, #94A3B8)
 * - Rounded pillow head, soft double-tone round ears, dark oval nose, eucalyptus leaf (#58CC02) & Evoala Blue (#1CB0F6) details
 * - Eyes locked strictly inside a unique per-instance <clipPath> matching the head contour
 * - 4 expressive mood states (idle, thinking, happy, sad) with optional static mode (`animated={false}`)
 */
export function CoalaMascot({
  mood,
  pose,
  size = 110,
  animated = true,
  className = '',
}: CoalaMascotProps) {
  const activeMood = normalizeMood(mood, pose);
  const uid = useId().replace(/:/g, '');
  const headClipId = `evoala-koala-head-${uid}`;
  const bodyClipId = `evoala-koala-body-${uid}`;

  const wrapperAnimate = !animated
    ? undefined
    : activeMood === 'happy'
      ? { y: [0, -7, 0], scale: [1, 1.03, 1] }
      : activeMood === 'sad'
        ? { y: [0, 2, 0] }
        : { y: [0, -3, 0] };

  const wrapperTransition = !animated
    ? undefined
    : activeMood === 'happy'
      ? { duration: 0.9, repeat: Infinity, ease: 'easeInOut' as const }
      : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' as const };

  return (
    <motion.div
      animate={wrapperAnimate}
      transition={wrapperTransition}
      style={{ width: size, height: size }}
      className={`relative inline-flex items-center justify-center select-none shrink-0 ${className}`}
      role="img"
      aria-label={`Mascote Coala Evoala (${activeMood})`}
    >
      <svg
        viewBox="0 0 200 200"
        fill="none"
        className="w-full h-full overflow-visible pointer-events-none select-none"
      >
        <defs>
          {/* Safety ClipPath strictly matching the inner head boundary so eyes/brows never overflow */}
          <clipPath id={headClipId}>
            <path d="M 48 92 C 48 61, 68 50, 100 50 C 132 50, 152 61, 152 92 C 152 120, 130 132, 100 132 C 70 132, 48 120, 48 92 Z" />
          </clipPath>

          {/* Torso ClipPath for crisp lineless cel-shading */}
          <clipPath id={bodyClipId}>
            <path d="M 66 130 C 62 152, 65 178, 100 178 C 135 178, 138 152, 134 130 Z" />
          </clipPath>
        </defs>

        {/* Ground Shadow Oval */}
        <ellipse cx="100" cy="182" rx="44" ry="8" fill="#0B1418" opacity="0.38" />

        {/* Happy Golden Vector Sparkles */}
        {activeMood === 'happy' && (
          <g>
            <motion.path
              d="M 28 46 L 31 54 L 39 57 L 31 60 L 28 68 L 25 60 L 17 57 L 25 54 Z"
              fill="#FFC800"
              animate={animated ? { scale: [0.85, 1.15, 0.85], opacity: [0.8, 1, 0.8] } : undefined}
              transition={{ duration: 1.2, repeat: Infinity }}
              style={{ transformOrigin: '28px 57px' }}
            />
            <motion.path
              d="M 170 40 L 173 48 L 181 51 L 173 54 L 170 62 L 167 54 L 159 51 L 167 48 Z"
              fill="#FFC800"
              animate={animated ? { scale: [1.1, 0.8, 1.1], opacity: [1, 0.75, 1] } : undefined}
              transition={{ duration: 1.3, repeat: Infinity }}
              style={{ transformOrigin: '170px 51px' }}
            />
            <circle cx="152" cy="28" r="4" fill="#1CB0F6" />
            <circle cx="44" cy="30" r="3.5" fill="#58CC02" />
          </g>
        )}

        {/* Thinking Idea Dots (Evoala Blue) */}
        {activeMood === 'thinking' && (
          <g>
            <motion.circle
              cx="162"
              cy="44"
              r="5"
              fill="#1CB0F6"
              animate={animated ? { y: [0, -3, 0], opacity: [0.7, 1, 0.7] } : undefined}
              transition={{ duration: 1.6, repeat: Infinity }}
            />
            <motion.circle
              cx="175"
              cy="30"
              r="7.5"
              fill="#38C6FF"
              animate={animated ? { y: [0, -4, 0], opacity: [0.8, 1, 0.8] } : undefined}
              transition={{ duration: 1.6, delay: 0.25, repeat: Infinity }}
            />
          </g>
        )}

        {/* =====================================================
            1. TORSO & LEGS (Lineless Solid Shapes + Cel-Shading)
           ===================================================== */}
        <g>
          {/* Left & Right Feet (Behind Lower Torso) */}
          <ellipse cx="78" cy="172" rx="15" ry="11" fill="#64748B" />
          <ellipse cx="78" cy="171" rx="11" ry="7.5" fill="#94A3B8" />
          <ellipse cx="122" cy="172" rx="15" ry="11" fill="#64748B" />
          <ellipse cx="122" cy="171" rx="11" ry="7.5" fill="#94A3B8" />

          {/* Main Torso */}
          <path
            d="M 66 126 C 60 154, 65 176, 100 176 C 135 176, 140 154, 134 126 Z"
            fill="#E2E8F0"
          />

          {/* Cel-Shaded Body Inner Belly & Lower Shadow */}
          <g clipPath={`url(#${bodyClipId})`}>
            <ellipse cx="100" cy="154" rx="22" ry="20" fill="#F8FAFC" />
            <path d="M 60 160 C 78 172, 122 172, 140 160 L 140 182 L 60 182 Z" fill="#CBD5E1" />
          </g>

          {/* Evoala Blue Collar / Scarf Detail (#1CB0F6 + #1484B8 cel-shade) */}
          <path
            d="M 69 128 C 82 140, 118 140, 131 128 L 128 140 C 115 149, 85 149, 72 140 Z"
            fill="#1CB0F6"
          />
          <path
            d="M 72 136 C 86 144, 114 144, 128 136 L 128 140 C 115 149, 85 149, 72 140 Z"
            fill="#1484B8"
          />
          {/* Small Evoala Scarf Knot / Badge */}
          <ellipse cx="100" cy="143" rx="7" ry="5" fill="#1CB0F6" />
          <ellipse cx="100" cy="144" rx="4" ry="2.5" fill="#38C6FF" />
        </g>

        {/* =====================================================
            2. EARS (Large Round Plush Ears with Soft Inner Fluff)
           ===================================================== */}
        {/* Left Ear */}
        <motion.g
          animate={
            animated && activeMood === 'sad'
              ? { rotate: -9 }
              : animated && activeMood === 'happy'
                ? { rotate: [-2, 3, -2] }
                : undefined
          }
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '60px 80px' }}
        >
          <circle cx="44" cy="70" r="29" fill="#CBD5E1" />
          <circle cx="45" cy="67" r="26" fill="#E2E8F0" />
          <circle cx="46" cy="70" r="16.5" fill="#94A3B8" />
          <circle cx="48" cy="69" r="14" fill="#CBD5E1" />
        </motion.g>

        {/* Right Ear */}
        <motion.g
          animate={
            animated && activeMood === 'sad'
              ? { rotate: 9 }
              : animated && activeMood === 'happy'
                ? { rotate: [2, -3, 2] }
                : undefined
          }
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '140px 80px' }}
        >
          <circle cx="156" cy="70" r="29" fill="#CBD5E1" />
          <circle cx="155" cy="67" r="26" fill="#E2E8F0" />
          <circle cx="154" cy="70" r="16.5" fill="#94A3B8" />
          <circle cx="152" cy="69" r="14" fill="#CBD5E1" />
        </motion.g>

        {/* =====================================================
            3. PILLOW HEAD + CEL SHADING
           ===================================================== */}
        <g>
          {/* Base Head Silhouette (Pillow Oval) */}
          <path
            d="M 45 92 C 45 58, 66 46, 100 46 C 134 46, 155 58, 155 92 C 155 123, 132 135, 100 135 C 68 135, 45 123, 45 92 Z"
            fill="#F8FAFC"
          />

          {/* Subtle Lower & Right Cel-Shading Crescent */}
          <path
            d="M 47 99 C 52 124, 74 135, 100 135 C 128 135, 150 123, 154 96 C 155 92, 155 88, 154 84 C 149 112, 128 124, 100 124 C 72 124, 52 114, 47 99 Z"
            fill="#E2E8F0"
          />

          {/* Forehead Soft Tuft */}
          <path
            d="M 92 48 C 96 41, 103 41, 105 47 C 109 42, 114 44, 111 50 Z"
            fill="#F8FAFC"
          />

          {/* Subtle Warm Cheek Highlights */}
          <ellipse
            cx="65"
            cy="104"
            rx="8.5"
            ry="5"
            fill={activeMood === 'happy' ? '#FDBA74' : '#CBD5E1'}
            opacity="0.55"
          />
          <ellipse
            cx="135"
            cy="104"
            rx="8.5"
            ry="5"
            fill={activeMood === 'happy' ? '#FDBA74' : '#CBD5E1'}
            opacity="0.55"
          />
        </g>

        {/* =====================================================
            4. EYES & EXPRESSIONS LOCKED INSIDE HEAD <clipPath>
           ===================================================== */}
        <g clipPath={`url(#${headClipId})`}>
          {activeMood === 'happy' && (
            <g>
              {/* Happy Crescent Eyes (^ ^) */}
              <path
                d="M 64 89 C 68 79, 80 79, 84 89"
                stroke="#0F172A"
                strokeWidth="5.2"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M 116 89 C 120 79, 132 79, 136 89"
                stroke="#0F172A"
                strokeWidth="5.2"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          )}

          {activeMood === 'idle' && (
            <motion.g
              animate={
                animated
                  ? { scaleY: [1, 1, 0.08, 1] }
                  : undefined
              }
              transition={{
                duration: 0.28,
                repeat: Infinity,
                repeatDelay: 3.4,
                ease: 'easeInOut',
              }}
              style={{ transformOrigin: '100px 87px' }}
            >
              {/* Left Eye */}
              <circle cx="74" cy="87" r="8.2" fill="#0F172A" />
              <circle cx="71.2" cy="84" r="3" fill="#FFFFFF" />
              <circle cx="76.5" cy="89.5" r="1.2" fill="#FFFFFF" opacity="0.7" />
              {/* Right Eye */}
              <circle cx="126" cy="87" r="8.2" fill="#0F172A" />
              <circle cx="123.2" cy="84" r="3" fill="#FFFFFF" />
              <circle cx="128.5" cy="89.5" r="1.2" fill="#FFFFFF" opacity="0.7" />
            </motion.g>
          )}

          {activeMood === 'thinking' && (
            <g>
              {/* Upward-Gazing Thinking Eyes inside ClipPath */}
              <circle cx="74" cy="86" r="8.2" fill="#0F172A" />
              <circle cx="76.2" cy="82.8" r="3" fill="#FFFFFF" />
              <circle cx="126" cy="86" r="8.2" fill="#0F172A" />
              <circle cx="128.2" cy="82.8" r="3" fill="#FFFFFF" />
              {/* Slightly Raised Thoughtful Brow */}
              <path
                d="M 65 73 Q 74 70 82 74"
                stroke="#64748B"
                strokeWidth="3.5"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M 118 71 Q 127 66 135 71"
                stroke="#64748B"
                strokeWidth="3.5"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          )}

          {activeMood === 'sad' && (
            <g>
              {/* Empathetic Soft Eyes */}
              <circle cx="74" cy="89" r="8" fill="#0F172A" />
              <circle cx="72" cy="86" r="2.8" fill="#FFFFFF" />
              <circle cx="126" cy="89" r="8" fill="#0F172A" />
              <circle cx="124" cy="86" r="2.8" fill="#FFFFFF" />
              {/* Warm Concerned Eyebrows */}
              <path
                d="M 64 78 Q 73 76 82 72"
                stroke="#64748B"
                strokeWidth="3.8"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M 136 78 Q 127 76 118 72"
                stroke="#64748B"
                strokeWidth="3.8"
                strokeLinecap="round"
                fill="none"
              />
            </g>
          )}

          {/* Soft Nose Shadow Pill */}
          <ellipse cx="100" cy="99" rx="12" ry="15" fill="#CBD5E1" opacity="0.55" />

          {/* Dark Oval Koala Nose with Crisp Specular Highlight */}
          <ellipse cx="100" cy="96" rx="11.5" ry="14.5" fill="#1E293B" />
          <ellipse
            cx="96"
            cy="90"
            rx="3.4"
            ry="5"
            transform="rotate(-18 96 90)"
            fill="#64748B"
            opacity="0.7"
          />

          {/* Mouth Expressions */}
          {activeMood === 'happy' && (
            <path
              d="M 88 113 Q 100 126 112 113 Z"
              fill="#FF4B4B"
              stroke="#1E293B"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          )}

          {activeMood === 'idle' && (
            <path
              d="M 90 115 Q 100 123 110 115"
              stroke="#1E293B"
              strokeWidth="3.6"
              strokeLinecap="round"
              fill="none"
            />
          )}

          {activeMood === 'thinking' && (
            <ellipse cx="103" cy="117" rx="4.2" ry="3.2" fill="#1E293B" />
          )}

          {activeMood === 'sad' && (
            <path
              d="M 91 120 Q 100 114 109 120"
              stroke="#1E293B"
              strokeWidth="3.4"
              strokeLinecap="round"
              fill="none"
            />
          )}
        </g>

        {/* =====================================================
            5. ARMS & GREEN EUCALYPTUS LEAF (#58CC02)
           ===================================================== */}
        {activeMood === 'idle' && (
          <g>
            {/* Left Resting Arm */}
            <path
              d="M 68 134 C 52 138, 48 154, 62 158 C 70 160, 74 150, 74 142 Z"
              fill="#CBD5E1"
            />
            <circle cx="58" cy="153" r="6" fill="#64748B" />

            {/* Right Arm Holding Eucalyptus Leaf */}
            <motion.g
              animate={animated ? { rotate: [0, 5, 0] } : undefined}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '130px 138px' }}
            >
              <path
                d="M 132 134 C 148 132, 155 120, 146 113 C 139 108, 130 118, 128 128 Z"
                fill="#E2E8F0"
              />
              <circle cx="146" cy="117" r="6.5" fill="#64748B" />

              {/* Crisp Green Eucalyptus Leaf */}
              <path
                d="M 145 113 C 150 96, 172 92, 174 107 C 176 120, 157 124, 145 113 Z"
                fill="#58CC02"
              />
              <path
                d="M 145 113 C 156 108, 166 105, 174 107 C 173 119, 156 123, 145 113 Z"
                fill="#46A302"
              />
              <path
                d="M 145 113 Q 158 107 167 104"
                stroke="#A8F56E"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </motion.g>
          </g>
        )}

        {activeMood === 'thinking' && (
          <g>
            {/* Left Arm Holding Eucalyptus Leaf Gently at Side */}
            <path
              d="M 68 134 C 50 138, 48 156, 63 158 C 71 159, 74 150, 74 142 Z"
              fill="#CBD5E1"
            />
            <circle cx="58" cy="153" r="6" fill="#64748B" />
            <path
              d="M 55 151 C 42 146, 36 158, 46 164 C 54 168, 60 159, 55 151 Z"
              fill="#58CC02"
            />

            {/* Right Hand Resting on Chin */}
            <path
              d="M 133 136 C 148 136, 142 122, 120 123 C 110 124, 111 134, 122 135 Z"
              fill="#E2E8F0"
            />
            <circle cx="114" cy="128" r="7" fill="#94A3B8" />
          </g>
        )}

        {activeMood === 'happy' && (
          <g>
            {/* Left Arm Raised Celebrating */}
            <motion.g
              animate={animated ? { rotate: [-6, 8, -6] } : undefined}
              transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '68px 134px' }}
            >
              <path
                d="M 68 134 C 46 124, 38 102, 50 96 C 60 92, 68 108, 72 124 Z"
                fill="#E2E8F0"
              />
              <circle cx="51" cy="99" r="7" fill="#64748B" />
            </motion.g>

            {/* Right Arm Raised Celebrating with Eucalyptus Leaf */}
            <motion.g
              animate={animated ? { rotate: [6, -8, 6] } : undefined}
              transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '132px 134px' }}
            >
              <path
                d="M 132 134 C 154 124, 162 102, 150 96 C 140 92, 132 108, 128 124 Z"
                fill="#E2E8F0"
              />
              <circle cx="149" cy="99" r="7" fill="#64748B" />
              <path
                d="M 150 94 C 157 78, 176 77, 176 91 C 176 103, 160 105, 150 94 Z"
                fill="#58CC02"
              />
              <path
                d="M 150 94 Q 162 88 170 86"
                stroke="#A8F56E"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </motion.g>
          </g>
        )}

        {activeMood === 'sad' && (
          <g>
            {/* Drooped Supportive Arms */}
            <path
              d="M 68 134 C 54 142, 54 162, 67 164 C 75 165, 76 152, 74 142 Z"
              fill="#CBD5E1"
            />
            <circle cx="64" cy="160" r="6" fill="#64748B" />

            <path
              d="M 132 134 C 146 142, 146 162, 133 164 C 125 165, 124 152, 126 142 Z"
              fill="#CBD5E1"
            />
            <circle cx="136" cy="160" r="6" fill="#64748B" />

            {/* Eucalyptus Leaf Held Low */}
            <path
              d="M 138 158 C 148 148, 165 152, 162 164 C 159 174, 143 170, 138 158 Z"
              fill="#58CC02"
            />
          </g>
        )}
      </svg>
    </motion.div>
  );
}

export { EvoalaLogo as CoalaFaceLogo } from './EvoalaLogo';
