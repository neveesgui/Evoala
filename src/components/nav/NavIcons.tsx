import type { MainRoute } from '../layout/LeftSidebar';

/**
 * Custom Illustrated Duolingo-Style Colorful Flat-Cartoon SVG Icons
 * with subtle dark cartoon outlines for crisp contrast on dark slate backgrounds.
 */
export function NavIllustratedIcon({
  id,
  size = 32,
  className = '',
}: {
  id: MainRoute;
  size?: number;
  className?: string;
}) {
  switch (id) {
    /* Aprender: Casinha amarela (#FFC800) com telhado coral (#FF4B4B) e contorno sutil */
    case 'learn':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 36 36"
          fill="none"
          className={`shrink-0 ${className}`}
        >
          <path
            d="M7.5 16.5 L18 8 L28.5 16.5 V28 C28.5 29.7 27.2 31 25.5 31 H10.5 C8.8 31 7.5 29.7 7.5 28 V16.5 Z"
            fill="#FFC800"
            stroke="#1B2B34"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M4.5 17.5 L18 6.5 L31.5 17.5"
            stroke="#1B2B34"
            strokeWidth="6.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4.5 17.5 L18 6.5 L31.5 17.5"
            stroke="#FF4B4B"
            strokeWidth="4.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="18" cy="20.5" r="3.9" fill="#9E561B" stroke="#6B380E" strokeWidth="1.2" />
          <rect x="14" y="26.4" width="8" height="2.4" rx="1.2" fill="#E09B00" />
        </svg>
      );

    /* Missões: Baú de tesouro dourado (#FFB800) e marrom (#A15C20) com fechadura brilhante */
    case 'quests':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 36 36"
          fill="none"
          className={`shrink-0 ${className}`}
        >
          <rect
            x="5"
            y="10"
            width="26"
            height="19.5"
            rx="4.5"
            fill="#A15C20"
            stroke="#1B2B34"
            strokeWidth="1.6"
          />
          <rect
            x="5"
            y="8"
            width="26"
            height="8.5"
            rx="3.5"
            fill="#C9782C"
            stroke="#1B2B34"
            strokeWidth="1.6"
          />
          <rect x="6" y="9" width="4.4" height="19.5" rx="1.4" fill="#FFC800" />
          <rect x="25.6" y="9" width="4.4" height="19.5" rx="1.4" fill="#FFC800" />
          <rect x="5.5" y="15.5" width="25" height="3.2" fill="#FFC800" />
          <rect
            x="14"
            y="13.2"
            width="8"
            height="8.6"
            rx="2.4"
            fill="#FFE066"
            stroke="#8A5200"
            strokeWidth="1.2"
          />
          <circle cx="18" cy="17" r="1.4" fill="#6E3B0F" />
          <rect x="17.2" y="17.6" width="1.6" height="2.6" rx="0.8" fill="#6E3B0F" />
        </svg>
      );

    /* Ligas / Elos: Troféu laranja/dourado vibrante (#FF9600 / #FFC800) */
    case 'leaderboard':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 36 36"
          fill="none"
          className={`shrink-0 ${className}`}
        >
          <path
            d="M10 11 H6.5 C6.5 16.2 8.5 19.2 12 19.2"
            stroke="#FF9600"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <path
            d="M26 11 H29.5 C29.5 16.2 27.5 19.2 24 19.2"
            stroke="#FF9600"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <path
            d="M10 7.5 H26 V16 C26 20.8 22.5 24.2 18 24.2 C13.5 24.2 10 20.8 10 16 V7.5 Z"
            fill="#FF9600"
            stroke="#1B2B34"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M12.8 10.5 H16 V17.5 C16 18.8 14.5 19.5 12.8 18.5 V10.5 Z"
            fill="#FFD43B"
          />
          <rect
            x="15.6"
            y="23.4"
            width="4.8"
            height="4.8"
            fill="#D97700"
            stroke="#1B2B34"
            strokeWidth="1.2"
          />
          <rect
            x="11"
            y="27.4"
            width="14"
            height="4"
            rx="2"
            fill="#FFC800"
            stroke="#1B2B34"
            strokeWidth="1.5"
          />
        </svg>
      );

    /* Gatekeeper / Prática: Balão rosa-chiclete (#FF66B2) com coração branco */
    case 'gatekeeper':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 36 36"
          fill="none"
          className={`shrink-0 ${className}`}
        >
          <path
            d="M11 7 H25 C28.3 7 31 9.7 31 13 V21 C31 24.3 28.3 27 25 27 H21.8 L18 32 L14.2 27 H11 C7.7 27 5 24.3 5 21 V13 C5 9.7 7.7 7 11 7 Z"
            fill="#FF66B2"
            stroke="#1B2B34"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M18 22.6 C18 22.6 11.8 18.4 11.8 14.4 C11.8 12.5 13.3 11.2 15.1 11.2 C16.3 11.2 17.4 11.9 18 13 C18.6 11.9 19.7 11.2 20.9 11.2 C22.7 11.2 24.2 12.5 24.2 14.4 C24.2 18.4 18 22.6 18 22.6 Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    /* Perfil: Círculo roxo vibrante (#CE82FF) com três pontos brancos (•••) */
    case 'profile':
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 36 36"
          fill="none"
          className={`shrink-0 ${className}`}
        >
          <circle
            cx="18"
            cy="18"
            r="12.5"
            fill="#CE82FF"
            stroke="#1B2B34"
            strokeWidth="1.6"
          />
          <circle cx="12.4" cy="18" r="2.2" fill="#FFFFFF" />
          <circle cx="18" cy="18" r="2.2" fill="#FFFFFF" />
          <circle cx="23.6" cy="18" r="2.2" fill="#FFFFFF" />
        </svg>
      );
  }
}
