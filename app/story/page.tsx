import type { Metadata } from 'next';
import Link from 'next/link';
import ArtworkFrame from '@/components/ArtworkFrame';
import ConfirmedText from '@/components/ConfirmedText';
import { siteConfig } from '@/content/site';
import { storyIntro, storySections } from '@/content/story';
import { resolveConfirmedText } from '@/lib/content-helpers';

export const metadata: Metadata = {
  title: 'Our Story',
  description: `About ${siteConfig.brandName} in ${siteConfig.city}, ${siteConfig.state}.`,
};

export default function StoryPage() {
  const standfirstResolved = resolveConfirmedText(
    storyIntro.standfirst,
    'Opening note about KCC – Kalinga Craft and Cousin in Bhubaneswar'
  );

  const visibleSections = storySections.filter(
    (section) =>
      resolveConfirmedText(section.body, `${section.heading} copy`) !== null
  );

  return (
    <div className="mx-auto max-w-[1392px] px-4 pt-8 pb-20 sm:px-6 sm:pt-12 lg:px-8 lg:pt-14 lg:pb-28">
      {/* 1. Editorial Essay Header + Wide Architectural Studio Plate (distinct from Home & Craft) */}
      <header className="grid grid-cols-1 gap-6 border-b border-kala/20 pb-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-6">
          <h1 className="font-display text-[length:var(--text-h1-inner)] leading-[1.08] text-kala">
            {storyIntro.headline}
          </h1>
        </div>
        <div className="lg:col-span-6 lg:text-right">
          <p className="text-base text-kala-muted">
            {siteConfig.brandName} · {siteConfig.city}, {siteConfig.state}
          </p>
        </div>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-10 lg:col-start-2">
          <ArtworkFrame
            image={storyIntro.studioPlate}
            aspectRatio="16 / 9"
            sizes="(max-width: 1024px) 100vw, 1140px"
            priority
          />
          {standfirstResolved && (
            <div className="mt-8 max-w-[62ch]">
              <ConfirmedText
                value={storyIntro.standfirst}
                label="Opening note about KCC – Kalinga Craft and Cousin in Bhubaneswar"
                className="font-display text-xl sm:text-2xl leading-snug text-kala"
              />
            </div>
          )}
        </div>
      </div>

      {/* 2. Margin-heading / Essay-column composition (4-col margin + 8-col narrative & varied plates) */}
      {visibleSections.length > 0 ? (
        <div className="mt-16 divide-y divide-kala/20 border-t border-kala/20">
          {visibleSections.map((section, idx) => (
            <section
              key={section.id}
              aria-labelledby={`story-${section.id}`}
              className="grid grid-cols-1 gap-8 py-12 sm:py-16 lg:grid-cols-12 lg:items-start lg:gap-10"
            >
              <div className="lg:sticky lg:top-28 lg:col-span-4">
                <h2
                  id={`story-${section.id}`}
                  className="font-display text-2xl sm:text-3xl leading-snug text-kala"
                >
                  {section.heading}
                </h2>
              </div>

              <div className="lg:col-span-8 space-y-8">
                <ConfirmedText
                  value={section.body}
                  label={`${section.heading} — add verified text in /content/story.ts`}
                  className="prose-measure text-base sm:text-lg leading-relaxed text-kala/90"
                />

                {section.image && (
                  <div
                    className={
                      idx === 1
                        ? 'max-w-[440px]'
                        : idx === 0
                          ? 'max-w-[680px]'
                          : 'w-full'
                    }
                  >
                    <ArtworkFrame
                      image={section.image}
                      aspectRatio={section.image.aspectRatio ?? '4 / 3'}
                      sizes="(max-width: 1024px) 100vw, 60vw"
                    />
                  </div>
                )}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="mt-14 border-t border-kala/20 pt-10 max-w-[62ch]">
          <p className="text-base sm:text-lg leading-relaxed text-kala-muted">
            {siteConfig.brandName} is based in {siteConfig.city},{' '}
            {siteConfig.state}, offering hand-painted Patachitra sarees and
            paintings by direct enquiry and studio visit.
          </p>
        </div>
      )}

      {/* Closing invitation */}
      <section className="mt-12 border-t border-kala/20 pt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7">
          <h2 className="font-display text-2xl sm:text-3xl text-kala">
            See the cloth in {siteConfig.city}
          </h2>
          <p className="mt-2 max-w-[54ch] text-base text-kala-muted">
            Visit the studio in person or message on WhatsApp to ask about any
            piece in the collection.
          </p>
        </div>
        <div className="lg:col-span-5 flex flex-wrap gap-4 lg:justify-end">
          <Link
            href="/contact"
            className="inline-flex min-h-[48px] items-center justify-center bg-hingula px-6 py-3 text-base font-medium text-sankha transition-colors hover:bg-hingula-deep"
          >
            Visit and contact
          </Link>
          <Link
            href="/collection"
            className="inline-flex min-h-[48px] items-center justify-center border border-kala/35 px-6 py-3 text-base font-medium text-kala transition-colors hover:border-kala"
          >
            View the collection
          </Link>
        </div>
      </section>
    </div>
  );
}
