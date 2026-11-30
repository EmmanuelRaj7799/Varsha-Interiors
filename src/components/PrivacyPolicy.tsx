import React from 'react';
import { ArrowLeft, ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsappUrl, BUSINESS_INFO } from '../data/studioData';

interface PrivacyPolicyProps {
  onBackHome: () => void;
  onGoContact: () => void;
}

export const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({
  onBackHome,
  onGoContact,
}) => {
  return (
    <section
      id="privacy-policy"
      className="bg-[#F5F1E9] text-[#20201D] pt-32 sm:pt-36 lg:pt-40 pb-24 sm:pb-32"
    >
      <div className="max-w-[1000px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="pb-10 border-b border-[#8C7964]/30">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#8C7964] hover:text-[#20201D] transition-colors mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to Home</span>
          </button>

          <span className="block text-xs tracking-[0.24em] uppercase text-[#8C7964] font-medium mb-3">
            Studio Policy · Varsha Interiors
          </span>
          <h1 className="font-serif text-[clamp(2.4rem,4.8vw,4.2rem)] leading-[1.04] font-light tracking-[-0.02em]">
            Privacy <span className="italic text-[#8C7964]">Policy.</span>
          </h1>
          <p className="mt-4 text-xs tracking-[0.14em] uppercase text-[#8C7964]">
            Effective Date: November 2026 · Himayatnagar, Hyderabad, Telangana, India
          </p>
        </div>

        <div className="mt-12 space-y-10 text-sm sm:text-base text-[#20201D]/85 font-light leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-light text-[#20201D]">
              1. Information We Collect
            </h2>
            <p>
              When you submit a consultation enquiry or schedule an appointment through the Varsha Interiors website, you may voluntarily provide contact and project details including your full name, phone number, email address, project type, project location, approximate budget range, and design notes.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-light text-[#20201D]">
              2. How Your Information Is Used
            </h2>
            <p>
              Your enquiry details are used solely to respond to your interior design consultation request, schedule studio or site visits, prepare project proposals, and communicate with you regarding residential or commercial interior design services offered by Varsha Interiors.
            </p>
            <p>
              We do not sell, rent, or trade your personal contact details with third-party marketers.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-light text-[#20201D]">
              3. WhatsApp &amp; External Service Handoff
            </h2>
            <p>
              Our consultation form, appointment scheduler, and floating WhatsApp concierge format your entered enquiry details into a direct WhatsApp message addressed to Varsha Interiors ({BUSINESS_INFO.phoneDisplay}). Once you choose to open WhatsApp or Google Maps, your interaction is governed by the respective privacy policies of WhatsApp LLC and Google LLC.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-light text-[#20201D]">
              4. Browser Storage &amp; Essential Functionality
            </h2>
            <p>
              This website operates without intrusive advertising trackers. Basic client-side state is kept in browser memory solely to support navigation across studio pages, gallery viewing, and form validation during your active session.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl sm:text-3xl font-light text-[#20201D]">
              5. Your Rights &amp; Contact for Privacy Queries
            </h2>
            <p>
              You may request access to, correction of, or deletion of any personal consultation details you have shared with Varsha Interiors at any time by contacting our Himayatnagar, Hyderabad studio directly:
            </p>

            <div className="mt-4 p-6 bg-[#E9E2D7]/70 border border-[#8C7964]/25 space-y-3">
              <p className="font-serif text-xl text-[#20201D]">Varsha Interiors</p>
              <p className="text-sm text-[#20201D]/80">{BUSINESS_INFO.location}</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2 bg-[#171714] text-[#F8F5EF] px-5 py-2.5 text-xs tracking-[0.16em] uppercase font-medium hover:bg-[#A78B67] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={buildWhatsappUrl('Hello Varsha Interiors, I have a question regarding your Privacy Policy.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#20201D]/30 text-[#20201D] px-5 py-2.5 text-xs tracking-[0.16em] uppercase font-medium hover:border-[#A78B67] hover:text-[#A78B67] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={onGoContact}
                  className="inline-flex items-center gap-2 border border-[#8C7964]/40 text-[#20201D] px-5 py-2.5 text-xs tracking-[0.16em] uppercase font-medium hover:border-[#20201D] transition-colors cursor-pointer"
                >
                  <span>Consultation Form</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>
  );
};
