import type { Metadata } from 'next';
import Link from 'next/link';
import ArtworkFrame from '@/components/ArtworkFrame';
import ConfirmedText from '@/components/ConfirmedText';
import {
  craftIntro,
  craftProcessSteps,
  raghurajpurContext,
  traditionalPigments,
} from '@/content/craft';
import { resolveConfirmedText } from '@/lib/content-helpers';

export const metadata: Metadata = {
  title: 'The Craft',
  description:
    'How Patachitra is painted in Odisha — traditional pigments, making sequence, and the lineage of Puri and Raghurajpur.',
};

export default function CraftPage() {
  const kccRelationResolved = resolveConfirmedText(
    raghurajpurContext.kccRelationSlot,
    'KCC’s verified connection with artisans or craft clusters'
  );

  return (
    <div>
      {/* 1. Full-bleed neela monograph opening (distinct from Home's sankha hero) */}
      <section
        data-surface="dark"
        className="surface-dark bg-neela text-sankha py-14 sm:py-16 lg:py-22"
      >
        <div className="mx-auto max-w-[1392px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-odia text-2xl sm:text-3xl text-sankha/85" lang="or">
                {craftIntro.odiaAccent}
              </p>
              <h1 className="mt-3 font-display text-[length:var(--text-h1-inner)] leading-[1.08] text-sankha">
                {craftIntro.headline}
              </h1>
              <p className="mt-5 prose-measure text-base sm:text-lg leading-relaxed text-sankha/90">
                {craftIntro.lead}
              </p>
            </div>

            {/* Ground comparison ledger: cloth patta vs tussar silk & palm leaf */}
            <div className="lg:col-span-5 border-t border-sankha/25 pt-6 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
              <p className="text-sm font-medium text-sankha/80">
                Two different surfaces
              </p>
              <dl className="mt-4 space-y-4">
                <div>
                  <dt className="font-display text-lg text-sankha">
                    Traditional cloth patta
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-sankha/85">
                    Cotton cloth coated with white stone powder and tamarind-seed
                    gum, then burnished into a firm canvas for paintings.
                  </dd>
                </div>
                <div className="border-t border-sankha/20 pt-4">
                  <dt className="font-display text-lg text-sankha">
                    Tussar silk sarees & palm leaf
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-sankha/85">
                    Patachitra is also painted on tussar silk and palm leaf. Silk
                    sarees are not coated with stiff patta gum so the cloth keeps
                    its drape.
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Making Process: Sticky left sequence rail + ordered studio ledger */}
      <section
        aria-labelledby="making-process-heading"
        className="mx-auto max-w-[1392px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Sticky left index rail on desktop */}
          <aside className="lg:sticky lg:top-28 lg:col-span-3">
            <h2
              id="making-process-heading"
              className="font-display text-[length:var(--text-h2)] leading-tight text-kala"
            >
              The making sequence
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-kala-muted">
              {craftIntro.silkDistinctionNote}
            </p>

            <nav
              aria-label="Making process steps"
              className="mt-8 hidden lg:block border-t border-kala/20 pt-4"
            >
              <ol className="space-y-2.5 text-sm">
                {craftProcessSteps.map((step) => (
                  <li key={`nav-${step.number}`}>
                    <a
                      href={`#step-${step.number}`}
                      className="flex items-baseline gap-3 py-1 text-kala-muted hover:text-hingula transition-colors"
                    >
                      <span className="tabular-nums font-medium text-hingula">
                        {step.number}
                      </span>
                      <span>{step.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          {/* Right 9 columns: Ordered making sequence */}
          <ol className="lg:col-span-9 divide-y divide-kala/20 border-t border-b border-kala/20">
            {craftProcessSteps.map((step) => {
              const descResolved = resolveConfirmedText(
                step.description,
                `Step ${step.number} description`
              );
              const mediumResolved = resolveConfirmedText(
                step.mediumNote,
                `Step ${step.number} medium note`
              );

              return (
                <li
                  key={step.number}
                  id={`step-${step.number}`}
                  className="scroll-mt-28 grid grid-cols-1 gap-8 py-10 sm:py-12 lg:grid-cols-9 lg:items-start"
                >
                  <div className="lg:col-span-5">
                    <div className="flex items-baseline gap-4">
                      <span className="font-display text-3xl sm:text-4xl tabular-nums text-hingula">
                        {step.number}
                      </span>
                      <h3 className="font-display text-2xl sm:text-3xl leading-snug text-kala">
                        {step.title}
                      </h3>
                    </div>

                    {mediumResolved && (
                      <p className="mt-3 inline-block bg-patra px-2.5 py-0.5 text-xs font-medium text-sankha">
                        {mediumResolved.text}
                      </p>
                    )}

                    {descResolved && (
                      <p
                        className={`mt-4 prose-measure text-base sm:text-lg leading-relaxed ${
                          descResolved.isPending
                            ? 'italic text-kala-muted'
                            : 'text-kala/90'
                        }`}
                      >
                        {descResolved.text}
                      </p>
                    )}
                  </div>

                  <div className="lg:col-span-4">
                    <ArtworkFrame
                      image={step.image}
                      aspectRatio="4 / 3"
                      sizes="(max-width: 1024px) 100vw, 32vw"
                    />
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 3. Traditional Pigment Specimen Ledger on sankha-deep (distinct from Home's neela band) */}
      <section
        aria-labelledby="pigments-heading"
        className="border-t border-b border-kala/20 bg-sankha-deep py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1392px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2
                id="pigments-heading"
                className="font-display text-[length:var(--text-h2)] leading-tight text-kala"
              >
                Traditional colours of the tradition
              </h2>
              <p className="mt-4 text-base text-kala-muted leading-relaxed">
                Odisha Patachitra is historically known for conch-shell white,
                lamp-soot black, hingula red, and haritala yellow. These notes
                describe the broader tradition—never assume a specific piece uses
                natural pigments unless its own story page confirms it.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-kala/20 border-t border-b border-kala/20">
              {traditionalPigments.map((pigment) => (
                <div
                  key={pigment.name}
                  className="grid grid-cols-1 gap-4 py-6 sm:grid-cols-12 sm:items-center"
                >
                  <div className="sm:col-span-2">
                    <div
                      aria-hidden="true"
                      className="h-14 w-14 border border-kala/30"
                      style={{ backgroundColor: pigment.swatchHex }}
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <h3 className="font-display text-2xl text-kala">
                      {pigment.name}
                    </h3>
                    <p className="text-sm text-kala-muted">{pigment.odiaTerm}</p>
                  </div>
                  <p className="sm:col-span-6 text-base text-kala/90 leading-relaxed">
                    {pigment.traditionalSource}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Puri & Raghurajpur Context */}
      <section
        aria-labelledby="raghurajpur-heading"
        className="mx-auto max-w-[1392px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2
              id="raghurajpur-heading"
              className="font-display text-[length:var(--text-h2)] leading-tight text-kala"
            >
              {raghurajpurContext.heading}
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5">
            {raghurajpurContext.paragraphs.map((para, idx) => (
              <p
                key={idx}
                className="prose-measure text-base sm:text-lg leading-relaxed text-kala/90"
              >
                {para}
              </p>
            ))}

            {kccRelationResolved && (
              <div className="border-t border-kala/20 pt-5">
                <ConfirmedText
                  value={raghurajpurContext.kccRelationSlot}
                  label="KCC’s verified connection with artisans or craft clusters"
                  className="prose-measure text-base leading-relaxed text-kala-muted"
                />
              </div>
            )}

            <div className="pt-4 flex flex-wrap gap-4">
              <Link
                href="/collection"
                className="inline-flex min-h-[48px] items-center justify-center bg-hingula px-6 py-3 text-base font-medium text-sankha transition-colors hover:bg-hingula-deep"
              >
                Explore the collection
              </Link>
              <Link
                href="/story"
                className="inline-flex min-h-[48px] items-center justify-center border border-kala/35 px-6 py-3 text-base font-medium text-kala transition-colors hover:border-kala"
              >
                Read our story
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
