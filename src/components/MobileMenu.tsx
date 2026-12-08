import { useEffect } from 'react';
import { NAV_ITEMS, type NavItemId } from '../data/studioData';

interface MobileMenuProps {
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean) => void;
  onNavigate: (navId: NavItemId) => void;
  onOpenContact: () => void;
}

export function MobileMenu({
  mobileMenuOpen,
  setMobileMenuOpen,
  onNavigate,
  onOpenContact,
}: MobileMenuProps) {
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen, setMobileMenuOpen]);

  return (
    <div
      id="mobile-navigation-drawer"
      aria-hidden={!mobileMenuOpen}
      className={`absolute inset-x-0 top-0 z-20 overflow-hidden bg-black/98 backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
        mobileMenuOpen
          ? 'visible h-screen opacity-100'
          : 'invisible pointer-events-none h-0 opacity-0'
      }`}
    >
      <nav
        aria-label="Mobile navigation"
        className={`flex h-full flex-col justify-center gap-6 px-8 transition-all duration-500 delay-100 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          mobileMenuOpen
            ? 'translate-y-0 opacity-100'
            : 'translate-y-8 opacity-0'
        }`}
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={item.href}
            tabIndex={mobileMenuOpen ? 0 : -1}
            onClick={(event) => {
              event.preventDefault();
              setMobileMenuOpen(false);
              onNavigate(item.id);
            }}
            className="w-fit text-3xl font-medium text-white/90 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            {item.label}
          </a>
        ))}

        <button
          type="button"
          tabIndex={mobileMenuOpen ? 0 : -1}
          onClick={() => {
            setMobileMenuOpen(false);
            onOpenContact();
          }}
          className="mt-6 w-fit cursor-pointer rounded-full bg-white px-8 py-3.5 text-base font-medium text-black transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Let&apos;s Talk
        </button>
      </nav>
    </div>
  );
}
