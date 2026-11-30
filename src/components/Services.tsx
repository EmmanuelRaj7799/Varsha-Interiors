import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROPOSED_SERVICES } from '../data/studioData';
import { gsap, isFinePointer, prefersReducedMotion } from '../utils/animations';
import { MediaImage } from './MediaImage';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const canFloatPreview = useRef(false);

  useEffect(() => {
    if (!prefersReducedMotion()) {
      const ctx = gsap.context(() => {
        const rows = sectionRef.current?.querySelectorAll('.service-row-anim') ?? [];
        rows.forEach((row) => {
          const img = row.querySelector('.service-mobile-img');
          gsap.fromTo(
            row,
            { y: 26, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 86%',
                once: true,
              },
            }
          );

          if (img) {
            gsap.fromTo(
              img,
              { clipPath: 'inset(12% 0% 12% 0%)', scale: 1.06 },
              {
                clipPath: 'inset(0% 0% 0% 0%)',
                scale: 1,
                duration: 0.95,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: img,
                  start: 'top 88%',
                  once: true,
                },
              }
            );
          }
        });
      }, sectionRef);

      return () => ctx.revert();
    }
  }, []);

  useEffect(() => {
    canFloatPreview.current = isFinePointer() && !prefersReducedMotion();
    if (!canFloatPreview.current) return;

    let rafId = 0;
    const animate = () => {
      posRef.current.x += (posRef.current.targetX - posRef.current.x) * 0.14;
      posRef.current.y += (posRef.current.targetY - posRef.current.y) * 0.14;
      if (previewRef.current) {
        previewRef.current.style.transform = `translate3d(${posRef.current.x + 28}px, ${posRef.current.y - 120}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!canFloatPreview.current) return;
    posRef.current.targetX = e.clientX;
    posRef.current.targetY = e.clientY;
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative bg-[#F5F1E9] text-[#20201D] pt-32 sm:pt-36 lg:pt-40 pb-24 sm:pb-32 lg:pb-40"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#8C7964]/30">
          <div>
            <span className="block text-xs tracking-[0.24em] uppercase text-[#8C7964] font-medium mb-4 tabular-nums">
              02 · Our Expertise
            </span>
            <h2 className="font-serif text-[clamp(2.4rem,4.8vw,4.5rem)] leading-[1.02] font-light tracking-[-0.02em]">
              Considered Design.
              <br />
              <span className="italic text-[#8C7964]">Beautifully Executed.</span>
            </h2>
          </div>

          <p className="max-w-sm text-xs tracking-[0.14em] text-[#8C7964] leading-relaxed">
            Proposed studio service categories. Scope, execution timelines, and custom specifications are tailored during consultation.
          </p>
        </div>

        {/* Full-Width Editorial Service Rows */}
        <div className="divide-y divide-[#8C7964]/25">
          {PROPOSED_SERVICES.map((service, idx) => {
            const isActive = hoveredIdx === idx;
            return (
              <div
                key={service.number}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="service-row-anim group relative transition-colors duration-300 hover:bg-[#E9E2D7]/55"
              >
                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="w-full py-8 sm:py-10 px-2 sm:px-4 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center text-left cursor-pointer"
                >
                  <div className="lg:col-span-1 text-xs tracking-[0.22em] text-[#A78B67] font-medium tabular-nums">
                    {service.number}
                  </div>

                  <div className="lg:col-span-5">
                    <h3
                      className={`font-serif text-3xl sm:text-4xl font-light tracking-tight transition-transform duration-300 ${
                        isActive ? 'lg:translate-x-3 text-[#20201D]' : 'text-[#20201D]'
                      }`}
                    >
                      {service.title}
                    </h3>
                  </div>

                  <div className="lg:col-span-5 space-y-1.5">
                    <p className="text-sm sm:text-base text-[#20201D]/80 font-light">
                      {service.description}
                    </p>
                    <p className="text-xs tracking-[0.12em] text-[#8C7964]">
                      {service.scopeNote}
                    </p>
                  </div>

                  <div className="lg:col-span-1 flex lg:justify-end">
                    <span className="inline-flex items-center justify-center w-10 h-10 border border-[#8C7964]/35 text-[#20201D] group-hover:bg-[#171714] group-hover:text-[#F8F5EF] group-hover:border-[#171714] transition-colors duration-300">
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>

                  {/* Mobile Direct Preview Image */}
                  <div className="service-mobile-img lg:hidden col-span-1 aspect-[16/9] w-full overflow-hidden bg-[#E9E2D7] mt-2">
                    <MediaImage
                      src={service.image}
                      alt={service.alt}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Desktop Cursor-Following Preview */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className={`hidden lg:block pointer-events-none fixed top-0 left-0 z-40 w-[300px] aspect-[4/3] overflow-hidden shadow-2xl border border-[#A78B67]/30 bg-[#171714] transition-opacity duration-300 ${
          hoveredIdx !== null ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {hoveredIdx !== null && (
          <MediaImage
            src={PROPOSED_SERVICES[hoveredIdx].image}
            alt=""
            className="w-full h-full object-cover"
          />
        )}
      </div>
    </section>
  );
};
