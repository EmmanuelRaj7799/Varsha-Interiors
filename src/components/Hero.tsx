import React, { useEffect, useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { EDITORIAL_MEDIA } from '../data/studioData';
import { gsap, prefersReducedMotion } from '../utils/animations';
import { MediaImage } from './MediaImage';

interface HeroProps {
  ready: boolean;
  onExploreWork: () => void;
  onBookConsultation: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  ready,
  onExploreWork,
  onBookConsultation,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const linesRef = useRef<(HTMLSpanElement | null)[]>([]);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ready || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        bgRef.current,
        { scale: 1.12 },
        { scale: 1, duration: 1.6, ease: 'power2.out' },
        0
      )
        .fromTo(
          labelRef.current,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          0.15
        )
        .fromTo(
          linesRef.current.filter(Boolean),
          { yPercent: 105, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.9, stagger: 0.12 },
          0.25
        )
        .fromTo(
          subRef.current,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75 },
          0.55
        )
        .fromTo(
          ctaRef.current,
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75 },
          0.7
        );

      gsap.to(bgRef.current, {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#171714] text-[#F8F5EF] flex flex-col justify-end"
    >
      {/* Full-bleed Architectural Interior Background */}
      <div ref={bgRef} className="absolute inset-0 will-change-transform">
        <MediaImage
          src={EDITORIAL_MEDIA.heroLiving}
          alt="Sunlit luxury living room with travertine coffee table, bouclé sofa, and walnut paneling"
          className="w-full h-full object-cover object-center"
          loading="eager"
          fetchPriority="high"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#171714]/85 via-[#171714]/35 to-[#171714]/45"
        />
      </div>

      {/* Editorial Foreground */}
      <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-32 pb-10 sm:pb-14">
        <div className="max-w-4xl">
          <p
            ref={labelRef}
            className="text-xs tracking-[0.24em] uppercase text-[#A78B67] font-medium mb-6"
          >
            Hyderabad · Interior Design Studio
          </p>

          <h1 className="font-serif text-[clamp(2.85rem,6.6vw,6.2rem)] leading-[0.98] font-light tracking-[-0.02em] text-[#F8F5EF]">
            <span className="block overflow-hidden">
              <span ref={(el) => { linesRef.current[0] = el; }} className="block">
                Where Spaces
              </span>
            </span>
            <span className="block overflow-hidden">
              <span ref={(el) => { linesRef.current[1] = el; }} className="block italic font-light text-[#E9E2D7]">
                Become Stories.
              </span>
            </span>
          </h1>

          <p
            ref={subRef}
            className="mt-6 max-w-xl text-base sm:text-lg text-[#F8F5EF]/85 font-light leading-relaxed"
          >
            Thoughtfully designed interiors that bring elegance, comfort, and individuality into every space.
          </p>

          <div ref={ctaRef} className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreWork}
              className="inline-flex items-center gap-3 bg-[#F8F5EF] text-[#171714] px-7 py-3.5 text-xs tracking-[0.18em] uppercase font-medium hover:bg-[#A78B67] hover:text-[#F8F5EF] transition-colors duration-300 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Our Work</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onBookConsultation}
              className="inline-flex items-center gap-3 border border-[#F8F5EF]/45 bg-[#171714]/40 backdrop-blur-sm text-[#F8F5EF] px-7 py-3.5 text-xs tracking-[0.18em] uppercase font-medium hover:border-[#A78B67] hover:text-[#A78B67] transition-colors duration-300 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Book a Consultation</span>
            </button>
          </div>
        </div>

        {/* Bottom Architectural Metadata Strip */}
        <div className="mt-14 sm:mt-20 pt-6 border-t border-[#F8F5EF]/15 flex items-center justify-between text-[11px] tracking-[0.24em] uppercase text-[#F8F5EF]/70">
          <button
            type="button"
            onClick={() => {
              const nextEl = document.getElementById('story') || document.getElementById('about');
              if (nextEl) {
                nextEl.scrollIntoView({ behavior: 'smooth' });
              } else {
                window.scrollBy({ top: window.innerHeight * 0.9, behavior: 'smooth' });
              }
            }}
            className="inline-flex items-center gap-2.5 hover:text-[#A78B67] transition-colors cursor-pointer"
          >
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" aria-hidden="true" />
            <span>Scroll to Explore</span>
          </button>

          <span className="tabular-nums text-[#F8F5EF]/80">01 / 06</span>
        </div>
      </div>
    </section>
  );
};
