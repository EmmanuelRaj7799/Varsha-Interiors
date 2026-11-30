import React, { useEffect, useRef, useState } from 'react';
import { BUSINESS_INFO, EDITORIAL_MEDIA } from '../data/studioData';
import { gsap, prefersReducedMotion } from '../utils/animations';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = prefersReducedMotion();

    // Preload critical hero image silently
    const heroImg = new Image();
    heroImg.src = EDITORIAL_MEDIA.heroLiving;

    if (reduced) {
      setProgress(100);
      setDone(true);
      onComplete();
      return;
    }

    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        setDone(true);
        onComplete();
      },
    });

    tl.fromTo(
      brandRef.current,
      { yPercent: 40, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.55, ease: 'power3.out' }
    )
      .to(
        counter,
        {
          val: 100,
          duration: 0.95,
          ease: 'power2.inOut',
          onUpdate: () => setProgress(Math.round(counter.val)),
        },
        0.05
      )
      .fromTo(
        lineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.95, ease: 'power2.inOut' },
        0.05
      )
      .to(overlayRef.current, {
        yPercent: -100,
        duration: 0.75,
        ease: 'power4.inOut',
        delay: 0.1,
      });

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-between bg-[#171714] text-[#F8F5EF] px-6 py-10 md:px-12 md:py-12"
      aria-live="polite"
      aria-label="Loading Varsha Interiors"
    >
      <div className="w-full flex items-center justify-between text-xs tracking-[0.22em] uppercase text-[#8C7964]">
        <span>Hyderabad</span>
        <span className="tabular-nums">{String(progress).padStart(3, '0')}%</span>
      </div>

      <div className="flex flex-col items-center text-center overflow-hidden">
        <div ref={brandRef} className="flex flex-col items-center">
          <div className="w-12 h-12 mb-6 flex items-center justify-center bg-[#F8F5EF]/95 p-1.5 border border-[#A78B67]/40">
            <img
              src={BUSINESS_INFO.logoUrl}
              alt="Varsha Interiors emblem"
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <p className="font-serif text-4xl sm:text-5xl md:text-6xl tracking-[0.18em] font-light uppercase text-[#F8F5EF]">
            Varsha
          </p>
          <p className="font-serif text-2xl sm:text-3xl md:text-4xl tracking-[0.34em] font-light uppercase text-[#A78B67] mt-1">
            Interiors
          </p>
          <p className="mt-6 text-xs sm:text-sm tracking-[0.2em] uppercase text-[#F8F5EF]/70 font-light">
            {BUSINESS_INFO.tagline}
          </p>
        </div>
      </div>

      <div className="w-full max-w-md">
        <div className="h-[1px] w-full bg-[#F8F5EF]/15 overflow-hidden">
          <div
            ref={lineRef}
            className="h-full w-full bg-[#A78B67] origin-left"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>
      </div>
    </div>
  );
};
