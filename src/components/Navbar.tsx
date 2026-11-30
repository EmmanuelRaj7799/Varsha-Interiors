import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/studioData';

export type PageId = 'home' | 'about' | 'expertise' | 'projects' | 'process' | 'contact' | 'privacy';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'projects', label: 'Projects' },
  { id: 'process', label: 'Process' },
  { id: 'contact', label: 'Contact' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollY = useRef(0);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const hasDarkHero = currentPage === 'home';

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
      setScrolled(y > 48);

      if (y > 140 && y > lastScrollY.current + 6 && !mobileOpen) {
        setHidden(true);
      } else if (y < lastScrollY.current - 6 || y <= 80) {
        setHidden(false);
      }
      lastScrollY.current = y;
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mobileOpen, currentPage]);

  useEffect(() => {
    if (!mobileOpen) return;

    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
      if (e.key === 'Tab' && mobileMenuRef.current) {
        const focusables = mobileMenuRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (page: PageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  const useLightNavbarSurface = scrolled || !hasDarkHero;

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[60] h-[2px] pointer-events-none"
      >
        <div
          className="h-full bg-[#A78B67] origin-left will-change-transform"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
          hidden ? '-translate-y-full' : 'translate-y-0'
        } ${
          useLightNavbarSurface
            ? 'bg-[#F5F1E9]/94 backdrop-blur-md text-[#20201D] border-b border-[#8C7964]/20 py-3.5'
            : 'bg-transparent text-[#F8F5EF] py-5'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark + Extracted Studio Logo */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-left whitespace-nowrap shrink-0 group cursor-pointer"
            aria-label="Varsha Interiors Home"
          >
            <span
              className={`w-7 h-7 flex items-center justify-center p-0.5 transition-colors duration-300 ${
                useLightNavbarSurface
                  ? 'bg-[#171714]/5 border border-[#8C7964]/30'
                  : 'bg-[#F8F5EF]/95'
              }`}
            >
              <img
                src={BUSINESS_INFO.logoUrl}
                alt="Varsha Interiors logo"
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </span>
            <span className="font-serif text-lg sm:text-xl tracking-[0.2em] uppercase font-medium">
              Varsha Interiors
            </span>
          </button>

          {/* Zone 2: Clean Single-Line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8 text-xs tracking-[0.18em] uppercase font-medium"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                data-active={currentPage === item.id}
                aria-current={currentPage === item.id ? 'page' : undefined}
                className="nav-link-underline py-1 whitespace-nowrap shrink-0 cursor-pointer transition-opacity hover:opacity-80"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Trigger */}
          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => handleNavClick('contact')}
              className={`hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-xs tracking-[0.16em] uppercase font-medium whitespace-nowrap shrink-0 transition-all duration-300 cursor-pointer ${
                useLightNavbarSurface
                  ? 'bg-[#171714] text-[#F8F5EF] hover:bg-[#A78B67]'
                  : 'bg-[#F8F5EF]/15 backdrop-blur-sm text-[#F8F5EF] border border-[#F8F5EF]/35 hover:bg-[#F8F5EF] hover:text-[#171714]'
              }`}
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 transition-opacity hover:opacity-75 cursor-pointer"
            >
              <Menu className="w-6 h-6" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Accessible Mobile Overlay */}
      {mobileOpen && (
        <div
          ref={mobileMenuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-[80] bg-[#171714] text-[#F8F5EF] flex flex-col justify-between px-6 py-8 sm:px-10"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 bg-[#F8F5EF] p-0.5 flex items-center justify-center">
                <img
                  src={BUSINESS_INFO.logoUrl}
                  alt="Varsha Interiors logo"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </span>
              <span className="font-serif text-lg tracking-[0.2em] uppercase">
                Varsha Interiors
              </span>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="w-11 h-11 inline-flex items-center justify-center text-[#F8F5EF] hover:text-[#A78B67] transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile Menu Links" className="flex flex-col gap-5 my-auto">
            {[{ id: 'home' as PageId, label: 'Home' }, ...NAV_ITEMS].map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="group flex items-baseline gap-4 text-left py-1 cursor-pointer"
              >
                <span className="text-xs tracking-[0.2em] text-[#A78B67] tabular-nums">
                  0{idx + 1}
                </span>
                <span
                  className={`font-serif text-4xl sm:text-5xl font-light tracking-tight transition-all duration-300 ${
                    currentPage === item.id
                      ? 'text-[#A78B67] translate-x-2'
                      : 'text-[#F8F5EF] group-hover:text-[#A78B67] group-hover:translate-x-2'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            ))}
          </nav>

          <div className="pt-6 border-t border-[#F8F5EF]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#F8F5EF]/70">
            <span>{BUSINESS_INFO.location}</span>
            <a
              href={BUSINESS_INFO.phoneHref}
              className="text-[#A78B67] tracking-[0.14em] uppercase font-medium"
            >
              {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </>
  );
};
