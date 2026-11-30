import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2 } from 'lucide-react';
import {
  ArchiveCategory,
  DEMONSTRATION_PROJECTS,
  STUDIO_ARCHIVE_GALLERY,
} from '../data/studioData';
import { gsap, prefersReducedMotion } from '../utils/animations';
import { FullscreenGalleryModal, GallerySlide } from './FullscreenGalleryModal';
import { MediaImage } from './MediaImage';

const ARCHIVE_TABS: ArchiveCategory[] = [
  'All',
  'Residential Projects',
  'Commercial Projects',
  'Concept Sketches',
];

export const Projects: React.FC = () => {
  const horizontalWrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [activeCategory, setActiveCategory] = useState<ArchiveCategory>('All');
  const [featuredStageIdx, setFeaturedStageIdx] = useState(0);
  const [modalSlides, setModalSlides] = useState<GallerySlide[]>([]);
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  const filteredArchive = useMemo(() => {
    if (activeCategory === 'All') return STUDIO_ARCHIVE_GALLERY;
    return STUDIO_ARCHIVE_GALLERY.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  // Reset stage index when switching archive categories
  useEffect(() => {
    setFeaturedStageIdx(0);
  }, [activeCategory]);

  // Smooth auto-crossfade for the full-screen stage preview (respects reduced motion)
  useEffect(() => {
    if (prefersReducedMotion() || filteredArchive.length <= 1) return;
    const timer = window.setInterval(() => {
      setFeaturedStageIdx((prev) => (prev + 1) % filteredArchive.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [filteredArchive.length]);

  // Horizontal GSAP scroll for the 4 Editorial Concept Projects on desktop
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const ctx = gsap.context(() => {
        const track = trackRef.current;
        const wrapper = horizontalWrapperRef.current;
        if (!track || !wrapper) return;

        const getScrollDistance = () => track.scrollWidth - window.innerWidth + 96;

        gsap.to(track, {
          x: () => -Math.max(0, getScrollDistance()),
          ease: 'none',
          scrollTrigger: {
            trigger: wrapper,
            start: 'top top',
            end: () => `+=${Math.max(600, getScrollDistance())}`,
            pin: true,
            scrub: 0.75,
            invalidateOnRefresh: true,
          },
        });
      }, horizontalWrapperRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const openConceptsLightbox = (idx: number) => {
    const slides: GallerySlide[] = DEMONSTRATION_PROJECTS.map((p) => ({
      id: p.id,
      title: p.title,
      category: `${p.category} · ${p.statusLabel}`,
      caption: p.summary,
      image: p.image,
      alt: p.alt,
    }));
    setModalSlides(slides);
    setModalIndex(idx);
  };

  const openArchiveLightbox = (idx: number) => {
    const slides: GallerySlide[] = filteredArchive.map((item) => ({
      id: item.id,
      title: item.title,
      category: item.category,
      caption: item.caption,
      image: item.image,
      alt: item.alt,
    }));
    setModalSlides(slides);
    setModalIndex(idx);
  };

  const stageItem = filteredArchive[featuredStageIdx] || filteredArchive[0];

  return (
    <section id="projects" className="bg-[#E9E2D7] text-[#20201D]">
      {/* PART A: Horizontal Scroll Concept Showcase (Desktop Pinned) */}
      <div
        ref={horizontalWrapperRef}
        className="overflow-hidden lg:h-screen lg:flex lg:flex-col lg:justify-between"
      >
        <div className="max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12 pt-28 sm:pt-32 lg:pt-24 pb-6 lg:pb-4 shrink-0">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="block text-xs tracking-[0.24em] uppercase text-[#8C7964] font-medium mb-2 tabular-nums">
                03 · Selected Spaces
              </span>
              <h2 className="font-serif text-[clamp(2.1rem,3.8vw,3.6rem)] leading-[1.02] font-light tracking-[-0.02em]">
                Spaces Worth <span className="italic text-[#8C7964]">Experiencing.</span>
              </h2>
            </div>

            <p className="max-w-sm text-xs tracking-[0.12em] text-[#8C7964]">
              Visual demonstration concepts crafted to illustrate Varsha Interiors&apos; spatial aesthetic.
            </p>
          </div>
        </div>

        {/* Desktop Horizontal Track / Mobile Vertical Grid */}
        <div className="lg:flex-1 lg:min-h-0 lg:flex lg:items-center pb-16 lg:pb-8">
          <div
            ref={trackRef}
            data-cursor="drag"
            className="px-5 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-2 lg:flex lg:flex-row lg:w-max gap-8 lg:gap-10"
          >
            {DEMONSTRATION_PROJECTS.map((project, idx) => (
              <article
                key={project.id}
                data-cursor="view"
                className="group lg:w-[46vw] xl:w-[42vw] shrink-0 flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => openConceptsLightbox(idx)}
                  className="relative aspect-[16/10] lg:aspect-auto lg:h-[44vh] w-full overflow-hidden bg-[#171714] text-left cursor-pointer"
                  aria-label={`View ${project.title} full-screen concept`}
                >
                  <MediaImage
                    src={project.image}
                    alt={project.alt}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#171714]/65 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity"
                  />
                  <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 bg-[#F8F5EF]/95 text-[#171714] px-4 py-2 text-[11px] tracking-[0.18em] uppercase font-medium">
                    <span>View Concept</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </button>

                <div className="pt-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[#8C7964]/30 pb-3">
                  <div>
                    <div className="flex items-center gap-3 text-[11px] tracking-[0.2em] uppercase text-[#8C7964] tabular-nums">
                      <span>{project.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.statusLabel}</span>
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl font-light mt-1 tracking-wide">
                      {project.title}
                    </h3>
                  </div>
                  <span className="text-xs tracking-[0.14em] uppercase text-[#8C7964] shrink-0">
                    {project.category}
                  </span>
                </div>

                <p className="mt-2.5 text-xs sm:text-sm text-[#20201D]/75 font-light max-w-xl leading-relaxed line-clamp-2">
                  {project.summary}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* PART B: Studio Work Archive (Extracted from varshainteriors.weebly.com/our-work.html) */}
      <div id="our-work" className="bg-[#171714] text-[#F8F5EF] py-24 sm:py-32">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#F8F5EF]/15">
            <div>
              <span className="block text-xs tracking-[0.24em] uppercase text-[#A78B67] font-medium mb-3">
                Varsha Interiors · Portfolio Archive
              </span>
              <h3 className="font-serif text-[clamp(2.2rem,4.4vw,4rem)] leading-[1.04] font-light">
                Our Work <span className="italic text-[#E9E2D7]">In Focus.</span>
              </h3>
              <p className="mt-3 text-sm text-[#F8F5EF]/70 font-light max-w-xl">
                Curated residential interiors, bespoke commercial showrooms, and hand-drawn concept sketches from the Varsha Interiors studio archive. Click any frame for a full-screen gallery view.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter studio portfolio by category"
              className="flex flex-wrap items-center gap-2"
            >
              {ARCHIVE_TABS.map((tab) => {
                const isSelected = activeCategory === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(tab)}
                    className={`px-4 py-2 text-xs tracking-[0.14em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#A78B67] text-[#171714] font-medium'
                        : 'border border-[#F8F5EF]/20 text-[#F8F5EF]/75 hover:border-[#A78B67] hover:text-[#F8F5EF]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Full-Bleed High-Resolution Stage Viewer with Smooth Transitions */}
          {stageItem && (
            <div className="mt-10 relative">
              <div className="relative aspect-[16/9] max-h-[72vh] w-full overflow-hidden bg-[#20201D] border border-[#F8F5EF]/10">
                {filteredArchive.map((item, idx) => (
                  <div
                    key={item.id}
                    className={`absolute inset-0 transition-all duration-700 ease-out ${
                      idx === featuredStageIdx
                        ? 'opacity-100 scale-100 z-10'
                        : 'opacity-0 scale-[1.03] z-0 pointer-events-none'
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
                      className="absolute inset-0 bg-gradient-to-t from-[#171714]/85 via-[#171714]/15 to-transparent"
                    />
                  </div>
                ))}

                {/* Stage Controls & Metadata */}
                <div className="absolute inset-x-0 bottom-0 z-20 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <p className="text-xs tracking-[0.2em] uppercase text-[#A78B67] tabular-nums">
                      {stageItem.category} · {String(featuredStageIdx + 1).padStart(2, '0')} /{' '}
                      {String(filteredArchive.length).padStart(2, '0')}
                    </p>
                    <h4 className="font-serif text-2xl sm:text-4xl font-light text-[#F8F5EF] mt-1">
                      {stageItem.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#F8F5EF]/80 font-light mt-1 max-w-xl">
                      {stageItem.caption}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setFeaturedStageIdx(
                          (featuredStageIdx - 1 + filteredArchive.length) % filteredArchive.length
                        )
                      }
                      aria-label="Previous slide"
                      className="w-11 h-11 inline-flex items-center justify-center bg-[#171714]/75 border border-[#F8F5EF]/25 hover:border-[#A78B67] hover:text-[#A78B67] transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setFeaturedStageIdx((featuredStageIdx + 1) % filteredArchive.length)
                      }
                      aria-label="Next slide"
                      className="w-11 h-11 inline-flex items-center justify-center bg-[#171714]/75 border border-[#F8F5EF]/25 hover:border-[#A78B67] hover:text-[#A78B67] transition-colors cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => openArchiveLightbox(featuredStageIdx)}
                      className="inline-flex items-center gap-2 px-4 h-11 bg-[#F8F5EF] text-[#171714] text-xs tracking-[0.16em] uppercase font-medium hover:bg-[#A78B67] hover:text-[#F8F5EF] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Full Screen</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Editorial Archive Grid */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredArchive.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                data-cursor="view"
                onClick={() => openArchiveLightbox(idx)}
                className="group text-left bg-[#20201D] border border-[#F8F5EF]/10 hover:border-[#A78B67]/60 transition-colors overflow-hidden cursor-pointer flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#171714]">
                  <MediaImage
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                  <div>
                    <span className="text-[11px] tracking-[0.18em] uppercase text-[#A78B67]">
                      {item.category}
                    </span>
                    <h5 className="font-serif text-lg font-light text-[#F8F5EF] mt-1 group-hover:text-[#A78B67] transition-colors">
                      {item.title}
                    </h5>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Full-Screen Gallery Lightbox */}
      <FullscreenGalleryModal
        slides={modalSlides}
        activeIndex={modalIndex}
        onClose={() => setModalIndex(null)}
        onChangeIndex={setModalIndex}
      />
    </section>
  );
};
