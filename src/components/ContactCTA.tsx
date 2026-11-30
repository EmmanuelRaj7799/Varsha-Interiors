import React, { useRef, useState } from 'react';
import { ArrowUpRight, Calendar, Clock, MessageCircle } from 'lucide-react';
import { buildWhatsappUrl, BUSINESS_INFO } from '../data/studioData';

interface ContactCTAProps {
  onStartProject: () => void;
}

const CONSULTATION_MODES = ['Studio Visit (Himayatnagar)', 'On-Site Visit', 'Video Consultation'];
const TIME_SLOTS = ['10:30 AM', '12:00 PM', '2:30 PM', '4:00 PM', '5:15 PM'];

export const ContactCTA: React.FC<ContactCTAProps> = ({ onStartProject }) => {
  const magneticBtnRef = useRef<HTMLButtonElement>(null);
  const [schedulerOpen, setSchedulerOpen] = useState(false);
  const [mode, setMode] = useState(CONSULTATION_MODES[0]);
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[1]);

  const handleMagneticMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = magneticBtnRef.current;
    if (!btn || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = btn.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
    btn.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const handleMagneticLeave = () => {
    if (magneticBtnRef.current) {
      magneticBtnRef.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  const defaultWhatsappHref = buildWhatsappUrl(BUSINESS_INFO.defaultWhatsappMessage);

  const scheduledWhatsappHref = buildWhatsappUrl(
    `Hello Varsha Interiors, I would like to schedule a consultation.\n` +
      `• Consultation Type: ${mode}\n` +
      `• Preferred Date: ${date || 'Flexible / Next available'}\n` +
      `• Preferred Time: ${timeSlot} (before 6:00 PM)`
  );

  return (
    <section className="relative bg-[#171714] text-[#F8F5EF] py-28 sm:py-36 lg:py-44 overflow-hidden">
      {/* Subtle Animated Champagne-Gold Circular Emblem */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-120px] top-1/2 -translate-y-1/2 w-[380px] h-[380px] sm:w-[520px] sm:h-[520px] rounded-full border border-[#A78B67]/20 flex items-center justify-center"
      >
        <div className="w-[72%] h-[72%] rounded-full border border-dashed border-[#A78B67]/25 animate-[spin_48s_linear_infinite]" />
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-4xl">
          <span className="block text-xs tracking-[0.26em] uppercase text-[#A78B67] font-medium mb-6">
            Your Next Chapter Starts Here
          </span>

          <h2 className="font-serif text-[clamp(2.75rem,6.4vw,6rem)] leading-[0.98] font-light tracking-[-0.02em] text-[#F8F5EF]">
            Let&apos;s Create
            <br />
            Something
            <br />
            <span className="italic text-[#A78B67]">Extraordinary.</span>
          </h2>

          <p className="mt-8 max-w-xl text-base sm:text-lg text-[#F8F5EF]/80 font-light leading-relaxed">
            Have a space in mind? Let&apos;s explore how thoughtful design can bring your vision to life.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <button
              ref={magneticBtnRef}
              type="button"
              onMouseMove={handleMagneticMove}
              onMouseLeave={handleMagneticLeave}
              onClick={onStartProject}
              className="inline-flex items-center gap-3 bg-[#A78B67] text-[#171714] px-8 py-4 text-xs tracking-[0.18em] uppercase font-semibold hover:bg-[#F8F5EF] transition-all duration-300 ease-out whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Start Your Project</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <a
              href={defaultWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 border border-[#F8F5EF]/30 text-[#F8F5EF] px-7 py-4 text-xs tracking-[0.18em] uppercase font-medium hover:border-[#A78B67] hover:text-[#A78B67] transition-colors duration-300 whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setSchedulerOpen((prev) => !prev)}
              aria-expanded={schedulerOpen}
              className="inline-flex items-center gap-2.5 text-xs tracking-[0.16em] uppercase text-[#E9E2D7] border-b border-[#A78B67]/50 pb-1.5 hover:text-[#A78B67] transition-colors cursor-pointer ml-1"
            >
              <Calendar className="w-3.5 h-3.5 text-[#A78B67]" aria-hidden="true" />
              <span>{schedulerOpen ? 'Hide Appointment Scheduler' : 'Schedule Appointment via WhatsApp'}</span>
            </button>
          </div>

          {/* Quick WhatsApp Appointment Scheduler */}
          {schedulerOpen && (
            <div className="mt-10 p-6 sm:p-8 bg-[#20201D] border border-[#A78B67]/30 max-w-3xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-[#F8F5EF]/10">
                <div>
                  <h3 className="font-serif text-2xl font-light text-[#F8F5EF]">
                    Quick Consultation Appointment
                  </h3>
                  <p className="text-xs text-[#F8F5EF]/65 mt-1">
                    {BUSINESS_INFO.hoursNote}
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <span className="block text-[11px] tracking-[0.2em] uppercase text-[#A78B67] mb-3">
                    Consultation Mode
                  </span>
                  <div className="flex flex-col gap-2">
                    {CONSULTATION_MODES.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setMode(item)}
                        className={`text-left px-4 py-2.5 text-xs tracking-[0.06em] border transition-colors cursor-pointer ${
                          mode === item
                            ? 'border-[#A78B67] bg-[#A78B67]/15 text-[#F8F5EF]'
                            : 'border-[#F8F5EF]/15 text-[#F8F5EF]/70 hover:border-[#F8F5EF]/35'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-5">
                  <div>
                    <label
                      htmlFor="wa-appt-date"
                      className="block text-[11px] tracking-[0.2em] uppercase text-[#A78B67] mb-2"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="wa-appt-date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full bg-[#171714] border border-[#F8F5EF]/20 px-4 py-2.5 text-sm text-[#F8F5EF] focus:border-[#A78B67]"
                    />
                  </div>

                  <div>
                    <span className="flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-[#A78B67] mb-2">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Preferred Slot (Until 6:00 PM)</span>
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTimeSlot(slot)}
                          className={`px-3 py-1.5 text-xs tabular-nums border transition-colors cursor-pointer ${
                            timeSlot === slot
                              ? 'border-[#A78B67] bg-[#A78B67] text-[#171714] font-medium'
                              : 'border-[#F8F5EF]/20 text-[#F8F5EF]/75 hover:border-[#A78B67]'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#F8F5EF]/10 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-[#F8F5EF]/65">
                  Opens WhatsApp directly with Varsha Interiors ({BUSINESS_INFO.phoneDisplay})
                </span>
                <a
                  href={scheduledWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-[#A78B67] text-[#171714] px-6 py-3 text-xs tracking-[0.16em] uppercase font-semibold hover:bg-[#F8F5EF] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Confirm Slot on WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
