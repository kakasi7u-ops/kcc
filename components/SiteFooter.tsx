import Link from 'next/link';
import PataBorderBand from './PataBorderBand';
import { siteConfig } from '@/content/site';
import { demoImageCredits } from '@/content/credits';
import { buildWhatsAppUrl } from '@/lib/content-helpers';

const FOOTER_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/collection', label: 'Collection' },
  { href: '/craft', label: 'The Craft' },
  { href: '/story', label: 'Our Story' },
  { href: '/journal', label: 'Journal' },
  { href: '/contact', label: 'Visit & contact' },
];

interface SiteFooterProps {
  ornamentStripUrl?: string | null;
}

export default function SiteFooter({ ornamentStripUrl = null }: SiteFooterProps) {
  const currentYear = new Date().getFullYear();
  const hasSocial = siteConfig.social.length > 0;

  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsappNumber,
    `Hello ${siteConfig.brandName}, I would like to enquire about your Patachitra sarees and paintings.`
  );

  return (
    <footer
      data-surface="dark"
      className="surface-dark bg-kala text-sankha pb-safe"
    >
      {/* Closing full-bleed three-band Patachitra border */}
      <PataBorderBand
        tone="dark"
        density="full"
        scannedStripUrl={ornamentStripUrl}
      />

      <div className="mx-auto max-w-[1392px] px-4 pt-14 pb-10 sm:px-6 sm:pt-18 lg:px-8 lg:pt-24 lg:pb-12">
        {/* Monumental oversized brand wordmark */}
        <div className="border-b border-sankha/20 pb-10 lg:pb-14">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <span
              className="font-odia text-2xl sm:text-3xl text-haritala"
              lang="or"
            >
              ପଟ୍ଟଚିତ୍ର
            </span>
            <span className="text-sm text-sankha/75">
              {siteConfig.city}, {siteConfig.state}
            </span>
          </div>

          <Link
            href="/"
            className="mt-5 block font-display text-[clamp(2.5rem,6.5vw,6rem)] leading-[0.95] tracking-tight text-sankha transition-colors hover:text-sankha/85"
          >
            {siteConfig.brandName}
          </Link>
        </div>

        {/* Navigation, studio visit & social columns */}
        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-8 lg:grid-cols-12 lg:gap-12">
          <div className="md:col-span-4 lg:col-span-4">
            <p className="max-w-[38ch] text-base leading-relaxed text-sankha/85">
              Hand-painted Patachitra sarees and paintings from{' '}
              {siteConfig.city}, {siteConfig.state}. Viewed in person or
              discussed directly with the studio.
            </p>
            <div className="mt-6">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center bg-hingula px-6 py-3 text-sm font-medium text-sankha transition-colors hover:bg-hingula-deep"
              >
                Enquire on WhatsApp
              </a>
            </div>
          </div>

          <div className="md:col-span-4 lg:col-span-3">
            <h2 className="font-display text-xl text-sankha">Pages</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-1">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-[38px] items-center text-base text-sankha/85 underline-offset-4 hover:text-sankha hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div
            className={`md:col-span-8 ${
              hasSocial ? 'lg:col-span-3' : 'lg:col-span-5'
            }`}
          >
            <h2 className="font-display text-xl text-sankha">
              Visit & enquiries
            </h2>
            <div className="mt-4 space-y-3 text-base text-sankha/85">
              {siteConfig.contact.address && (
                <p className="leading-relaxed">{siteConfig.contact.address}</p>
              )}
              {siteConfig.contact.hours && (
                <p className="text-sm text-sankha/75">
                  {siteConfig.contact.hours}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm">
                {siteConfig.contact.phoneHref && (
                  <a
                    href={`tel:${siteConfig.contact.phoneHref}`}
                    className="inline-flex min-h-[36px] items-center text-sankha/90 underline underline-offset-4 hover:text-sankha"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>
                )}
                {siteConfig.contact.email && (
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="inline-flex min-h-[36px] items-center text-sankha/90 underline underline-offset-4 hover:text-sankha"
                  >
                    {siteConfig.contact.email}
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Social column renders ONLY when social links are supplied */}
          {hasSocial && (
            <div className="md:col-span-4 lg:col-span-2">
              <h2 className="font-display text-xl text-sankha">Elsewhere</h2>
              <ul className="mt-4 space-y-2">
                {siteConfig.social.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center text-base text-sankha/85 underline-offset-4 hover:text-sankha hover:underline"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Reference image credits ledger (shown whenever /public/demo reference images are active) */}
        {demoImageCredits.length > 0 && (
          <section
            id="reference-credits"
            aria-labelledby="reference-credits-heading"
            className="mt-14 scroll-mt-24 border-t border-sankha/18 pt-8"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2
                id="reference-credits-heading"
                className="font-display text-lg text-sankha"
              >
                Reference image credits
              </h2>
              <p className="text-xs text-sankha/75">
                Preview photography only — every image in /public/demo is a
                reference image, not KCC work.
              </p>
            </div>

            <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-4 md:grid-cols-2 lg:grid-cols-4">
              {demoImageCredits.map((item) => (
                <li
                  key={item.id}
                  className="border-t border-sankha/12 pt-3 text-xs leading-relaxed text-sankha/75"
                >
                  <p className="font-medium text-sankha">{item.title}</p>
                  <p className="mt-1">{item.notice}</p>
                  <p className="mt-1">Author: {item.author}</p>
                  <p>License: {item.license}</p>
                  <p className="truncate text-sankha/60" title={item.source}>
                    Source: {item.source}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Bottom row: copyright left, exact unchanged attribution right */}
        <div className="mt-12 flex flex-col gap-3 border-t border-sankha/20 pt-6 text-sm text-sankha/85 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {siteConfig.brandName}
          </p>
          <p className="sm:text-right">{siteConfig.footerCredit}</p>
        </div>
      </div>
    </footer>
  );
}
