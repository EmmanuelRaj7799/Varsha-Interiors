import React from 'react';

/**
 * Per studio verification policy:
 * Do not fabricate testimonials or client names.
 * Displayed only in development mode as a design-system preview and hidden from production builds
 * until verified client reviews are supplied.
 */
export const Testimonials: React.FC = () => {
  if (!import.meta.env.DEV) {
    return null;
  }

  return (
    <section
      aria-label="Client Testimonials Preview (Development Only)"
      className="bg-[#F5F1E9] text-[#20201D] py-20 border-t border-[#8C7964]/20"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <span className="block text-xs tracking-[0.22em] uppercase text-[#8C7964] mb-4">
            Development Preview · Hidden In Production
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-light mb-6">
            Words From Our Clients.
          </h2>
          <blockquote className="font-serif text-xl sm:text-2xl italic font-light text-[#20201D]/80 leading-relaxed border-t border-b border-[#8C7964]/25 py-6">
            &ldquo;Verified client quotes and project attribution will appear in this editorial layout once provided by Varsha Interiors.&rdquo;
          </blockquote>
        </div>
      </div>
    </section>
  );
};
