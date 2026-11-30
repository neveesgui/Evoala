import { Volume2, VolumeX } from 'lucide-react';
import { CoalaMascot } from '../CoalaMascot';
import { NavIllustratedIcon } from '../nav/NavIcons';
import { useBoundStore } from '../../stores/useBoundStore';
import { useSoundEffects } from '../../hooks/useSoundEffects';

export type MainRoute = 'learn' | 'leaderboard' | 'quests' | 'profile' | 'gatekeeper';

interface LeftSidebarProps {
  activeRoute: MainRoute;
  onNavigate: (route: MainRoute) => void;
}

const NAV_ITEMS: { id: MainRoute; label: string }[] = [
  { id: 'learn', label: 'Aprender' },
  { id: 'quests', label: 'Missões' },
  { id: 'leaderboard', label: 'Ligas / Elos' },
  { id: 'gatekeeper', label: 'Gatekeeper' },
  { id: 'profile', label: 'Perfil' },
];

export function LeftSidebar({ activeRoute, onNavigate }: LeftSidebarProps) {
  const soundEnabled = useBoundStore((s) => s.soundEnabled);
  const toggleSound = useBoundStore((s) => s.toggleSound);
  const { playClick } = useSoundEffects();

  return (
    <aside className="hidden lg:flex fixed left-0 top-0 h-full w-[256px] flex-col justify-between bg-[#131F24] border-r-2 border-[#23323A] px-4 py-6 z-30 select-none">
      <div>
        {/* Static Clean Brand Header */}
        <button
          type="button"
          onClick={() => {
            playClick();
            onNavigate('learn');
          }}
          className="flex items-center gap-3 px-2.5 pb-7 w-full text-left cursor-pointer focus:outline-none"
        >
          <CoalaMascot mood="idle" animated={false} size={46} />
          <span className="font-display text-2xl font-black tracking-tight text-white">
            EVO<span className="text-[#1CB0F6]">ALA</span>
          </span>
        </button>

        {/* Navigation Links with Colorful Illustrated Icons */}
        <nav className="flex flex-col gap-2" aria-label="Navegação principal">
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  playClick();
                  onNavigate(item.id);
                }}
                className={`flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl font-display text-sm font-extrabold uppercase tracking-wider transition-all cursor-pointer ${
                  isActive
                    ? 'bg-sky-500/15 border-2 border-sky-400 text-sky-400'
                    : 'border-2 border-transparent text-slate-300 hover:bg-white/6 hover:text-white'
                }`}
              >
                <NavIllustratedIcon id={item.id} size={28} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Discreet Sound Toggle Footer */}
      <div className="pt-4 border-t border-[#23323A]">
        <button
          type="button"
          onClick={() => {
            toggleSound();
          }}
          className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold text-slate-400 hover:text-white hover:bg-white/6 transition-colors cursor-pointer"
        >
          <span className="flex items-center gap-2.5">
            {soundEnabled ? (
              <Volume2 size={18} className="text-[#1CB0F6]" />
            ) : (
              <VolumeX size={18} className="text-slate-500" />
            )}
            <span>{soundEnabled ? 'Som ativado' : 'Som mutado'}</span>
          </span>
          <span
            className={`w-2 h-2 rounded-full ${
              soundEnabled ? 'bg-[#58CC02]' : 'bg-slate-600'
            }`}
          />
        </button>
      </div>
    </aside>
  );
}
