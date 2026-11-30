import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { buildWhatsappUrl, BUSINESS_INFO } from '../data/studioData';

interface ContactFormProps {
  preselectedProjectType?: string;
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  projectType: string;
  budget: string;
  location: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  projectType?: string;
  location?: string;
  message?: string;
}

const PROJECT_TYPES = [
  'Residential Interiors',
  'Luxury Villa Interiors',
  'Modular Kitchens',
  'Bedroom & Living Spaces',
  'Commercial Interiors',
  'Home Renovation',
];

const BUDGET_RANGES = [
  'Prefer to discuss during consultation',
  'Under ₹10 Lakhs',
  '₹10 Lakhs – ₹25 Lakhs',
  '₹25 Lakhs – ₹50 Lakhs',
  '₹50 Lakhs+',
];

export const ContactForm: React.FC<ContactFormProps> = ({
  preselectedProjectType,
}) => {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    projectType: preselectedProjectType || 'Residential Interiors',
    budget: '',
    location: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState<string | null>(
    null
  );

  useEffect(() => {
    if (preselectedProjectType) {
      setForm((prev) => ({ ...prev, projectType: preselectedProjectType }));
    }
  }, [preselectedProjectType]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const cleanPhone = form.phone.replace(/[\s\-()]/g, '');
    if (!cleanPhone || !/^\+?\d{10,15}$/.test(cleanPhone)) {
      nextErrors.phone = 'Please enter a valid 10–15 digit phone number.';
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.projectType) {
      nextErrors.projectType = 'Please select a project type.';
    }
    if (!form.location.trim()) {
      nextErrors.location = 'Please enter your project city or neighbourhood.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief note about your space (min. 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);

    const formattedMessage =
      `Hello Varsha Interiors, I would like to submit a consultation enquiry:\n\n` +
      `• Name: ${form.fullName.trim()}\n` +
      `• Phone: ${form.phone.trim()}\n` +
      `• Email: ${form.email.trim()}\n` +
      `• Project Type: ${form.projectType}\n` +
      `• Project Location: ${form.location.trim()}\n` +
      (form.budget ? `• Approximate Budget: ${form.budget}\n` : '') +
      `• Details: ${form.message.trim()}`;

    const waUrl = buildWhatsappUrl(formattedMessage);

    window.setTimeout(() => {
      setSubmitting(false);
      setSubmittedWhatsappUrl(waUrl);
    }, 350);
  };

  const resetForm = () => {
    setSubmittedWhatsappUrl(null);
    setForm({
      fullName: '',
      phone: '',
      email: '',
      projectType: 'Residential Interiors',
      budget: '',
      location: '',
      message: '',
    });
    setErrors({});
  };

  return (
    <section
      id="contact"
      className="bg-[#F5F1E9] text-[#20201D] pt-32 sm:pt-36 lg:pt-40 pb-24 sm:pb-32 lg:pb-40"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="pb-12 border-b border-[#8C7964]/25">
          <span className="block text-xs tracking-[0.24em] uppercase text-[#8C7964] font-medium mb-4 tabular-nums">
            05 · Get In Touch
          </span>
          <h2 className="font-serif text-[clamp(2.4rem,4.8vw,4.5rem)] leading-[1.02] font-light tracking-[-0.02em] max-w-3xl">
            Every Great Space Begins With a{' '}
            <span className="italic text-[#8C7964]">Conversation.</span>
          </h2>
        </div>

        <div className="pt-14 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left Studio Contact Information */}
          <div className="lg:col-span-5 space-y-10">
            <div>
              <h3 className="font-serif text-3xl font-light tracking-wide text-[#20201D]">
                VARSHA INTERIORS
              </h3>
              <p className="mt-3 text-base text-[#20201D]/80 font-light leading-relaxed">
                Himayatnagar,
                <br />
                Hyderabad, Telangana, India
              </p>
              <p className="mt-3 text-xs tracking-[0.12em] text-[#8C7964]">
                Hours: Closes at 6:00 PM (please verify full studio hours before visiting)
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-[#8C7964]/25">
              <div>
                <span className="block text-[11px] tracking-[0.2em] uppercase text-[#8C7964] mb-1">
                  Direct Telephone
                </span>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="font-serif text-2xl sm:text-3xl font-light text-[#20201D] hover:text-[#A78B67] transition-colors tabular-nums"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 bg-[#171714] text-[#F8F5EF] px-5 py-3 text-xs tracking-[0.16em] uppercase font-medium hover:bg-[#A78B67] transition-colors whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Call Studio</span>
                </a>

                <a
                  href={buildWhatsappUrl(BUSINESS_INFO.defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 border border-[#20201D]/30 text-[#20201D] px-5 py-3 text-xs tracking-[0.16em] uppercase font-medium hover:border-[#A78B67] hover:text-[#A78B67] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>

                <a
                  href={BUSINESS_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 border border-[#8C7964]/35 text-[#20201D]/85 px-5 py-3 text-xs tracking-[0.16em] uppercase font-medium hover:border-[#20201D] transition-colors whitespace-nowrap"
                >
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Consultation Enquiry Form */}
          <div className="lg:col-span-7 bg-[#E9E2D7]/65 border border-[#8C7964]/25 p-6 sm:p-10">
            {submittedWhatsappUrl ? (
              <div className="py-6 space-y-6" role="status" aria-live="polite">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-[#8C7964] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-serif text-3xl font-light text-[#20201D]">
                      Enquiry Prepared for WhatsApp Handoff
                    </h3>
                    <p className="mt-2 text-sm text-[#20201D]/80 font-light leading-relaxed">
                      Your consultation details have been validated and formatted. Send them directly to Varsha Interiors on WhatsApp to start your conversation with the studio.
                    </p>
                  </div>
                </div>

                <div className="bg-[#F5F1E9] border border-[#8C7964]/25 p-5 text-xs sm:text-sm space-y-1.5 text-[#20201D]/85">
                  <p>
                    <strong className="font-medium">Name:</strong> {form.fullName}
                  </p>
                  <p>
                    <strong className="font-medium">Phone:</strong> {form.phone}
                  </p>
                  <p>
                    <strong className="font-medium">Email:</strong> {form.email}
                  </p>
                  <p>
                    <strong className="font-medium">Project Type:</strong> {form.projectType}
                  </p>
                  <p>
                    <strong className="font-medium">Location:</strong> {form.location}
                  </p>
                  {form.budget && (
                    <p>
                      <strong className="font-medium">Budget:</strong> {form.budget}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={submittedWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 bg-[#171714] text-[#F8F5EF] px-7 py-3.5 text-xs tracking-[0.18em] uppercase font-medium hover:bg-[#A78B67] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Send Enquiry via WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmittedWhatsappUrl(null)}
                    className="text-xs tracking-[0.16em] uppercase text-[#8C7964] hover:text-[#20201D] underline underline-offset-4 cursor-pointer"
                  >
                    Edit Details
                  </button>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="text-xs tracking-[0.16em] uppercase text-[#8C7964] hover:text-[#20201D] cursor-pointer"
                  >
                    New Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-[11px] tracking-[0.2em] uppercase text-[#8C7964] mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.fullName)}
                      className="w-full bg-[#F5F1E9] border border-[#8C7964]/35 px-4 py-3 text-sm text-[#20201D] placeholder:text-[#8C7964]/60 focus:border-[#20201D]"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-[#9E2A2B]">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-phone"
                      className="block text-[11px] tracking-[0.2em] uppercase text-[#8C7964] mb-2"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98XXX XXXXX"
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full bg-[#F5F1E9] border border-[#8C7964]/35 px-4 py-3 text-sm text-[#20201D] placeholder:text-[#8C7964]/60 focus:border-[#20201D]"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-[#9E2A2B]">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block text-[11px] tracking-[0.2em] uppercase text-[#8C7964] mb-2"
                    >
                      Email Address *
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full bg-[#F5F1E9] border border-[#8C7964]/35 px-4 py-3 text-sm text-[#20201D] placeholder:text-[#8C7964]/60 focus:border-[#20201D]"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#9E2A2B]">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-type"
                      className="block text-[11px] tracking-[0.2em] uppercase text-[#8C7964] mb-2"
                    >
                      Project Type *
                    </label>
                    <select
                      id="enquiry-type"
                      required
                      value={form.projectType}
                      onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                      aria-invalid={Boolean(errors.projectType)}
                      className="w-full bg-[#F5F1E9] border border-[#8C7964]/35 px-4 py-3 text-sm text-[#20201D] focus:border-[#20201D]"
                    >
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                    {errors.projectType && (
                      <p className="mt-1.5 text-xs text-[#9E2A2B]">{errors.projectType}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="enquiry-budget"
                      className="block text-[11px] tracking-[0.2em] uppercase text-[#8C7964] mb-2"
                    >
                      Approximate Budget (Optional)
                    </label>
                    <select
                      id="enquiry-budget"
                      value={form.budget}
                      onChange={(e) => setForm({ ...form, budget: e.target.value })}
                      className="w-full bg-[#F5F1E9] border border-[#8C7964]/35 px-4 py-3 text-sm text-[#20201D] focus:border-[#20201D]"
                    >
                      <option value="">Select budget range (optional)</option>
                      {BUDGET_RANGES.map((range) => (
                        <option key={range} value={range}>
                          {range}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-location"
                      className="block text-[11px] tracking-[0.2em] uppercase text-[#8C7964] mb-2"
                    >
                      Project Location *
                    </label>
                    <input
                      id="enquiry-location"
                      type="text"
                      required
                      value={form.location}
                      onChange={(e) => setForm({ ...form, location: e.target.value })}
                      placeholder="e.g., Jubilee Hills, Hyderabad"
                      aria-invalid={Boolean(errors.location)}
                      className="w-full bg-[#F5F1E9] border border-[#8C7964]/35 px-4 py-3 text-sm text-[#20201D] placeholder:text-[#8C7964]/60 focus:border-[#20201D]"
                    />
                    {errors.location && (
                      <p className="mt-1.5 text-xs text-[#9E2A2B]">{errors.location}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-[11px] tracking-[0.2em] uppercase text-[#8C7964] mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="enquiry-message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share your space dimensions, timeline, or design aspirations..."
                    aria-invalid={Boolean(errors.message)}
                    className="w-full bg-[#F5F1E9] border border-[#8C7964]/35 px-4 py-3 text-sm text-[#20201D] placeholder:text-[#8C7964]/60 focus:border-[#20201D] resize-y"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-[#9E2A2B]">{errors.message}</p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-[#8C7964]">
                    Submitting validates your enquiry and prepares a direct WhatsApp handoff to {BUSINESS_INFO.phoneDisplay}.
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-3 bg-[#171714] text-[#F8F5EF] px-8 py-4 text-xs tracking-[0.18em] uppercase font-medium hover:bg-[#A78B67] transition-colors disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{submitting ? 'Preparing...' : 'Send Enquiry'}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
