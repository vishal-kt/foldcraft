import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, type NavItemId, type PanelSection } from '../data/studioData';

interface NavbarProps {
  activePanel: PanelSection;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onNavigate: (navId: NavItemId) => void;
  onOpenContact: () => void;
}

export function Navbar({
  activePanel,
  mobileMenuOpen,
  onToggleMobileMenu,
  onNavigate,
  onOpenContact,
}: NavbarProps) {
  return (
    <header className="relative z-30 flex items-center justify-between px-6 py-5 md:px-12 lg:px-16">
      <div className="flex items-center gap-10 lg:gap-12">
        <a
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            onNavigate('home');
          }}
          className="shrink-0 whitespace-nowrap text-lg font-semibold tracking-tight text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:text-xl"
        >
          Foldcraft
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive =
              (item.id === 'home' && activePanel === null) ||
              activePanel === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  onNavigate(item.id);
                }}
                className={`shrink-0 whitespace-nowrap text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                  isActive ? 'text-white' : 'text-white/80 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>

      <button
        type="button"
        onClick={onOpenContact}
        className="hidden shrink-0 cursor-pointer whitespace-nowrap rounded-lg bg-white px-5 py-2 text-sm font-medium text-black transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:inline-flex md:items-center md:justify-center"
      >
        Let&apos;s Talk
      </button>

      <button
        type="button"
        onClick={onToggleMobileMenu}
        aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={mobileMenuOpen}
        aria-controls="mobile-navigation-drawer"
        className="relative z-50 flex h-10 w-10 cursor-pointer items-center justify-center text-white transition-transform active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:hidden"
      >
        <Menu
          size={24}
          aria-hidden="true"
          className={`absolute transition-all duration-300 ${
            mobileMenuOpen
              ? 'rotate-90 scale-0 opacity-0'
              : 'rotate-0 scale-100 opacity-100'
          }`}
        />
        <X
          size={24}
          aria-hidden="true"
          className={`absolute transition-all duration-300 ${
            mobileMenuOpen
              ? 'rotate-0 scale-100 opacity-100'
              : '-rotate-90 scale-0 opacity-0'
          }`}
        />
      </button>
    </header>
  );
}
