import React, { useEffect, useRef } from 'react';
import { MATERIAL_STUDIES } from '../data/studioData';
import { gsap, prefersReducedMotion } from '../utils/animations';
import { MediaImage } from './MediaImage';

export const Materials: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, idx) => {
        if (!card) return;
        const img = card.querySelector('.material-parallax');
        gsap.fromTo(
          card,
          { y: 34, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            delay: idx * 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              once: true,
            },
          }
        );

        if (img) {
          gsap.to(img, {
            yPercent: idx % 2 === 0 ? -7 : 7,
            ease: 'none',
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="materials"
      ref={sectionRef}
      className="bg-[#E9E2D7] text-[#20201D] py-24 sm:py-32 lg:py-40"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-7">
            <span className="block text-xs tracking-[0.24em] uppercase text-[#8C7964] font-medium mb-4">
              Materials &amp; Craftsmanship
            </span>
            <h2 className="font-serif text-[clamp(2.4rem,4.8vw,4.5rem)] leading-[1.02] font-light tracking-[-0.02em]">
              Beauty Lives <span className="italic text-[#8C7964]">In the Details.</span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#20201D]/80 font-light leading-relaxed max-w-md lg:ml-auto">
              Natural marble, American walnut, tactile bouclé upholstery, fluted stone textures, architectural lighting, and muted brushed brass—composed for lasting sensory warmth.
            </p>
          </div>
        </div>

        {/* Asymmetric Editorial Material Collage */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start">
          {MATERIAL_STUDIES.map((item, idx) => (
            <article
              key={item.id}
              ref={(el) => { cardsRef.current[idx] = el; }}
              className={`group flex flex-col ${item.layoutClass}`}
            >
              <div className="relative w-full h-full overflow-hidden bg-[#171714]">
                <div className="material-parallax w-full h-[112%] -mt-[6%] will-change-transform">
                  <MediaImage
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="pt-4 flex flex-col gap-1">
                <h3 className="font-serif text-xl sm:text-2xl font-light text-[#20201D]">
                  {item.name}
                </h3>
                <p className="text-xs tracking-[0.12em] text-[#8C7964]">
                  {item.originNote}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
