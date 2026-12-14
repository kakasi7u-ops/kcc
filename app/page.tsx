import Link from 'next/link';
import PataFrame from '@/components/PataFrame';
import ArtworkFrame from '@/components/ArtworkFrame';
import ConfirmedText from '@/components/ConfirmedText';
import EditorialPieceCard from '@/components/EditorialPieceCard';
import ReadASareeDemo from '@/components/ReadASareeDemo';
import { siteConfig } from '@/content/site';
import { sarees } from '@/content/sarees';
import { paintings } from '@/content/paintings';
import { craftIntro, traditionalPigments } from '@/content/craft';
import {
  buildWhatsAppUrl,
  resolveConfirmedText,
} from '@/lib/content-helpers';

export default function HomePage() {
  const heroSaree =
    sarees.find((s) => s.slug === siteConfig.heroPieceSlug) ?? sarees[0];
  const heroImage = heroSaree?.images[0] ?? {
    src: '',
    alt: 'Lead hand-painted Patachitra saree — photograph pending',
    role: 'full' as const,
    aspectRatio: '4 / 5',
  };

  const featuredSarees = sarees
    .filter((s) => s.featured !== false)
    .slice(0, 4)
    .map((s) => ({ ...s, kind: 'saree' as const }));

  const readSareePiece =
    sarees.find((s) => s.slug === siteConfig.featuredReadSareeSlug) ??
    sarees.find((s) => s.motifs && s.motifs.length > 0) ??
    sarees[0];

  const stripPaintings = paintings
    .slice(0, 3)
    .map((p) => ({ ...p, kind: 'painting' as const }));

  const heroIntroResolved = resolveConfirmedText(
    siteConfig.heroIntro,
    'Short studio introduction from Bhubaneswar'
  );
  const heroPieceTitle = heroSaree
    ? resolveConfirmedText(heroSaree.name, 'Hero piece title')
    : null;
  const addressResolved = resolveConfirmedText(
    siteConfig.contact.address,
    'Bhubaneswar studio address'
  );
  const hoursResolved = resolveConfirmedText(
    siteConfig.contact.hours,
    'Studio visiting hours'
  );

  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsappNumber,
    `Hello ${siteConfig.brandName}, I would like to enquire about visiting the studio or viewing your Patachitra sarees.`
  );

  return (
    <div>
      {/* 1. HERO: Asymmetric editorial split on sankha, border draws once on load, no slider */}
      <section className="mx-auto max-w-[1392px] px-4 pt-6 pb-16 sm:px-6 sm:pt-8 lg:px-8 lg:pt-8 lg:pb-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-10">
          {/* Left 6 columns: Odia accent top, headline & CTAs balanced inside first viewport */}
          <div className="flex flex-col justify-between lg:col-span-6 lg:py-2">
            <div className="flex items-baseline justify-between gap-4 border-b border-kala/15 pb-4">
              <span
                className="font-odia text-2xl sm:text-3xl text-hingula"
                lang="or"
              >
                ପଟ୍ଟଚିତ୍ର
              </span>
              <span className="text-sm text-kala-muted">
                {siteConfig.city}, {siteConfig.state}
              </span>
            </div>

            <div className="mt-10 lg:mt-auto lg:pt-12 lg:pb-4">
              <h1 className="font-display text-[length:var(--text-display)] leading-[1.08] tracking-tight text-kala">
                {siteConfig.heroHeadline}
              </h1>

              {heroIntroResolved && (
                <p
                  className={`mt-5 max-w-[48ch] text-base sm:text-lg leading-relaxed text-kala-muted ${
                    heroIntroResolved.isPending ? 'italic' : ''
                  }`}
                >
                  {heroIntroResolved.text}
                </p>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/collection"
                  className="inline-flex min-h-[48px] items-center justify-center bg-hingula px-6 py-3 text-base font-medium text-sankha transition-colors hover:bg-hingula-deep"
                >
                  Explore collection
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[48px] items-center justify-center border border-kala/35 px-6 py-3 text-base font-medium text-kala transition-colors hover:border-kala"
                >
                  Visit studio
                </Link>
              </div>
            </div>
          </div>

          {/* Right 6 columns: One artwork inside double-rule frame that draws once on load */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="w-full lg:max-w-[540px] lg:ml-auto">
              <PataFrame
                tone="dark"
                animateOnce
                notch={10}
                insetGap={6}
                className="bg-sankha p-3 sm:p-4"
              >
                <Link
                  href={heroSaree ? `/collection/${heroSaree.slug}` : '/collection'}
                  className="block focus-visible:outline-2"
                >
                  <ArtworkFrame
                    image={heroImage}
                    aspectRatio="5 / 6"
                    sizes="(max-width: 1024px) 100vw, 540px"
                    priority
                  />
                </Link>
              </PataFrame>

              {heroSaree && heroPieceTitle && (
                <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2 text-sm text-kala-muted">
                  <span className={heroPieceTitle.isPending ? 'italic' : ''}>
                    {heroPieceTitle.text}
                  </span>
                  <Link
                    href={`/collection/${heroSaree.slug}`}
                    className="text-kala underline underline-offset-4 hover:text-hingula"
                  >
                    Open piece story
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED SAREES: 3-4 pieces, asymmetric editorial composition (one large lead) */}
      {featuredSarees.length > 0 && (
        <section
          aria-labelledby="featured-sarees-heading"
          className="border-t border-kala/15 py-16 sm:py-20 lg:py-24"
        >
          <div className="mx-auto max-w-[1392px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2
                  id="featured-sarees-heading"
                  className="font-display text-[length:var(--text-h2)] leading-tight text-kala"
                >
                  Featured sarees
                </h2>
                <p className="mt-2 max-w-[54ch] text-base text-kala-muted">
                  Each saree opens into its own scroll of motifs, cloth details,
                  and care notes.
                </p>
              </div>
              <Link
                href="/collection"
                className="inline-flex min-h-[44px] items-center text-base font-medium text-hingula underline underline-offset-4 hover:text-kala"
              >
                View all sarees
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-y-12 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-16">
              {/* Lead large saree: cols 1-6 */}
              {featuredSarees[0] && (
                <EditorialPieceCard
                  piece={featuredSarees[0]}
                  aspectRatio="3 / 4"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="lg:col-span-6"
                />
              )}

              {/* Staggered right pair: cols 8-12 (col 7 intentional gutter) */}
              <div className="flex flex-col gap-12 lg:col-span-5 lg:col-start-8 lg:pt-8">
                {featuredSarees[1] && (
                  <EditorialPieceCard
                    piece={featuredSarees[1]}
                    aspectRatio="4 / 3"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                )}
                {featuredSarees[2] && (
                  <EditorialPieceCard
                    piece={featuredSarees[2]}
                    aspectRatio="3 / 4"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                )}
              </div>

              {/* Offset wide 4th saree: cols 3-10 */}
              {featuredSarees[3] && (
                <EditorialPieceCard
                  piece={featuredSarees[3]}
                  aspectRatio="16 / 10"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="lg:col-span-8 lg:col-start-3"
                />
              )}
            </div>
          </div>
        </section>
      )}

      {/* 3. READ A SAREE: Live interactive motif hotspot example on full-bleed hingula field */}
      {readSareePiece && <ReadASareeDemo saree={readSareePiece} />}

      {/* 4. THE CRAFT IN BRIEF: Full-bleed neela field with verified Odisha tradition facts */}
      <section
        aria-labelledby="craft-brief-heading"
        data-surface="dark"
        className="surface-dark bg-neela text-sankha py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1392px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="font-odia text-xl text-sankha/85" lang="or">
                {craftIntro.odiaAccent}
              </p>
              <h2
                id="craft-brief-heading"
                className="mt-3 font-display text-[length:var(--text-h2)] leading-tight text-sankha"
              >
                {craftIntro.headline}
              </h2>
              <p className="mt-5 max-w-[54ch] text-base sm:text-lg text-sankha/90 leading-relaxed">
                {craftIntro.lead}
              </p>
              <p className="mt-4 max-w-[54ch] text-base text-sankha/85 leading-relaxed">
                Traditional cloth patas use cotton coated with white stone
                powder and tamarind-seed gum; sarees are painted on cloth that
                must drape, such as tussar silk, rather than stiffened pata
                board.
              </p>
              <div className="mt-8">
                <Link
                  href="/craft"
                  className="inline-flex min-h-[48px] items-center justify-center border border-sankha/75 px-6 py-3 text-base font-medium text-sankha transition-colors hover:bg-sankha hover:text-kala"
                >
                  Explore the craft
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 lg:pt-6">
              <p className="text-sm text-sankha/85">
                Traditional colours of the Odisha Patachitra lineage
              </p>
              <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {traditionalPigments.map((pigment) => (
                  <div
                    key={pigment.name}
                    className="border border-sankha/25 bg-neela-deep p-4"
                  >
                    <div
                      aria-hidden="true"
                      className="h-16 w-full border border-sankha/25"
                      style={{ backgroundColor: pigment.swatchHex }}
                    />
                    <h3 className="mt-3 font-display text-lg text-sankha">
                      {pigment.name}
                    </h3>
                    <p className="mt-0.5 text-sm text-sankha/85">
                      {pigment.odiaTerm}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-sm text-sankha/80 max-w-[60ch]">
                Pigment notes above describe the Odisha tradition broadly. Check
                each individual piece’s story page for the colours confirmed for
                that work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PAINTINGS STRIP: Editorial strip on sankha */}
      {stripPaintings.length > 0 && (
        <section
          aria-labelledby="paintings-strip-heading"
          className="py-16 sm:py-20 lg:py-24"
        >
          <div className="mx-auto max-w-[1392px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2
                  id="paintings-strip-heading"
                  className="font-display text-[length:var(--text-h2)] leading-tight text-kala"
                >
                  Patachitra paintings
                </h2>
                <p className="mt-2 max-w-[54ch] text-base text-kala-muted">
                  Framed and scroll compositions alongside our saree collection.
                </p>
              </div>
              <Link
                href="/collection?tab=paintings"
                className="inline-flex min-h-[44px] items-center text-base font-medium text-hingula underline underline-offset-4 hover:text-kala"
              >
                View all paintings
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-8 lg:grid-cols-12">
              {stripPaintings[0] && (
                <EditorialPieceCard
                  piece={stripPaintings[0]}
                  aspectRatio="4 / 3"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="md:col-span-4 lg:col-span-5"
                />
              )}
              {stripPaintings[1] && (
                <EditorialPieceCard
                  piece={stripPaintings[1]}
                  aspectRatio="3 / 4"
                  sizes="(max-width: 1024px) 100vw, 25vw"
                  className="md:col-span-4 lg:col-span-3"
                />
              )}
              {stripPaintings[2] && (
                <EditorialPieceCard
                  piece={stripPaintings[2]}
                  aspectRatio="4 / 3"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="md:col-span-8 lg:col-span-4 lg:self-end"
                />
              )}
            </div>
          </div>
        </section>
      )}

      {/* 6. VISIT THE STUDIO: Hours, Bhubaneswar address, and WhatsApp */}
      <section
        aria-labelledby="visit-studio-heading"
        className="border-t border-kala/15 py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1392px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <h2
                id="visit-studio-heading"
                className="font-display text-[length:var(--text-h2)] leading-tight text-kala"
              >
                Visit the studio in {siteConfig.city}
              </h2>
              <p className="mt-4 max-w-[48ch] text-base sm:text-lg text-kala-muted leading-relaxed">
                See the cloth, drape, and brushwork in person, or message us on
                WhatsApp to ask about any saree or painting before you visit.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center bg-hingula px-6 py-3 text-base font-medium text-sankha transition-colors hover:bg-hingula-deep"
                >
                  Message on WhatsApp
                </a>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[48px] items-center justify-center border border-kala/35 px-6 py-3 text-base font-medium text-kala transition-colors hover:border-kala"
                >
                  Hours and directions
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 lg:col-start-7 border-t border-kala/20 lg:border-t-0 lg:border-l lg:pl-10 pt-8 lg:pt-0">
              <dl className="divide-y divide-kala/15">
                {addressResolved && (
                  <div className="py-4 first:pt-0">
                    <dt className="text-sm font-medium text-kala-muted">
                      Address
                    </dt>
                    <dd className="mt-1 text-base text-kala">
                      <ConfirmedText
                        value={siteConfig.contact.address}
                        label="Bhubaneswar studio address"
                        as="span"
                      />
                    </dd>
                  </div>
                )}

                {hoursResolved && (
                  <div className="py-4">
                    <dt className="text-sm font-medium text-kala-muted">
                      Visiting hours
                    </dt>
                    <dd className="mt-1 text-base text-kala">
                      <ConfirmedText
                        value={siteConfig.contact.hours}
                        label="Studio hours"
                        as="span"
                      />
                    </dd>
                  </div>
                )}

                <div className="py-4 last:pb-0">
                  <dt className="text-sm font-medium text-kala-muted">
                    Appointments & enquiries
                  </dt>
                  <dd className="mt-1 text-base text-kala">
                    No online checkout — every piece is discussed directly by
                    message, call, or in-person viewing in {siteConfig.city}.
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
