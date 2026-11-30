import React, { useEffect, useRef, useState } from 'react';
import { DESIGN_PRINCIPLES } from '../data/studioData';
import { gsap, prefersReducedMotion } from '../utils/animations';
import { MediaImage } from './MediaImage';

export const ScrollStory: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const ctx = gsap.context(() => {
        const trigger = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: `+=${DESIGN_PRINCIPLES.length * 85}%`,
            pin: true,
            scrub: 0.5,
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
    });

    return () => mm.revert();
  }, []);

  const current = DESIGN_PRINCIPLES[activeIndex];

  return (
    <section
      id="story"
      ref={sectionRef}
      className="bg-[#171714] text-[#F8F5EF] relative overflow-hidden"
    >
      {/* Desktop Pinned Experience */}
      <div className="hidden lg:flex min-h-screen max-w-[1440px] mx-auto px-12 py-16 flex-col justify-between">
        <div className="flex items-end justify-between border-b border-[#F8F5EF]/15 pb-8">
          <div>
            <span className="block text-xs tracking-[0.24em] uppercase text-[#A78B67] mb-3">
              Design Philosophy In Motion
            </span>
            <h2 className="font-serif text-5xl xl:text-6xl font-light tracking-tight leading-[1.02]">
              Every Detail. <span className="italic text-[#E9E2D7]">A Design Decision.</span>
            </h2>
          </div>

          <div className="flex items-center gap-6">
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

        <div className="grid grid-cols-12 gap-12 items-center my-auto py-8">
          {/* Left Principles Index + Active Description */}
          <div className="col-span-5 flex flex-col justify-center">
            <div className="space-y-4 mb-10">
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

            <div className="min-h-[120px] transition-opacity duration-500">
              <p className="text-xs tracking-[0.2em] uppercase text-[#A78B67] mb-2">
                {current.subtitle}
              </p>
              <p className="text-base text-[#F8F5EF]/80 font-light leading-relaxed max-w-md">
                {current.description}
              </p>
            </div>
          </div>

          {/* Right Architectural Media Crossfade */}
          <div className="col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#20201D]">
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
        <div className="w-full h-[1px] bg-[#F8F5EF]/15 overflow-hidden">
          <div
            className="h-full bg-[#A78B67] transition-all duration-500 ease-out"
            style={{ width: `${((activeIndex + 1) / DESIGN_PRINCIPLES.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Mobile & Tablet Vertical Non-Pinned Experience */}
      <div className="lg:hidden px-5 sm:px-8 py-20 space-y-12">
        <div className="border-b border-[#F8F5EF]/15 pb-6">
          <span className="block text-xs tracking-[0.22em] uppercase text-[#A78B67] mb-3">
            Design Philosophy In Motion
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-light leading-[1.04]">
            Every Detail. <span className="italic text-[#E9E2D7]">A Design Decision.</span>
          </h2>
        </div>

        <div className="space-y-14">
          {DESIGN_PRINCIPLES.map((item) => (
            <article key={item.number} className="space-y-4">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#20201D]">
                <MediaImage
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="flex items-baseline gap-3 pt-1">
                <span className="text-xs tracking-[0.2em] text-[#A78B67] tabular-nums">
                  {item.number}
                </span>
                <h3 className="font-serif text-3xl font-light tracking-wide">{item.title}</h3>
              </div>
              <p className="text-xs tracking-[0.18em] uppercase text-[#8C7964]">
                {item.subtitle}
              </p>
              <p className="text-sm sm:text-base text-[#F8F5EF]/80 font-light leading-relaxed">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
