import React, { useEffect, useRef } from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { buildWhatsappUrl, BUSINESS_INFO } from '../data/studioData';
import { gsap, prefersReducedMotion } from '../utils/animations';
import { PageId } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const footerRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        wordmarkRef.current,
        { yPercent: 24, opacity: 0.25 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      ref={footerRef}
      className="bg-[#171714] text-[#F8F5EF] pt-20 sm:pt-28 pb-10 border-t border-[#F8F5EF]/10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#F8F5EF]/15">
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 bg-[#F8F5EF] p-0.5 flex items-center justify-center">
                <img
                  src={BUSINESS_INFO.logoUrl}
                  alt="Varsha Interiors logo"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </span>
              <span className="text-xs tracking-[0.24em] uppercase text-[#A78B67]">
                {BUSINESS_INFO.category}
              </span>
            </div>

            <p className="font-serif text-3xl sm:text-4xl font-light leading-[1.12] text-[#F8F5EF]">
              Thoughtfully Designed.
              <br />
              <span className="italic text-[#E9E2D7]">Beautifully Lived.</span>
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <span className="block text-[11px] tracking-[0.22em] uppercase text-[#A78B67] mb-4">
              Pages
            </span>
            <ul className="space-y-2.5 text-sm text-[#F8F5EF]/80 font-light">
              {(
                [
                  { id: 'home', label: 'Home' },
                  { id: 'about', label: 'About' },
                  { id: 'expertise', label: 'Expertise' },
                  { id: 'projects', label: 'Projects & Archive' },
                  { id: 'process', label: 'Process' },
                  { id: 'contact', label: 'Contact' },
                  { id: 'privacy', label: 'Privacy Policy' },
                ] as { id: PageId; label: string }[]
              ).map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="hover:text-[#A78B67] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <span className="block text-[11px] tracking-[0.22em] uppercase text-[#A78B67] mb-4">
              Studio Contact
            </span>
            <p className="text-sm text-[#F8F5EF]/80 font-light leading-relaxed">
              {BUSINESS_INFO.location}
            </p>
            <p className="text-sm tabular-nums">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="text-[#F8F5EF] hover:text-[#A78B67] transition-colors"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-5 text-xs tracking-[0.18em] uppercase">
              <a
                href={buildWhatsappUrl(BUSINESS_INFO.defaultWhatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#A78B67] hover:text-[#F8F5EF] transition-colors"
              >
                <span>WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 text-[#F8F5EF]/75 hover:text-[#A78B67] transition-colors cursor-pointer"
              >
                <span>Back to Top</span>
                <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Oversized Wordmark Reveal */}
        <div className="py-12 sm:py-16 overflow-hidden">
          <div
            ref={wordmarkRef}
            className="font-serif text-[clamp(3rem,11vw,9.5rem)] leading-[0.88] tracking-[0.06em] uppercase font-light text-[#F8F5EF]/90 select-none"
          >
            VARSHA
            <br />
            <span className="text-[#A78B67]">INTERIORS</span>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 border-t border-[#F8F5EF]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#F8F5EF]/60">
          <p>&copy; {currentYear} Varsha Interiors. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="hover:text-[#A78B67] underline underline-offset-4 transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span>Himayatnagar, Hyderabad · {BUSINESS_INFO.hoursNote}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
