import { motion } from 'framer-motion';
import { NavIllustratedIcon } from '../nav/NavIcons';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import type { MainRoute } from './LeftSidebar';

interface BottomBarProps {
  activeRoute: MainRoute;
  onNavigate: (route: MainRoute) => void;
}

const MOBILE_TABS: { id: MainRoute; label: string }[] = [
  { id: 'learn', label: 'Aprender' },
  { id: 'quests', label: 'Missões' },
  { id: 'leaderboard', label: 'Ligas' },
  { id: 'gatekeeper', label: 'Gatekeeper' },
  { id: 'profile', label: 'Perfil' },
];

export function BottomBar({ activeRoute, onNavigate }: BottomBarProps) {
  const { playClick } = useSoundEffects();

  return (
    <nav
      aria-label="Navegação inferior"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#131F24] border-t-2 border-[#23323A] pb-safe"
    >
      <div className="h-[72px] flex items-center justify-around px-1.5">
        {MOBILE_TABS.map((tab) => {
          const isActive = activeRoute === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                if (!isActive) playClick();
                onNavigate(tab.id);
              }}
              aria-label={tab.label}
              title={tab.label}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer outline-none select-none"
            >
              <motion.div
                whileTap={{ scale: 0.9 }}
                className={`w-[54px] h-[48px] flex items-center justify-center rounded-2xl transition-all ${
                  isActive
                    ? 'bg-sky-500/20 border-2 border-sky-400'
                    : 'border-2 border-transparent hover:bg-white/5'
                }`}
              >
                <NavIllustratedIcon id={tab.id} size={32} className="w-8 h-8" />
              </motion.div>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
