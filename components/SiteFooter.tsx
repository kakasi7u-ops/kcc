import Link from 'next/link';
import PataFrame from './PataFrame';
import ConfirmedText from './ConfirmedText';
import { siteConfig } from '@/content/site';
import { buildWhatsAppUrl, resolveConfirmedText } from '@/lib/content-helpers';

const FOOTER_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/collection', label: 'Collection' },
  { href: '/craft', label: 'The Craft' },
  { href: '/story', label: 'Our Story' },
  { href: '/journal', label: 'Journal' },
  { href: '/contact', label: 'Visit & contact' },
];

export default function SiteFooter() {
  const currentYear = new Date().getFullYear();
  const hasSocial = siteConfig.social.length > 0;

  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsappNumber,
    `Hello ${siteConfig.brandName}, I would like to enquire about your Patachitra sarees and paintings.`
  );

  const addressField = resolveConfirmedText(
    siteConfig.contact.address,
    'Bhubaneswar studio address'
  );
  const hoursField = resolveConfirmedText(
    siteConfig.contact.hours,
    'Studio hours'
  );
  const phoneField = resolveConfirmedText(
    siteConfig.contact.phoneDisplay,
    'Studio phone number'
  );
  const emailField = resolveConfirmedText(
    siteConfig.contact.email,
    'Studio email'
  );

  return (
    <footer
      data-surface="dark"
      className="surface-dark bg-hingula text-sankha px-4 py-10 sm:px-6 lg:px-8 lg:py-14 pb-safe"
    >
      <div className="mx-auto max-w-[1392px]">
        <PataFrame
          tone="light"
          notch={10}
          insetGap={6}
          className="px-6 py-10 sm:px-10 sm:py-12 lg:px-14 lg:py-14"
        >
          <div
            className={`grid grid-cols-1 gap-10 md:grid-cols-8 ${
              hasSocial ? 'lg:grid-cols-12' : 'lg:grid-cols-12'
            }`}
          >
            {/* Brand column */}
            <div className="md:col-span-4 lg:col-span-5">
              <Link
                href="/"
                className="font-display text-2xl sm:text-3xl font-medium text-sankha"
              >
                {siteConfig.brandName}
              </Link>
              <p className="mt-3 max-w-[42ch] text-base text-sankha/90 leading-relaxed">
                Hand-painted Patachitra sarees and paintings in{' '}
                {siteConfig.city}, {siteConfig.state}.
              </p>
              <p className="mt-4 font-odia text-lg text-sankha/85" lang="or">
                ପଟ୍ଟଚିତ୍ର
              </p>
            </div>

            {/* Page links */}
            <div className="md:col-span-4 lg:col-span-3">
              <h2 className="font-display text-lg text-sankha">Pages</h2>
              <ul className="mt-4 space-y-2.5">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-[36px] items-center text-base text-sankha/90 hover:text-sankha underline-offset-4 hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact column */}
            <div
              className={`md:col-span-8 ${
                hasSocial ? 'lg:col-span-2' : 'lg:col-span-4'
              }`}
            >
              <h2 className="font-display text-lg text-sankha">
                Visit & enquiries
              </h2>
              <div className="mt-4 space-y-3 text-base text-sankha/90">
                {addressField && (
                  <ConfirmedText
                    value={siteConfig.contact.address}
                    label="Bhubaneswar studio address"
                    className="leading-relaxed"
                  />
                )}
                {hoursField && (
                  <ConfirmedText
                    value={siteConfig.contact.hours}
                    label="Studio hours"
                    className="text-sm text-sankha/85"
                  />
                )}
                <div className="flex flex-col items-start gap-2 pt-1">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center border border-sankha/70 px-4 py-2 text-sm font-medium text-sankha hover:bg-sankha hover:text-kala transition-colors"
                  >
                    Enquire on WhatsApp
                  </a>
                  {siteConfig.contact.phoneHref ? (
                    <a
                      href={`tel:${siteConfig.contact.phoneHref}`}
                      className="inline-flex min-h-[36px] items-center text-sm text-sankha/90 underline-offset-4 hover:underline"
                    >
                      {siteConfig.contact.phoneDisplay}
                    </a>
                  ) : (
                    phoneField && (
                      <span className="text-sm italic text-sankha/80">
                        {phoneField.text}
                      </span>
                    )
                  )}
                  {siteConfig.contact.email ? (
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="inline-flex min-h-[36px] items-center text-sm text-sankha/90 underline-offset-4 hover:underline"
                    >
                      {siteConfig.contact.email}
                    </a>
                  ) : (
                    emailField && (
                      <span className="text-sm italic text-sankha/80">
                        {emailField.text}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Social column renders ONLY when social links are supplied */}
            {hasSocial && (
              <div className="md:col-span-4 lg:col-span-2">
                <h2 className="font-display text-lg text-sankha">Elsewhere</h2>
                <ul className="mt-4 space-y-2.5">
                  {siteConfig.social.map((item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[36px] items-center text-base text-sankha/90 underline-offset-4 hover:underline"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Bottom row: copyright left, exact attribution right */}
          <div className="mt-12 flex flex-col gap-3 border-t border-sankha/25 pt-6 text-sm text-sankha/90 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {currentYear} {siteConfig.brandName}
            </p>
            <p className="sm:text-right">{siteConfig.footerCredit}</p>
          </div>
        </PataFrame>
      </div>
    </footer>
  );
}
