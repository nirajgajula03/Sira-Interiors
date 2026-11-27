import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onOpenConsultation: () => void;
}

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'AI Designer', to: '/ai-interior-designer' },
  { label: 'Contact Us', to: '/contact' },
];

export default function Navbar({ onOpenConsultation }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock background scrolling cleanly on both html and body while mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (targetPath: string) => {
    setMobileOpen(false);
    if (pathname === targetPath) {
      window.scrollTo(0, 0);
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#D8C8B5]/60 bg-[#F7F5F0]/95 py-3.5 text-[#222222] shadow-[0_6px_28px_rgba(34,34,34,0.06)] backdrop-blur-md'
            : 'bg-gradient-to-b from-[#222222]/75 via-[#222222]/35 to-transparent py-5 text-white'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-10">
          {/* Brand Logo */}
          <Link
            to="/"
            onClick={() => handleNavClick('/')}
            className="group flex shrink-0 flex-col leading-none focus:outline-none"
            aria-label="SIRA Interiors Home"
          >
            <span className="font-serif text-lg font-semibold tracking-[0.16em] sm:text-2xl sm:tracking-[0.18em]">
              SIRA{' '}
              <span
                className={`font-normal transition-colors ${
                  scrolled ? 'text-[#B69A70]' : 'text-[#D8C8B5]'
                }`}
              >
                INTERIORS
              </span>
            </span>
            <span
              className={`font-nav mt-1 text-[8px] font-medium uppercase tracking-[0.28em] transition-colors sm:text-[9px] sm:tracking-[0.34em] ${
                scrolled ? 'text-[#222222]/60' : 'text-white/75'
              }`}
            >
              Design &amp; Space Planning
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-5 xl:gap-7 lg:flex" aria-label="Primary Navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => handleNavClick(item.to)}
                className={({ isActive }) =>
                  `font-nav relative whitespace-nowrap py-1 text-[11px] font-medium uppercase tracking-[0.14em] xl:tracking-[0.16em] transition-colors duration-200 ${
                    isActive
                      ? scrolled
                        ? 'text-[#B69A70]'
                        : 'text-[#D8C8B5]'
                      : scrolled
                      ? 'text-[#222222]/85 hover:text-[#B69A70]'
                      : 'text-white/90 hover:text-[#D8C8B5]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    <span
                      className={`absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#B69A70] transition-transform duration-300 origin-left ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}

            <button
              type="button"
              onClick={onOpenConsultation}
              className={`font-nav ml-1 inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] xl:px-5 xl:tracking-[0.16em] transition-all duration-300 cursor-pointer ${
                scrolled
                  ? 'bg-[#222222] text-[#F7F5F0] hover:bg-[#B69A70] hover:text-white'
                  : 'border border-[#D8C8B5]/80 bg-[#B69A70] text-white hover:bg-white hover:text-[#222222]'
              }`}
            >
              <span>Get a Consultation</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex h-10 w-10 items-center justify-center transition-colors lg:hidden cursor-pointer ${
              scrolled ? 'text-[#222222]' : 'text-white'
            }`}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Full-Screen Overlay + Charcoal Navigation Drawer (outside <header> so backdrop-blur never traps fixed positioning) */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          data-testid="mobile-menu-backdrop"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-[80] flex flex-col justify-between bg-[#141414]/92 backdrop-blur-sm lg:hidden"
        >
          {/* Top Bar inside Overlay */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-between border-b border-white/10 bg-[#1B1B1B] px-6 py-5"
          >
            <Link
              to="/"
              onClick={() => handleNavClick('/')}
              className="font-serif text-xl tracking-[0.18em] text-[#F7F5F0]"
            >
              SIRA <span className="text-[#B69A70]">INTERIORS</span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center text-white/85 transition-colors hover:text-white cursor-pointer"
              aria-label="Close navigation menu"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Clickable Charcoal Navigation Panel (clicking outside nav links on the dark area closes menu) */}
          <div className="flex flex-1 flex-col justify-center overflow-y-auto px-6 py-8">
            <nav
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex w-full max-w-sm flex-col gap-2 border border-white/10 bg-[#222222] p-7 shadow-2xl"
              aria-label="Mobile Navigation Links"
            >
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => handleNavClick(item.to)}
                  className={({ isActive }) =>
                    `font-serif flex items-center justify-between border-b border-white/10 py-3 text-xl tracking-wide transition-colors ${
                      isActive
                        ? 'text-[#B69A70]'
                        : 'text-[#F7F5F0] hover:text-[#D8C8B5]'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-50" />
                </NavLink>
              ))}

              <div className="pt-5">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenConsultation();
                  }}
                  className="font-nav inline-flex w-full items-center justify-center gap-2 bg-[#B69A70] px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#D8C8B5] hover:text-[#222222] cursor-pointer"
                >
                  <span>Get a Consultation</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </nav>
          </div>

          {/* Bottom Dismiss Hint */}
          <div className="px-6 pb-6 text-center">
            <span className="font-nav text-[10px] uppercase tracking-[0.22em] text-white/45">
              Tap outside menu to close
            </span>
          </div>
        </div>
      )}
    </>
  );
}
