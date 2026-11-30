import React, { useEffect, useRef, useState } from 'react';
import { PROCESS_STEPS } from '../data/studioData';
import { gsap, prefersReducedMotion } from '../utils/animations';

export const Process: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const mobileProgressRef = useRef<HTMLDivElement>(null);
  const mobileListRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 65%',
            end: 'bottom 70%',
            scrub: 0.4,
            onUpdate: (self) => {
              const idx = Math.min(
                PROCESS_STEPS.length - 1,
                Math.floor(self.progress * PROCESS_STEPS.length)
              );
              setActiveStep(idx);
            },
          },
        }
      );

      gsap.fromTo(
        mobileProgressRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: mobileListRef.current,
            start: 'top 75%',
            end: 'bottom 75%',
            scrub: 0.4,
            onUpdate: (self) => {
              const idx = Math.min(
                PROCESS_STEPS.length - 1,
                Math.floor(self.progress * PROCESS_STEPS.length)
              );
              setActiveStep(idx);
            },
          },
        }
      );

      gsap.fromTo(
        mobileListRef.current?.querySelectorAll('.process-mobile-step') ?? [],
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: mobileListRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="bg-[#F5F1E9] text-[#20201D] pt-32 sm:pt-36 lg:pt-40 pb-24 sm:pb-32 lg:pb-40"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-14 border-b border-[#8C7964]/25">
          <div>
            <span className="block text-xs tracking-[0.24em] uppercase text-[#8C7964] font-medium mb-4 tabular-nums">
              04 · The Process
            </span>
            <h2 className="font-serif text-[clamp(2.4rem,4.8vw,4.5rem)] leading-[1.02] font-light tracking-[-0.02em]">
              From Vision <span className="italic text-[#8C7964]">To Reality.</span>
            </h2>
          </div>

          <p className="max-w-sm text-xs tracking-[0.12em] text-[#8C7964] leading-relaxed">
            Proposed five-stage studio workflow. Specific deliverables and execution milestones are confirmed per project agreement.
          </p>
        </div>

        {/* Desktop Horizontal Editorial Timeline */}
        <div className="hidden lg:block pt-16">
          <div className="relative h-[1px] w-full bg-[#8C7964]/25 mb-12">
            <div
              ref={progressRef}
              className="absolute inset-0 bg-[#A78B67] origin-left"
            />
          </div>

          <div className="grid grid-cols-5 gap-8">
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = idx <= activeStep;
              return (
                <div
                  key={step.number}
                  onMouseEnter={() => setActiveStep(idx)}
                  className={`transition-opacity duration-500 ${
                    isActive ? 'opacity-100' : 'opacity-55 hover:opacity-90'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <span
                      className={`text-xs tracking-[0.22em] tabular-nums font-medium ${
                        idx === activeStep ? 'text-[#A78B67]' : 'text-[#8C7964]'
                      }`}
                    >
                      {step.number}
                    </span>
                    <span className="h-[1px] flex-1 bg-[#8C7964]/25" />
                  </div>

                  <h3 className="font-serif text-2xl xl:text-3xl font-light tracking-wide text-[#20201D] mb-3">
                    {step.phase}
                  </h3>

                  <p className="text-sm text-[#20201D]/75 font-light leading-relaxed">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile Vertical Animated Timeline */}
        <div ref={mobileListRef} className="lg:hidden relative pt-12 pl-7 space-y-8">
          <div className="absolute left-1.5 top-12 bottom-4 w-[1px] bg-[#8C7964]/25">
            <div
              ref={mobileProgressRef}
              className="w-full h-full bg-[#A78B67] origin-top"
            />
          </div>

          {PROCESS_STEPS.map((step, idx) => {
            const isActive = idx <= activeStep;
            return (
              <div
                key={step.number}
                onClick={() => setActiveStep(idx)}
                className={`process-mobile-step relative pb-8 border-b border-[#8C7964]/20 last:border-b-0 transition-opacity duration-500 ${
                  isActive ? 'opacity-100' : 'opacity-55'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[25px] top-1.5 w-2.5 h-2.5 rounded-full border transition-colors duration-300 ${
                    idx === activeStep
                      ? 'bg-[#A78B67] border-[#A78B67]'
                      : isActive
                      ? 'bg-[#8C7964] border-[#8C7964]'
                      : 'bg-[#F5F1E9] border-[#8C7964]/45'
                  }`}
                />

                <div className="space-y-2">
                  <span
                    className={`block text-xs tracking-[0.22em] font-medium tabular-nums ${
                      idx === activeStep ? 'text-[#A78B67]' : 'text-[#8C7964]'
                    }`}
                  >
                    {step.number}
                  </span>
                  <h3 className="font-serif text-2xl font-light tracking-wide text-[#20201D]">
                    {step.phase}
                  </h3>
                  <p className="text-sm text-[#20201D]/75 font-light leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
