'use client';

import { useRef, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { siteConfig } from '@/content/site';
import {
  buildContactMessage,
  buildWhatsAppUrl,
  resolveConfirmedText,
  validateEnquiryForm,
  type EnquiryFormErrors,
  type EnquiryFormValues,
} from '@/lib/content-helpers';

const INTEREST_OPTIONS = [
  'Patachitra saree',
  'Patachitra painting',
  'Studio visit in Bhubaneswar',
  'Gift or collector enquiry',
];

/**
 * Validated enquiry form for /contact.
 * - Validates name, phone, interest, and message and moves focus to the first
 *   invalid field on error.
 * - Submitting opens WhatsApp with the composed message via an anchor link
 *   (no fake "sent" success message and no window.open/window.alert).
 */
export default function ContactEnquiryForm() {
  const [values, setValues] = useState<EnquiryFormValues>({
    name: '',
    phone: '',
    interest: INTEREST_OPTIONS[0],
    message: '',
  });
  const [errors, setErrors] = useState<EnquiryFormErrors>({});
  const [composed, setComposed] = useState<{
    url: string;
    message: string;
  } | null>(null);

  const nameRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);
  const interestRef = useRef<HTMLSelectElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);
  const launchLinkRef = useRef<HTMLAnchorElement | null>(null);

  const whatsappPending = resolveConfirmedText(
    siteConfig.contact.whatsappNumber,
    'Studio WhatsApp number'
  );

  const handleChange = (
    field: keyof EnquiryFormValues,
    nextValue: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (composed) {
      setComposed(null);
    }
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validation = validateEnquiryForm(values);
    if (!validation.valid) {
      setErrors(validation.errors);
      setComposed(null);
      if (validation.errors.name) {
        nameRef.current?.focus();
      } else if (validation.errors.phone) {
        phoneRef.current?.focus();
      } else if (validation.errors.interest) {
        interestRef.current?.focus();
      } else if (validation.errors.message) {
        messageRef.current?.focus();
      }
      return;
    }

    setErrors({});
    const message = buildContactMessage(values, siteConfig.brandName);
    const url = buildWhatsAppUrl(siteConfig.contact.whatsappNumber, message);
    setComposed({ url, message });

    // Trigger external WhatsApp link via native anchor click (avoids window.open)
    requestAnimationFrame(() => {
      if (launchLinkRef.current) {
        launchLinkRef.current.href = url;
        launchLinkRef.current.click();
      }
    });
  };

  return (
    <div>
      {/* Hidden external anchor used to launch WhatsApp cleanly */}
      <a
        ref={launchLinkRef}
        href={composed?.url ?? 'https://wa.me/'}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden="true"
        className="sr-only"
      >
        Open WhatsApp
      </a>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <div>
          <label
            htmlFor="enquiry-name"
            className="block text-sm font-medium text-kala"
          >
            Your name
          </label>
          <input
            ref={nameRef}
            id="enquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => handleChange('name', e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
            className="mt-2 block min-h-[48px] w-full border border-kala/35 bg-sankha px-4 py-2.5 text-base text-kala focus:border-hingula"
          />
          {errors.name && (
            <p
              id="enquiry-name-error"
              role="alert"
              className="mt-1.5 text-sm font-medium text-hingula"
            >
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-phone"
            className="block text-sm font-medium text-kala"
          >
            Phone or WhatsApp number
          </label>
          <input
            ref={phoneRef}
            id="enquiry-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={values.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
            className="mt-2 block min-h-[48px] w-full border border-kala/35 bg-sankha px-4 py-2.5 text-base text-kala focus:border-hingula"
          />
          {errors.phone && (
            <p
              id="enquiry-phone-error"
              role="alert"
              className="mt-1.5 text-sm font-medium text-hingula"
            >
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-interest"
            className="block text-sm font-medium text-kala"
          >
            What are you interested in?
          </label>
          <select
            ref={interestRef}
            id="enquiry-interest"
            name="interest"
            required
            value={values.interest}
            onChange={(e) => handleChange('interest', e.target.value)}
            aria-invalid={Boolean(errors.interest)}
            aria-describedby={
              errors.interest ? 'enquiry-interest-error' : undefined
            }
            className="mt-2 block min-h-[48px] w-full border border-kala/35 bg-sankha px-4 py-2.5 text-base text-kala focus:border-hingula"
          >
            {INTEREST_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.interest && (
            <p
              id="enquiry-interest-error"
              role="alert"
              className="mt-1.5 text-sm font-medium text-hingula"
            >
              {errors.interest}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="enquiry-message"
            className="block text-sm font-medium text-kala"
          >
            Message
          </label>
          <textarea
            ref={messageRef}
            id="enquiry-message"
            name="message"
            rows={4}
            required
            value={values.message}
            onChange={(e) => handleChange('message', e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? 'enquiry-message-error' : undefined
            }
            placeholder="Share a piece name, preferred visit time, or what you are looking for."
            className="mt-2 block w-full border border-kala/35 bg-sankha px-4 py-3 text-base text-kala focus:border-hingula"
          />
          {errors.message && (
            <p
              id="enquiry-message-error"
              role="alert"
              className="mt-1.5 text-sm font-medium text-hingula"
            >
              {errors.message}
            </p>
          )}
        </div>

        <div className="pt-2">
          <button
            type="submit"
            className="inline-flex min-h-[52px] w-full sm:w-auto items-center justify-center gap-2.5 bg-hingula px-7 py-3.5 text-base font-medium text-sankha transition-colors hover:bg-hingula-deep"
          >
            <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Continue on WhatsApp</span>
          </button>
          <p className="mt-3 text-sm text-kala-muted">
            This opens WhatsApp with your details filled in. Nothing is sent
            until you press send inside WhatsApp.
          </p>
          {whatsappPending?.isPending && (
            <p className="mt-1.5 text-xs italic text-kala-muted">
              {whatsappPending.text} — add the confirmed number in
              /content/site.ts to route straight to KCC’s WhatsApp chat.
            </p>
          )}
        </div>
      </form>

      {/* Honest WhatsApp handoff panel — never claims the message was already sent */}
      {composed && (
        <div
          role="status"
          className="mt-8 border border-kala/30 bg-sankha-deep p-6"
        >
          <h3 className="font-display text-xl text-kala">
            Your WhatsApp message is ready
          </h3>
          <p className="mt-2 text-sm text-kala-muted">
            If WhatsApp did not open automatically, use the link below to open
            it with this message prefilled:
          </p>
          <pre className="mt-4 whitespace-pre-wrap border border-kala/15 bg-sankha p-4 font-sans text-sm text-kala leading-relaxed">
            {composed.message}
          </pre>
          <div className="mt-4">
            <a
              href={composed.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-kala px-5 py-2.5 text-sm font-medium text-sankha hover:bg-hingula transition-colors"
            >
              <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Open WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
