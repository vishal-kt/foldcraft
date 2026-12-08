import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_VIDEO_URL, type NavItemId, type PanelSection } from './data/studioData';
import { resolveNavigationPanel } from './utils/studioLogic';
import { Navbar } from './components/Navbar';
import { MobileMenu } from './components/MobileMenu';
import { StudioDrawer } from './components/StudioDrawer';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activePanel, setActivePanel] = useState<PanelSection>(null);

  const handleNavigate = (navId: NavItemId) => {
    setActivePanel(resolveNavigationPanel(navId));
  };

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black font-geist">
      <video
        src={HERO_VIDEO_URL}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-[70%_center]"
      />

      <Navbar
        activePanel={activePanel}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((open) => !open)}
        onNavigate={handleNavigate}
        onOpenContact={() => setActivePanel('contact')}
      />

      <MobileMenu
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        onNavigate={handleNavigate}
        onOpenContact={() => setActivePanel('contact')}
      />

      <main className="relative z-10 flex h-[calc(100vh-80px)] flex-col justify-between px-6 pb-10 pt-12 sm:pb-12 sm:pt-16 md:px-12 md:pb-16 md:pt-20 lg:px-16">
        <div className="max-w-3xl">
          <p className="mb-4 animate-[fadeSlideUp_0.8s_ease_0.2s_both] text-xs text-white/90 sm:mb-6 sm:text-sm">
            Brand &amp; Visual Storytelling
          </p>

          <h1 className="animate-[fadeSlideUp_0.8s_ease_0.4s_both] text-3xl font-medium leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
            Shaping visual
            <br />
            narratives,
            <br />
            one pixel at a time.
          </h1>
        </div>

        <div>
          <p className="mb-5 max-w-sm animate-[fadeSlideUp_0.8s_ease_0.7s_both] text-sm leading-relaxed text-white/60 sm:mb-6 sm:max-w-lg sm:text-base md:text-lg">
            Turning vision into reality through craft, motion, and an endless
            pursuit of beauty.
          </p>

          <button
            type="button"
            onClick={() => setActivePanel('projects')}
            className="inline-flex cursor-pointer animate-[fadeSlideUp_0.8s_ease_0.9s_both] items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-black transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:px-6 sm:py-3"
          >
            <span>Explore Work</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </main>

      <StudioDrawer
        activePanel={activePanel}
        onClose={() => setActivePanel(null)}
        onSwitchPanel={(panel) => setActivePanel(panel)}
      />
    </div>
  );
}
