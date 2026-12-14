import Link from 'next/link';
import Image from 'next/image';
import HomeHero from '@/components/HomeHero';
import LookCloserSection from '@/components/LookCloserSection';
import SareesPortraitRail from '@/components/SareesPortraitRail';
import PataBorderBand from '@/components/PataBorderBand';
import ArtworkFrame from '@/components/ArtworkFrame';
import { siteConfig } from '@/content/site';
import { sarees } from '@/content/sarees';
import { paintings } from '@/content/paintings';
import {
  craftIntro,
  craftProcessSteps,
  handsShowcasePhoto,
} from '@/content/craft';
import { buildWhatsAppUrl } from '@/lib/content-helpers';
import { getScannedOrnamentAssets } from '@/lib/ornament-server';

export default function HomePage() {
  const ornaments = getScannedOrnamentAssets();

  const heroSaree =
    sarees.find((s) => s.slug === siteConfig.heroPieceSlug) ?? sarees[0];
  const heroImage = heroSaree?.images[0] ?? {
    src: '/demo/hero-patachitra-saree.jpg',
    alt: 'Reference hand-painted Patachitra saree',
    role: 'full' as const,
    aspectRatio: '3 / 4',
    isReferenceDemo: true,
  };

  const featuredSarees = sarees.filter((s) => s.featured !== false).slice(0, 4);
  const wallPaintings = paintings.slice(0, 3);

  const whatsappUrl = buildWhatsAppUrl(
    siteConfig.contact.whatsappNumber,
    `Hello ${siteConfig.brandName}, I would like to enquire about visiting the studio or viewing your Patachitra sarees and paintings.`
  );

  return (
    <div>
      {/* 1. HERO (100svh, sankha grain): Framed saree, overlapping monumental Eczar headline, border draws once, image settles 1.06 -> 1 */}
      <HomeHero
        headline={siteConfig.heroHeadline}
        intro={siteConfig.heroIntro}
        city={siteConfig.city}
        state={siteConfig.state}
        heroSlug={heroSaree?.slug ?? 'saree-sample-01'}
        heroTitle={heroSaree?.name ?? 'Featured Patachitra Saree'}
        heroImage={heroImage}
        ornamentStripUrl={ornaments.horizontalStripUrl}
      />

      {/* Section transition: three-band Patachitra border into kala darkroom */}
      <PataBorderBand
        tone="dark"
        density="full"
        scannedStripUrl={ornaments.horizontalStripUrl}
      />

      {/* 2. LOOK CLOSER (Signature 2, full-bleed kala): Sticky pinned painting moving across face, border, and brushwork */}
      <LookCloserSection />

      {/* Section transition: three-band Patachitra border back to sankha cloth grain */}
      <PataBorderBand
        tone="light"
        density="full"
        scannedStripUrl={ornaments.horizontalStripUrl}
      />

      {/* 3. SAREES (sankha grain): Large portrait rail — scroll-driven horizontal on desktop, snap swipe on mobile */}
      <SareesPortraitRail sarees={featuredSarees} />

      {/* 4. THE HANDS (full-bleed kala split): Edge-to-edge studio brushwork photograph beside the ordered making process */}
      <section
        aria-labelledby="the-hands-heading"
        data-surface="dark"
        className="surface-dark bg-kala text-sankha"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left 6 columns: Full-bleed studio brushwork study (never captioned as KCC's artisan) */}
          <div className="relative min-h-[440px] sm:min-h-[540px] lg:col-span-6 lg:min-h-[820px]">
            <div className="lg:sticky lg:top-0 h-full min-h-[440px] sm:min-h-[540px] lg:h-[100svh] w-full overflow-hidden bg-kala-soft">
              <div className="relative h-full min-h-[440px] sm:min-h-[540px] lg:min-h-0 w-full">
                <Image
                  src={handsShowcasePhoto.src}
                  alt={handsShowcasePhoto.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-kala/85 to-transparent"
                />
                <p className="absolute bottom-4 left-4 right-4 text-xs text-sankha/90">
                  {handsShowcasePhoto.caption}
                </p>
              </div>
            </div>
          </div>

          {/* Right 6 columns: Ordered Patachitra making sequence */}
          <div className="flex flex-col justify-center px-5 py-16 sm:px-10 sm:py-20 lg:col-span-6 lg:px-14 xl:px-20 lg:py-24">
            <span
              className="font-odia text-2xl text-haritala"
              lang="or"
            >
              {craftIntro.odiaAccent}
            </span>
            <h2
              id="the-hands-heading"
              className="mt-3 font-display text-[length:var(--text-display-section)] leading-[0.96] tracking-[-0.02em] text-sankha"
            >
              The hands and the sequence
            </h2>
            <p className="mt-5 max-w-[52ch] text-base sm:text-lg leading-relaxed text-sankha/85">
              {craftIntro.lead}
            </p>
            <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-sankha/70">
              {craftIntro.silkDistinctionNote}
            </p>

            {/* Real making sequence (01–05 permitted strictly for the craft sequence) */}
            <ol className="mt-10 divide-y divide-sankha/18 border-t border-b border-sankha/18">
              {craftProcessSteps.map((step) => (
                <li
                  key={step.number}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                >
                  <span className="font-display text-lg tabular-nums text-haritala sm:col-span-2">
                    {step.number}
                  </span>
                  <div className="sm:col-span-10">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl sm:text-2xl text-sankha">
                        {step.title}
                      </h3>
                      <span className="text-xs text-sankha/65">
                        {step.mediumNote}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-sankha/80">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-8">
              <Link
                href="/craft"
                className="inline-flex min-h-[48px] items-center justify-center border border-sankha/70 px-7 py-3 text-base font-medium text-sankha transition-colors hover:bg-sankha hover:text-kala"
              >
                Read the craft monograph
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section transition: three-band Patachitra border into Paintings gallery wall */}
      <PataBorderBand
        tone="light"
        density="full"
        scannedStripUrl={ornaments.horizontalStripUrl}
      />

      {/* 5. PAINTINGS (sankha grain): Curated museum gallery wall with mixed frame sizes */}
      <section
        aria-labelledby="paintings-wall-heading"
        className="surface-sankha-grain py-20 sm:py-24 lg:py-32"
      >
        <div className="mx-auto max-w-[1392px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end border-b border-kala/18 pb-8">
            <div className="lg:col-span-8">
              <h2
                id="paintings-wall-heading"
                className="font-display text-[length:var(--text-display-section)] leading-[0.96] tracking-[-0.02em] text-kala"
              >
                Paintings for the wall
              </h2>
            </div>
            <div className="lg:col-span-4 lg:text-right">
              <p className="text-base text-kala-muted lg:ml-auto lg:max-w-[34ch]">
                Horizontal cloth patas, vertical scrolls, and intimate motif
                studies hung side by side.
              </p>
              <Link
                href="/collection?tab=paintings"
                className="mt-3 inline-flex min-h-[44px] items-center text-base font-medium text-hingula underline underline-offset-4 transition-colors hover:text-kala"
              >
                View all paintings
              </Link>
            </div>
          </div>

          {/* Asymmetric salon hang — mixed aspect ratios & deliberate vertical offsets */}
          <div className="mt-14 grid grid-cols-1 gap-y-14 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-0">
            {/* Large horizontal centerpiece: cols 1-7 */}
            {wallPaintings[0] && (
              <article className="group lg:col-span-7">
                <Link
                  href={`/collection/${wallPaintings[0].slug}`}
                  className="block focus-visible:outline-2"
                >
                  <div className="border border-kala/20 bg-sankha p-3 sm:p-4">
                    <ArtworkFrame
                      image={wallPaintings[0].images[0]}
                      aspectRatio="16 / 10"
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="border-0"
                      imageClassName="transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl sm:text-3xl text-kala transition-colors group-hover:text-hingula">
                      {wallPaintings[0].name}
                    </h3>
                    {wallPaintings[0].surface && (
                      <span className="text-sm text-kala-muted">
                        {wallPaintings[0].surface}
                      </span>
                    )}
                  </div>
                </Link>
              </article>
            )}

            {/* Tall vertical scroll hung lower on right: cols 9-12 */}
            {wallPaintings[1] && (
              <article className="group lg:col-span-4 lg:col-start-9 lg:mt-24">
                <Link
                  href={`/collection/${wallPaintings[1].slug}`}
                  className="block focus-visible:outline-2"
                >
                  <div className="border border-kala/20 bg-sankha p-3">
                    <ArtworkFrame
                      image={wallPaintings[1].images[0]}
                      aspectRatio="3 / 4"
                      sizes="(max-width: 1024px) 100vw, 32vw"
                      className="border-0"
                      imageClassName="transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-2xl text-kala transition-colors group-hover:text-hingula">
                    {wallPaintings[1].name}
                  </h3>
                  {wallPaintings[1].surface && (
                    <p className="mt-1 text-sm text-kala-muted">
                      {wallPaintings[1].surface}
                    </p>
                  )}
                </Link>
              </article>
            )}

            {/* Intimate square study tucked below-left: cols 3-6, paired with curatorial note */}
            {wallPaintings[2] && (
              <article className="group lg:col-span-4 lg:col-start-3 lg:-mt-20">
                <Link
                  href={`/collection/${wallPaintings[2].slug}`}
                  className="block focus-visible:outline-2"
                >
                  <div className="border border-kala/20 bg-sankha p-3">
                    <ArtworkFrame
                      image={wallPaintings[2].images[0]}
                      aspectRatio="1 / 1"
                      sizes="(max-width: 1024px) 100vw, 32vw"
                      className="border-0"
                      imageClassName="transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-2xl text-kala transition-colors group-hover:text-hingula">
                    {wallPaintings[2].name}
                  </h3>
                  {wallPaintings[2].surface && (
                    <p className="mt-1 text-sm text-kala-muted">
                      {wallPaintings[2].surface}
                    </p>
                  )}
                </Link>
              </article>
            )}

            {/* Quiet curatorial gallery note balancing the lower right */}
            <div className="lg:col-span-4 lg:col-start-9 lg:mt-16 flex flex-col justify-end border-t border-kala/20 pt-6">
              <p className="text-base leading-relaxed text-kala-muted">
                Every painting is discussed directly with the studio so you can
                confirm exact cloth preparation, framing guidance, and scale
                before acquisition.
              </p>
              <Link
                href="/collection?tab=paintings"
                className="mt-4 inline-flex min-h-[44px] items-center text-base font-medium text-kala underline underline-offset-4 transition-colors hover:text-hingula"
              >
                Explore the paintings archive
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section transition: three-band Patachitra border into hingula Visit field */}
      <PataBorderBand
        tone="hingula"
        density="full"
        scannedStripUrl={ornaments.horizontalStripUrl}
      />

      {/* 6. VISIT (full-bleed hingula field): Address, hours, and WhatsApp */}
      <section
        aria-labelledby="visit-studio-heading"
        data-surface="dark"
        className="surface-dark bg-hingula py-20 sm:py-24 lg:py-32 text-sankha"
      >
        <div className="mx-auto max-w-[1392px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <span className="text-sm text-sankha/80">
                {siteConfig.city}, {siteConfig.state}
              </span>
              <h2
                id="visit-studio-heading"
                className="mt-3 font-display text-[length:var(--text-display-section)] leading-[0.96] tracking-[-0.02em] text-sankha"
              >
                Visit the studio in person
              </h2>
              <p className="mt-6 max-w-[50ch] text-base sm:text-lg leading-relaxed text-sankha/90">
                {siteConfig.studioNote}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] items-center justify-center bg-sankha px-7 py-3.5 text-base font-medium text-kala transition-colors hover:bg-sankha-deep"
                >
                  Message on WhatsApp
                </a>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[52px] items-center justify-center border border-sankha/70 px-7 py-3.5 text-base font-medium text-sankha transition-colors hover:bg-sankha hover:text-kala"
                >
                  Hours and enquiry form
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 border-t border-sankha/25 pt-8 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0">
              <dl className="divide-y divide-sankha/20">
                {siteConfig.contact.address && (
                  <div className="py-5 first:pt-0">
                    <dt className="text-sm font-medium text-haritala">
                      Address
                    </dt>
                    <dd className="mt-1.5 text-base leading-relaxed text-sankha">
                      {siteConfig.contact.address}
                    </dd>
                  </div>
                )}

                {siteConfig.contact.hours && (
                  <div className="py-5">
                    <dt className="text-sm font-medium text-haritala">
                      Visiting hours
                    </dt>
                    <dd className="mt-1.5 text-base leading-relaxed text-sankha">
                      {siteConfig.contact.hours}
                    </dd>
                  </div>
                )}

                <div className="py-5 last:pb-0">
                  <dt className="text-sm font-medium text-haritala">
                    Direct studio enquiry
                  </dt>
                  <dd className="mt-1.5 text-base leading-relaxed text-sankha/90">
                    Ask for additional daylight photographs, confirm available
                    pieces, or schedule a private viewing in {siteConfig.city}.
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
