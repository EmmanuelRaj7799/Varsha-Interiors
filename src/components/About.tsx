import React, { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { EDITORIAL_MEDIA } from '../data/studioData';
import { gsap, prefersReducedMotion } from '../utils/animations';
import { MediaImage } from './MediaImage';

interface AboutProps {
  onDiscoverApproach: () => void;
}

export const About: React.FC<AboutProps> = ({ onDiscoverApproach }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.05,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        imgWrapRef.current,
        { clipPath: 'inset(14% 0% 14% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: imgWrapRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );

      gsap.to(imgRef.current, {
        yPercent: -8,
        ease: 'none',
        scrollTrigger: {
          trigger: imgWrapRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.fromTo(
        textRef.current?.querySelectorAll('.reveal-item') ?? [],
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: textRef.current,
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
      id="about"
      ref={sectionRef}
      className="bg-[#F5F1E9] text-[#20201D] pt-32 sm:pt-36 lg:pt-40 pb-24 sm:pb-32 lg:pb-40"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between gap-4 mb-6">
          <span className="text-xs tracking-[0.24em] uppercase text-[#8C7964] font-medium tabular-nums">
            01 · Our Philosophy
          </span>
          <span className="text-xs tracking-[0.18em] uppercase text-[#8C7964]">
            Himayatnagar · Hyderabad
          </span>
        </div>

        <div
          ref={lineRef}
          className="h-[1px] w-full bg-[#8C7964]/30 origin-left mb-14 sm:mb-20"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Typography */}
          <div ref={textRef} className="lg:col-span-6 flex flex-col justify-between">
            <h2 className="reveal-item font-serif text-[clamp(2.5rem,5vw,4.75rem)] leading-[1.02] font-light tracking-[-0.02em] text-[#20201D]">
              Great Design
              <br />
              Is Felt,
              <br />
              <span className="italic text-[#8C7964]">Not Just Seen.</span>
            </h2>

            <div className="reveal-item mt-10 lg:mt-16 max-w-lg space-y-6">
              <p className="text-base sm:text-lg leading-relaxed text-[#20201D]/85 font-light">
                At Varsha Interiors, we believe every space deserves a thoughtful balance of beauty,
                comfort, and functionality. Our approach brings together refined aesthetics and
                personal expression to create interiors that feel uniquely yours.
              </p>

              <p className="text-xs tracking-[0.12em] text-[#8C7964]">
                Proposed studio philosophy statement · Editorial direction for Varsha Interiors
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={onDiscoverApproach}
                  className="group inline-flex items-center gap-3 text-xs tracking-[0.2em] uppercase font-medium text-[#20201D] border-b border-[#20201D]/30 pb-2 hover:border-[#A78B67] hover:text-[#A78B67] transition-colors duration-300 cursor-pointer"
                >
                  <span>Discover Our Approach</span>
                  <ArrowUpRight
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Right Architectural Interior Photograph */}
          <div className="lg:col-span-6">
            <div
              ref={imgWrapRef}
              className="relative aspect-[3/4] w-full overflow-hidden bg-[#E9E2D7]"
            >
              <div ref={imgRef} className="w-full h-[112%] -mt-[6%] will-change-transform">
                <MediaImage
                  src={EDITORIAL_MEDIA.aboutEditorial}
                  alt="Honed limestone dining room with bespoke walnut credenza and soft morning window shadows"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
            <p className="mt-4 text-xs tracking-[0.16em] uppercase text-[#8C7964]">
              Editorial Reference · Spatial Harmony &amp; Natural Light
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
