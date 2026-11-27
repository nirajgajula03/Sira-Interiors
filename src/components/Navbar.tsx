import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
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

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#D8C8B5]/60 bg-[#F7F5F0]/95 py-3.5 text-[#222222] shadow-[0_6px_28px_rgba(34,34,34,0.06)] backdrop-blur-md'
          : 'bg-gradient-to-b from-[#222222]/65 to-transparent py-5 text-white'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Brand Logo */}
        <Link
          to="/"
          className="group flex flex-col leading-none focus:outline-none"
          aria-label="SIRA Interiors Home"
        >
          <span className="font-serif text-xl font-semibold tracking-[0.18em] sm:text-2xl">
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
            className={`font-nav mt-1 text-[9px] font-medium uppercase tracking-[0.34em] transition-colors ${
              scrolled ? 'text-[#222222]/60' : 'text-white/75'
            }`}
          >
            Design &amp; Space Planning
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `font-nav relative py-1 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors duration-200 ${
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
            className={`font-nav ml-2 inline-flex items-center gap-1.5 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] transition-all duration-300 cursor-pointer ${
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
          className={`inline-flex items-center justify-center p-2 transition-colors lg:hidden cursor-pointer ${
            scrolled ? 'text-[#222222]' : 'text-white'
          }`}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 top-0 z-40 flex flex-col bg-[#222222] text-[#F7F5F0] transition-all duration-300 lg:hidden ${
          mobileOpen
            ? 'pointer-events-auto opacity-100 translate-y-0'
            : 'pointer-events-none opacity-0 -translate-y-3'
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <Link to="/" onClick={() => setMobileOpen(false)} className="font-serif text-xl tracking-[0.18em]">
            SIRA <span className="text-[#B69A70]">INTERIORS</span>
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="p-2 text-white/80 hover:text-white cursor-pointer"
            aria-label="Close menu"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <nav className="flex flex-1 flex-col justify-center gap-5 px-8">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `font-serif text-2xl tracking-wide transition-colors ${
                  isActive ? 'text-[#B69A70]' : 'text-[#F7F5F0] hover:text-[#D8C8B5]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <div className="mt-6 border-t border-white/15 pt-6">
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
    </header>
  );
}
