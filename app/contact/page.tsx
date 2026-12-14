import type { Metadata } from 'next';
import ConfirmedText from '@/components/ConfirmedText';
import ContactEnquiryForm from '@/components/ContactEnquiryForm';
import { siteConfig } from '@/content/site';
import { buildWhatsAppUrl, resolveConfirmedText } from '@/lib/content-helpers';

export const metadata: Metadata = {
  title: 'Visit & Contact',
  description: `Visit ${siteConfig.brandName} in ${siteConfig.city}, ${siteConfig.state}, or enquire on WhatsApp.`,
};

export default function ContactPage() {
  const { contact } = siteConfig;
  const whatsappUrl = buildWhatsAppUrl(
    contact.whatsappNumber,
    `Hello ${siteConfig.brandName}, I would like to enquire about visiting the studio or viewing your collection.`
  );

  const addressField = resolveConfirmedText(
    contact.address,
    'Bhubaneswar studio address'
  );
  const hoursField = resolveConfirmedText(contact.hours, 'Studio visiting hours');
  const phoneField = resolveConfirmedText(
    contact.phoneDisplay,
    'Studio phone number'
  );
  const emailField = resolveConfirmedText(contact.email, 'Studio email address');
  const whatsappField = resolveConfirmedText(
    contact.whatsappNumber,
    'Studio WhatsApp number'
  );

  const coords = contact.coordinates;

  return (
    <div className="mx-auto max-w-[1392px] px-4 pt-8 pb-20 sm:px-6 sm:pt-12 lg:px-8 lg:pt-14 lg:pb-28">
      <header className="max-w-[64ch]">
        <h1 className="font-display text-[length:var(--text-h1-inner)] leading-[1.1] text-kala">
          Visit and contact
        </h1>
        <p className="mt-4 text-base sm:text-lg text-kala-muted leading-relaxed">
          Reach {siteConfig.brandName} in {siteConfig.city}, {siteConfig.state}{' '}
          by WhatsApp, telephone, or an in-person studio visit.
        </p>
      </header>

      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
        {/* Left 5 columns: Direct contact details */}
        <section
          aria-labelledby="studio-details-heading"
          className="lg:col-span-5 border-t border-kala/20 pt-8"
        >
          <h2
            id="studio-details-heading"
            className="font-display text-2xl sm:text-3xl text-kala"
          >
            Studio details
          </h2>

          <dl className="mt-6 divide-y divide-kala/15 border-b border-kala/15">
            <div className="py-4">
              <dt className="text-sm font-medium text-kala-muted">WhatsApp</dt>
              <dd className="mt-1.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center text-base font-medium text-hingula underline underline-offset-4 hover:text-kala"
                >
                  Open WhatsApp chat
                </a>
                {whatsappField?.isPending && (
                  <p className="text-xs italic text-kala-muted">
                    {whatsappField.text}
                  </p>
                )}
              </dd>
            </div>

            {(contact.phoneHref || phoneField) && (
              <div className="py-4">
                <dt className="text-sm font-medium text-kala-muted">Call</dt>
                <dd className="mt-1.5 text-base text-kala">
                  {contact.phoneHref ? (
                    <a
                      href={`tel:${contact.phoneHref}`}
                      className="inline-flex min-h-[44px] items-center underline-offset-4 hover:text-hingula hover:underline"
                    >
                      {contact.phoneDisplay}
                    </a>
                  ) : (
                    <ConfirmedText
                      value={contact.phoneDisplay}
                      label="Studio phone number"
                      as="span"
                    />
                  )}
                </dd>
              </div>
            )}

            {(contact.email || emailField) && (
              <div className="py-4">
                <dt className="text-sm font-medium text-kala-muted">Email</dt>
                <dd className="mt-1.5 text-base text-kala">
                  {contact.email ? (
                    <a
                      href={`mailto:${contact.email}`}
                      className="inline-flex min-h-[44px] items-center underline-offset-4 hover:text-hingula hover:underline"
                    >
                      {contact.email}
                    </a>
                  ) : (
                    <ConfirmedText
                      value={contact.email}
                      label="Studio email address"
                      as="span"
                    />
                  )}
                </dd>
              </div>
            )}

            {addressField && (
              <div className="py-4">
                <dt className="text-sm font-medium text-kala-muted">Address</dt>
                <dd className="mt-1.5 text-base text-kala leading-relaxed">
                  <ConfirmedText
                    value={contact.address}
                    label="Bhubaneswar studio address"
                    as="span"
                  />
                </dd>
              </div>
            )}

            {hoursField && (
              <div className="py-4">
                <dt className="text-sm font-medium text-kala-muted">Hours</dt>
                <dd className="mt-1.5 text-base text-kala leading-relaxed">
                  <ConfirmedText
                    value={contact.hours}
                    label="Studio visiting hours"
                    as="span"
                  />
                </dd>
              </div>
            )}
          </dl>

          {/* Map renders ONLY when exact coordinates are supplied in /content/site.ts */}
          {coords && (
            <div className="mt-8">
              <h3 className="font-display text-xl text-kala">Location map</h3>
              <div className="mt-3 border border-kala/25">
                <iframe
                  title={`Map showing ${siteConfig.brandName} in ${siteConfig.city}`}
                  src={`https://www.openstreetmap.org/export/embed.html?bbox=${coords.lng - 0.01},${coords.lat - 0.01},${coords.lng + 0.01},${coords.lat + 0.01}&layer=mapnik&marker=${coords.lat},${coords.lng}`}
                  className="h-64 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          )}
        </section>

        {/* Right 6 columns: Enquiry form that composes WhatsApp message */}
        <section
          aria-labelledby="enquiry-form-heading"
          className="lg:col-span-6 lg:col-start-7 border-t border-kala/20 pt-8"
        >
          <h2
            id="enquiry-form-heading"
            className="font-display text-2xl sm:text-3xl text-kala"
          >
            Compose a WhatsApp enquiry
          </h2>
          <p className="mt-3 max-w-[54ch] text-base text-kala-muted leading-relaxed">
            Tell us which saree, painting, or visiting time you have in mind.
            Submitting opens WhatsApp with your message ready to send.
          </p>

          <div className="mt-8">
            <ContactEnquiryForm />
          </div>
        </section>
      </div>
    </div>
  );
}
