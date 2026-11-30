import React, { useEffect, useRef, useState } from 'react';
import { DESIGN_PRINCIPLES } from '../data/studioData';
import { gsap, prefersReducedMotion } from '../utils/animations';
import { MediaImage } from './MediaImage';

export const ScrollStory: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const trigger = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: `+=${DESIGN_PRINCIPLES.length * 75}%`,
          pin: true,
          scrub: 0.5,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              DESIGN_PRINCIPLES.length - 1,
              Math.floor(self.progress * DESIGN_PRINCIPLES.length)
            );
            setActiveIndex(idx);
          },
        },
      });

      trigger.to({}, { duration: 1 });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const current = DESIGN_PRINCIPLES[activeIndex];

  return (
    <section
      id="story"
      ref={sectionRef}
      className="bg-[#171714] text-[#F8F5EF] relative overflow-hidden"
    >
      {/* Unified Pinned Scroll Presentation (Desktop, Tablet & Mobile) */}
      <div className="h-[100svh] max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-20 pb-6 sm:py-16 lg:py-16 flex flex-col justify-between">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#F8F5EF]/15 pb-4 sm:pb-8 shrink-0">
          <div>
            <span className="block text-[11px] sm:text-xs tracking-[0.24em] uppercase text-[#A78B67] mb-2 sm:mb-3">
              Design Philosophy In Motion
            </span>
            <h2 className="font-serif text-[clamp(1.9rem,4.4vw,3.75rem)] font-light tracking-tight leading-[1.04]">
              Every Detail. <span className="italic text-[#E9E2D7]">A Design Decision.</span>
            </h2>
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            {DESIGN_PRINCIPLES.map((item, idx) => (
              <button
                key={item.number}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`text-xs tracking-[0.2em] uppercase tabular-nums transition-colors duration-300 cursor-pointer ${
                  activeIndex === idx
                    ? 'text-[#A78B67] font-medium'
                    : 'text-[#F8F5EF]/40 hover:text-[#F8F5EF]/75'
                }`}
              >
                {item.number}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 items-center my-auto py-3 sm:py-6 min-h-0">
          {/* Principles Index + Active Description */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            {/* Desktop Full List */}
            <div className="hidden lg:block space-y-4 mb-10">
              {DESIGN_PRINCIPLES.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.number}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`w-full text-left flex items-baseline gap-5 py-2 border-b transition-all duration-500 cursor-pointer ${
                      isActive
                        ? 'border-[#A78B67] text-[#F8F5EF]'
                        : 'border-[#F8F5EF]/10 text-[#F8F5EF]/35 hover:text-[#F8F5EF]/65'
                    }`}
                  >
                    <span className="text-xs tracking-[0.22em] tabular-nums text-[#A78B67]">
                      {item.number}
                    </span>
                    <span className="font-serif text-3xl xl:text-4xl tracking-[0.04em] font-light">
                      {item.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Mobile/Tablet Active Principle Selector Strip */}
            <div className="lg:hidden grid grid-cols-4 gap-2 mb-4">
              {DESIGN_PRINCIPLES.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.number}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`text-left py-2 border-b transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'border-[#A78B67] text-[#F8F5EF]'
                        : 'border-[#F8F5EF]/15 text-[#F8F5EF]/40'
                    }`}
                  >
                    <span className="block text-[10px] tracking-[0.18em] tabular-nums text-[#A78B67]">
                      {item.number}
                    </span>
                    <span className="font-serif text-base sm:text-lg tracking-wide font-light">
                      {item.title}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="min-h-[84px] sm:min-h-[110px] transition-opacity duration-500">
              <p className="text-[11px] sm:text-xs tracking-[0.2em] uppercase text-[#A78B67] mb-1.5">
                {current.number} · {current.subtitle}
              </p>
              <p className="text-sm sm:text-base text-[#F8F5EF]/80 font-light leading-relaxed max-w-md">
                {current.description}
              </p>
            </div>
          </div>

          {/* Architectural Media Crossfade & Gentle Zoom */}
          <div className="lg:col-span-7">
            <div className="relative h-[34svh] sm:h-[42svh] lg:h-auto lg:aspect-[16/10] w-full overflow-hidden bg-[#20201D]">
              {DESIGN_PRINCIPLES.map((item, idx) => (
                <div
                  key={item.number}
                  className={`absolute inset-0 transition-all duration-700 ease-out ${
                    idx === activeIndex
                      ? 'opacity-100 scale-100 z-10'
                      : 'opacity-0 scale-105 z-0 pointer-events-none'
                  }`}
                >
                  <MediaImage
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#171714]/60 via-transparent to-transparent"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Thin Progress Line */}
        <div className="w-full h-[1px] bg-[#F8F5EF]/15 overflow-hidden shrink-0">
          <div
            className="h-full bg-[#A78B67] transition-all duration-500 ease-out"
            style={{ width: `${((activeIndex + 1) / DESIGN_PRINCIPLES.length) * 100}%` }}
          />
        </div>
      </div>
    </section>
  );
};
