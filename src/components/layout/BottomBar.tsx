import { motion } from 'framer-motion';
import { BookOpen, Trophy, Target, User } from 'lucide-react';
import { useSoundEffects } from '../../hooks/useSoundEffects';
import type { MainRoute } from './LeftSidebar';

interface BottomBarProps {
  activeRoute: MainRoute;
  onNavigate: (route: MainRoute) => void;
}

const MOBILE_TABS: { id: MainRoute; label: string; icon: typeof BookOpen }[] = [
  { id: 'learn', label: 'Aprender', icon: BookOpen },
  { id: 'leaderboard', label: 'Ligas', icon: Trophy },
  { id: 'quests', label: 'Missões', icon: Target },
  { id: 'profile', label: 'Perfil', icon: User },
];

export function BottomBar({ activeRoute, onNavigate }: BottomBarProps) {
  const { playClick } = useSoundEffects();

  return (
    <nav
      aria-label="Navegação inferior"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#131F24]/92 border-t-2 border-[#23323A] backdrop-blur-md pb-safe"
    >
      <div className="h-[68px] flex items-center justify-around px-2">
        {MOBILE_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive =
            activeRoute === tab.id ||
            (tab.id === 'learn' && activeRoute === 'gatekeeper');

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                if (!isActive) playClick();
                onNavigate(tab.id);
              }}
              aria-label={tab.label}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer outline-none select-none"
            >
              <motion.div
                whileTap={{ scale: 0.88 }}
                className={`min-w-[48px] min-h-[44px] px-3 py-1.5 flex flex-col items-center justify-center gap-0.5 rounded-xl transition-all ${
                  isActive
                    ? 'bg-[#1CB0F6]/15 border-2 border-[#1CB0F6] text-[#38C6FF]'
                    : 'border-2 border-transparent text-slate-400 hover:text-white'
                }`}
              >
                <Icon size={21} strokeWidth={isActive ? 2.6 : 2.1} />
                <span className="text-[10px] font-extrabold leading-none">{tab.label}</span>
              </motion.div>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
