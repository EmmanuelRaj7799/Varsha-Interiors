import React, { useEffect, useRef } from 'react';
import { EDITORIAL_MEDIA } from '../data/studioData';
import { gsap, prefersReducedMotion } from '../utils/animations';
import { MediaImage } from './MediaImage';

const STATEMENT_WORDS = [
  'Luxury',
  'Is',
  'Not',
  'About',
  'More.',
  "It's",
  'About',
  'Meaning.',
];

export const DesignStatement: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const wordsRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.to(bgRef.current, {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.fromTo(
        wordsRef.current.filter(Boolean),
        { y: 26, opacity: 0.15 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[75vh] sm:min-h-[85vh] w-full overflow-hidden bg-[#171714] text-[#F8F5EF] flex items-center justify-center px-5 sm:px-8 lg:px-12 py-28"
    >
      <div
        ref={bgRef}
        className="absolute inset-x-0 -top-[12%] h-[124%] will-change-transform"
      >
        <MediaImage
          src={EDITORIAL_MEDIA.statementSanctuary}
          alt="Serene architectural interior lounge at twilight with warm linear lighting"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#171714]/65"
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <p className="text-xs tracking-[0.26em] uppercase text-[#A78B67] mb-8">
          Studio Manifesto
        </p>

        <h2 className="font-serif text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.06] font-light tracking-[-0.02em]">
          {STATEMENT_WORDS.map((word, idx) => (
            <span
              key={`${word}-${idx}`}
              ref={(el) => { wordsRef.current[idx] = el; }}
              className={`inline-block mr-[0.28em] ${
                idx >= 5 ? 'italic text-[#E9E2D7]' : ''
              }`}
            >
              {word}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
};
