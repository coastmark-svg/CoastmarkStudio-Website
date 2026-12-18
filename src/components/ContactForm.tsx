/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, type ChangeEvent, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';

interface ContactFormValues {
  name: string;
  company: string;
  email: string;
  website: string;
  phone: string;
  message: string;
}

type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  company: '',
  email: '',
  website: '',
  phone: '',
  message: '',
};

const RECIPIENT_EMAIL = 'info@coastmarkbusinessstudio.com';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function buildMailtoHref(values: ContactFormValues): string {
  const name = values.name.trim();
  const company = values.company.trim();
  const email = values.email.trim();
  const phone = values.phone.trim();
  const website = values.website.trim();
  const message = values.message.trim();

  const subject = `Website Inquiry from ${name}${company ? ` (${company})` : ''}`;

  const bodyLines = [
    `Name: ${name}`,
    ...(company ? [`Company Name: ${company}`] : []),
    `Email Address: ${email}`,
    ...(phone ? [`Phone Number: ${phone}`] : []),
    ...(website ? [`Website URL: ${website}`] : []),
    '',
    'How can we help:',
    message,
  ];

  return `mailto:${RECIPIENT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
}

function isValidWebsite(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    return parsed.hostname.includes('.');
  } catch {
    return false;
  }
}

function isValidPhone(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return true;
  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15 && /^[+\d\s().-]+$/.test(trimmed);
}

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const field = name as keyof ContactFormValues;
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const validate = (): ContactFormErrors => {
    const nextErrors: ContactFormErrors = {};
    if (!values.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (values.website.trim() && !isValidWebsite(values.website)) {
      nextErrors.website = 'Please enter a valid website URL.';
    }
    if (values.phone.trim() && !isValidPhone(values.phone)) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!values.message.trim()) {
      nextErrors.message = 'Please let us know how we can help.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    const mailtoHref = buildMailtoHref(values);
    const link = document.createElement('a');
    link.href = mailtoHref;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setSubmitted(true);
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setSubmitted(false);
  };

  if (submitted) {
    const mailtoHref = buildMailtoHref(values);
    return (
      <div
        role="status"
        className="w-full rounded-xl bg-[#E5EAF0]/78 backdrop-blur-md border border-white/60 shadow-[0_12px_36px_rgba(4,30,61,0.22)] p-5 sm:p-7 flex flex-col justify-center min-h-[340px]"
      >
        <div className="w-11 h-11 rounded-lg bg-white/80 text-[#052954] flex items-center justify-center mb-4">
          <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
        </div>
        <h2 className="text-xl font-semibold tracking-tight text-[#052954]">
          Thank you for reaching out
        </h2>
        <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#1B3A5C] max-w-md">
          Your message to{' '}
          <span className="font-semibold text-[#052954]">{RECIPIENT_EMAIL}</span> has been
          prepared in your email app. We will review your inquiry and follow up at{' '}
          <span className="font-semibold text-[#052954]">{values.email}</span>.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={mailtoHref}
            className="inline-flex items-center justify-center px-5 py-2.5 min-h-[44px] text-sm font-medium rounded-lg bg-[#052954] text-white hover:bg-[#0B3D78] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954]"
          >
            Open Email Draft
          </a>
          <button
            type="button"
            onClick={handleReset}
            className="px-5 py-2.5 min-h-[44px] text-sm font-medium rounded-lg bg-white/95 text-[#052954] border border-[#CFD8E1] hover:bg-white transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954]"
          >
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="w-full rounded-xl bg-[#E5EAF0]/76 backdrop-blur-md border border-white/60 shadow-[0_12px_36px_rgba(4,30,61,0.22)] p-4 sm:p-5 space-y-3"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor="contact-name" className="block text-xs sm:text-[13px] font-semibold text-[#052954] mb-1">
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className={`w-full h-9 sm:h-10 px-3 rounded-lg bg-white/92 border text-sm text-[#052954] placeholder:text-[#8A9BAE] transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#052954]/20 ${
              errors.name
                ? 'border-red-600 focus:border-red-600'
                : 'border-[#CFD8E1] focus:border-[#052954]'
            }`}
          />
          {errors.name && (
            <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-company" className="block text-xs sm:text-[13px] font-semibold text-[#052954] mb-1">
            Company Name
          </label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={handleChange}
            className="w-full h-9 sm:h-10 px-3 rounded-lg bg-white/92 border border-[#CFD8E1] text-sm text-[#052954] placeholder:text-[#8A9BAE] transition-colors duration-150 focus:outline-none focus:border-[#052954] focus:ring-2 focus:ring-[#052954]/20"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor="contact-email" className="block text-xs sm:text-[13px] font-semibold text-[#052954] mb-1">
            Email Address
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className={`w-full h-9 sm:h-10 px-3 rounded-lg bg-white/92 border text-sm text-[#052954] placeholder:text-[#8A9BAE] transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#052954]/20 ${
              errors.email
                ? 'border-red-600 focus:border-red-600'
                : 'border-[#CFD8E1] focus:border-[#052954]'
            }`}
          />
          {errors.email && (
            <p id="contact-email-error" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-xs sm:text-[13px] font-semibold text-[#052954] mb-1">
            Phone Number
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={handleChange}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
            className={`w-full h-9 sm:h-10 px-3 rounded-lg bg-white/92 border text-sm text-[#052954] placeholder:text-[#8A9BAE] transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#052954]/20 ${
              errors.phone
                ? 'border-red-600 focus:border-red-600'
                : 'border-[#CFD8E1] focus:border-[#052954]'
            }`}
          />
          {errors.phone && (
            <p id="contact-phone-error" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="contact-website" className="block text-xs sm:text-[13px] font-semibold text-[#052954] mb-1">
          Website URL
        </label>
        <input
          id="contact-website"
          name="website"
          type="url"
          autoComplete="url"
          value={values.website}
          onChange={handleChange}
          aria-invalid={Boolean(errors.website)}
          aria-describedby={errors.website ? 'contact-website-error' : undefined}
          className={`w-full h-9 sm:h-10 px-3 rounded-lg bg-white/92 border text-sm text-[#052954] placeholder:text-[#8A9BAE] transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#052954]/20 ${
            errors.website
              ? 'border-red-600 focus:border-red-600'
              : 'border-[#CFD8E1] focus:border-[#052954]'
          }`}
        />
        {errors.website && (
          <p id="contact-website-error" className="mt-1.5 text-xs font-medium text-red-700">
            {errors.website}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs sm:text-[13px] font-semibold text-[#052954] mb-1">
          How can we help
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={2}
          value={values.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          className={`w-full px-3 py-2 rounded-lg bg-white/92 border text-sm text-[#052954] placeholder:text-[#8A9BAE] resize-y transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[#052954]/20 ${
            errors.message
              ? 'border-red-600 focus:border-red-600'
              : 'border-[#CFD8E1] focus:border-[#052954]'
          }`}
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-1 text-xs font-medium text-red-700">
            {errors.message}
          </p>
        )}
      </div>

      <div className="pt-0.5">
        <button
          type="submit"
          className="px-5 py-2 min-h-[40px] text-sm font-medium rounded-lg bg-[#052954] text-white hover:bg-[#0B3D78] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#052954]"
        >
          Send Message
        </button>
      </div>
    </form>
  );
}
