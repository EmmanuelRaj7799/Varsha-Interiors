import React, { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, MessageCircle, X } from 'lucide-react';
import { buildWhatsappUrl } from '../data/studioData';
import { MediaImage } from './MediaImage';

export interface GallerySlide {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  alt: string;
}

interface FullscreenGalleryModalProps {
  slides: GallerySlide[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export const FullscreenGalleryModal: React.FC<FullscreenGalleryModalProps> = ({
  slides,
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % slides.length);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, slides.length, onClose, onChangeIndex]);

  if (activeIndex === null || !slides[activeIndex]) return null;

  const current = slides[activeIndex];
  const whatsappEnquiry = buildWhatsappUrl(
    `Hello Varsha Interiors, I am interested in a similar design to "${current.title}" (${current.category}) from your gallery. I would like to schedule a consultation.`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Full-screen gallery: ${current.title}`}
      className="fixed inset-0 z-[95] bg-[#171714]/97 backdrop-blur-md text-[#F8F5EF] flex flex-col justify-between p-4 sm:p-8"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 border-b border-[#F8F5EF]/15 pb-4">
        <div className="flex items-center gap-4 min-w-0">
          <span className="text-xs tracking-[0.24em] uppercase text-[#A78B67] tabular-nums shrink-0">
            {String(activeIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
          </span>
          <span className="text-xs tracking-[0.16em] uppercase text-[#F8F5EF]/60 truncate">
            {current.category}
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href={whatsappEnquiry}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 border border-[#A78B67]/50 text-xs tracking-[0.16em] uppercase text-[#F8F5EF] hover:bg-[#A78B67] hover:text-[#171714] transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Enquire About This Look</span>
          </a>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close full-screen gallery"
            className="w-11 h-11 inline-flex items-center justify-center border border-[#F8F5EF]/20 hover:border-[#A78B67] hover:text-[#A78B67] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main Full-Screen Stage */}
      <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden">
        <button
          type="button"
          onClick={() => onChangeIndex((activeIndex - 1 + slides.length) % slides.length)}
          aria-label="Previous gallery image"
          className="absolute left-2 sm:left-4 z-20 w-11 h-11 sm:w-12 sm:h-12 inline-flex items-center justify-center bg-[#171714]/70 border border-[#F8F5EF]/20 text-[#F8F5EF] hover:border-[#A78B67] hover:text-[#A78B67] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
        </button>

        <div className="relative w-full h-full max-w-6xl max-h-[70vh] flex items-center justify-center px-12 sm:px-20">
          <MediaImage
            key={current.id}
            src={current.image}
            alt={current.alt}
            className="max-w-full max-h-[68vh] w-auto h-auto object-contain transition-all duration-500 ease-out shadow-2xl"
          />
        </div>

        <button
          type="button"
          onClick={() => onChangeIndex((activeIndex + 1) % slides.length)}
          aria-label="Next gallery image"
          className="absolute right-2 sm:right-4 z-20 w-11 h-11 sm:w-12 sm:h-12 inline-flex items-center justify-center bg-[#171714]/70 border border-[#F8F5EF]/20 text-[#F8F5EF] hover:border-[#A78B67] hover:text-[#A78B67] transition-colors cursor-pointer"
        >
          <ArrowRight className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Caption & Thumbnail Strip */}
      <div className="border-t border-[#F8F5EF]/15 pt-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="max-w-xl">
          <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#F8F5EF]">
            {current.title}
          </h3>
          <p className="text-xs sm:text-sm text-[#F8F5EF]/70 font-light mt-1">
            {current.caption}
          </p>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => onChangeIndex(idx)}
              aria-label={`View ${slide.title}`}
              className={`w-14 h-10 shrink-0 overflow-hidden border transition-all duration-300 cursor-pointer ${
                idx === activeIndex
                  ? 'border-[#A78B67] opacity-100 scale-105'
                  : 'border-transparent opacity-45 hover:opacity-80'
              }`}
            >
              <MediaImage
                src={slide.image}
                alt={slide.alt}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
