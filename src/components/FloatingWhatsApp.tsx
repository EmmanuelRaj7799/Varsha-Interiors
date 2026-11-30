import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { buildWhatsappUrl, BUSINESS_INFO } from '../data/studioData';

const QUICK_TOPICS = [
  'Residential Interior Design',
  'Luxury Villa Interiors',
  'Modular Kitchen Design',
  'Commercial / Showroom',
  'Book Studio Appointment',
];

const WhatsAppGlyph: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    <path d="M9.5 9.5c.3 1.8 2.2 3.7 4 4l1.2-.8c.4-.2.8-.1 1 .2l.6 1c.2.3.1.8-.2 1-.9.6-2.3.7-3.8 0-2-.9-3.9-2.8-4.8-4.8-.7-1.5-.6-2.9 0-3.8.2-.3.7-.4 1-.2l1 .6c.3.2.4.6.2 1l-.8 1.2z" />
  </svg>
);

export const FloatingWhatsApp: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState(QUICK_TOPICS[0]);
  const [note, setNote] = useState('');
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const message =
    `Hello Varsha Interiors, I would like to enquire about ${selectedTopic}.` +
    (note.trim() ? `\n\nNotes: ${note.trim()}` : '');

  const waUrl = buildWhatsappUrl(message);

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-8 sm:right-8 z-[70] flex flex-col items-end">
      {/* Compact Floating Consultation Popover */}
      {open && (
        <div
          ref={panelRef}
          role="dialog"
          aria-label="WhatsApp Consultation"
          className="mb-3 w-[min(calc(100vw-2.5rem),360px)] bg-[#171714] text-[#F8F5EF] border border-[#A78B67]/40 shadow-2xl p-5 sm:p-6"
        >
          <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#F8F5EF]/15">
            <div>
              <p className="text-[11px] tracking-[0.22em] uppercase text-[#A78B67]">
                Direct Studio Concierge
              </p>
              <h3 className="font-serif text-2xl font-light text-[#F8F5EF] mt-0.5">
                WhatsApp Consultation
              </h3>
              <p className="text-xs text-[#F8F5EF]/65 mt-1">
                {BUSINESS_INFO.shortLocation} · {BUSINESS_INFO.phoneDisplay}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp widget"
              className="w-8 h-8 inline-flex items-center justify-center text-[#F8F5EF]/70 hover:text-[#A78B67] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-4 space-y-4">
            <div>
              <span className="block text-[11px] tracking-[0.18em] uppercase text-[#A78B67] mb-2">
                Select Enquiry Topic
              </span>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_TOPICS.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setSelectedTopic(topic)}
                    className={`px-2.5 py-1.5 text-[11px] border transition-colors cursor-pointer ${
                      selectedTopic === topic
                        ? 'border-[#A78B67] bg-[#A78B67] text-[#171714] font-medium'
                        : 'border-[#F8F5EF]/20 text-[#F8F5EF]/75 hover:border-[#A78B67]'
                    }`}
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="floating-wa-note"
                className="block text-[11px] tracking-[0.18em] uppercase text-[#A78B67] mb-1.5"
              >
                Optional Note / Preferred Time
              </label>
              <textarea
                id="floating-wa-note"
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="e.g., 3BHK in Banjara Hills, call at 4:00 PM"
                className="w-full bg-[#20201D] border border-[#F8F5EF]/20 px-3 py-2 text-xs text-[#F8F5EF] placeholder:text-[#F8F5EF]/45 focus:border-[#A78B67] resize-none"
              />
            </div>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 bg-[#A78B67] text-[#171714] px-5 py-3 text-xs tracking-[0.18em] uppercase font-semibold hover:bg-[#F8F5EF] transition-colors"
            >
              <WhatsAppGlyph className="w-4 h-4" />
              <span>Start WhatsApp Chat</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}

      {/* Floating Trigger Button — Circular Round WhatsApp Icon on Mobile & Refined Pill on Desktop */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? 'Close WhatsApp consultation panel' : 'Open WhatsApp consultation'}
        className="group inline-flex items-center justify-center rounded-full w-14 h-14 sm:w-auto sm:h-13 sm:px-5 sm:gap-2.5 bg-[#171714] text-[#F8F5EF] border border-[#A78B67]/70 shadow-2xl hover:bg-[#A78B67] hover:text-[#171714] transition-all duration-300 cursor-pointer"
      >
        <WhatsAppGlyph className="w-6 h-6 sm:w-5 sm:h-5 shrink-0 text-[#A78B67] group-hover:text-[#171714] transition-colors" />
        <span className="hidden sm:inline text-xs tracking-[0.18em] uppercase font-medium whitespace-nowrap">
          WhatsApp
        </span>
      </button>
    </div>
  );
};
