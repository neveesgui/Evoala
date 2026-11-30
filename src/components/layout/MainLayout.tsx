import React from 'react';
import { LeftSidebar, type MainRoute } from './LeftSidebar';
import { RightSidebar } from './RightSidebar';
import { TopBar } from './TopBar';
import { BottomBar } from './BottomBar';

interface MainLayoutProps {
  activeRoute: MainRoute;
  onNavigate: (route: MainRoute) => void;
  children: React.ReactNode;
}

/**
 * Responsive 3-column desktop / mobile-first layout shell.
 * Keeps full-focus lesson routes outside this wrapper so lessons run distraction-free.
 */
export function MainLayout({ activeRoute, onNavigate, children }: MainLayoutProps) {
  return (
    <div className="min-h-[100dvh] w-full bg-[#131F24] text-[#F1F5F9] overflow-x-hidden">
      {/* Desktop Left Sidebar */}
      <LeftSidebar activeRoute={activeRoute} onNavigate={onNavigate} />

      {/* Mobile Sticky TopBar */}
      <TopBar />

      {/* Main Content Area offset by LeftSidebar on Desktop & BottomBar on Mobile */}
      <div className="lg:pl-[256px] pb-24 lg:pb-10 w-full">
        <div className="max-w-[1056px] mx-auto px-3 sm:px-6 pt-3 lg:pt-6 flex items-start justify-center gap-10">
          {/* Primary Feed Column */}
          <main className="flex-1 min-w-0 max-w-[600px] w-full">{children}</main>

          {/* Desktop Right Sidebar */}
          <RightSidebar onNavigate={onNavigate} />
        </div>
      </div>

      {/* Mobile Fixed BottomBar */}
      <BottomBar activeRoute={activeRoute} onNavigate={onNavigate} />
    </div>
  );
}
