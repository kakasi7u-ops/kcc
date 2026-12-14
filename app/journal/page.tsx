import type { Metadata } from 'next';
import Link from 'next/link';
import ArtworkFrame from '@/components/ArtworkFrame';
import { journalEntries } from '@/content/journal';
import { siteConfig } from '@/content/site';

export const metadata: Metadata = {
  title: 'Journal',
  description: `Notes on Patachitra sarees, cloth, and paintings from ${siteConfig.brandName}.`,
};

export default function JournalPage() {
  return (
    <div>
      {/* Neela editorial header band */}
      <section
        data-surface="dark"
        className="surface-dark bg-neela text-sankha py-14 sm:py-16 lg:py-20"
      >
        <div className="mx-auto max-w-[1392px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-[64ch]">
            <h1 className="font-display text-[length:var(--text-h1-inner)] leading-[1.1] text-sankha">
              Journal
            </h1>
            <p className="mt-4 text-base sm:text-lg text-sankha/90 leading-relaxed">
              Notes from {siteConfig.city} on motifs, sarees, cloth care, and
              the Patachitra tradition — published only as we write them.
            </p>
          </div>
        </div>
      </section>

      {/* Journal list or calm editorial empty state (zero invented posts) */}
      <section className="mx-auto max-w-[1392px] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        {journalEntries.length === 0 ? (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 border-t border-kala/25 pt-8">
              <h2 className="font-display text-2xl sm:text-3xl leading-snug text-kala">
                The first notes are being prepared
              </h2>
              <p className="mt-4 prose-measure text-base sm:text-lg leading-relaxed text-kala-muted">
                No articles have been published here yet. Rather than filling
                this archive with placeholder essays, entries will appear as{' '}
                {siteConfig.brandName} documents verified pieces, care notes,
                and studio conversations.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/collection"
                  className="inline-flex min-h-[48px] items-center justify-center bg-hingula px-6 py-3 text-base font-medium text-sankha transition-colors hover:bg-hingula-deep"
                >
                  Browse the collection
                </Link>
                <Link
                  href="/craft"
                  className="inline-flex min-h-[48px] items-center justify-center border border-kala/35 px-6 py-3 text-base font-medium text-kala transition-colors hover:border-kala"
                >
                  Read about the craft
                </Link>
              </div>
            </div>

            <aside className="lg:col-span-4 lg:col-start-9 border-t border-kala/25 pt-8">
              <h3 className="font-display text-xl text-kala">
                While the journal grows
              </h3>
              <p className="mt-3 text-base text-kala-muted leading-relaxed">
                Every saree and painting in the collection carries its own story
                page with motif explanations, cloth notes, and care details.
              </p>
            </aside>
          </div>
        ) : (
          <div className="divide-y divide-kala/20 border-t border-b border-kala/20">
            {journalEntries.map((entry) => (
              <article
                key={entry.slug}
                className="grid grid-cols-1 gap-8 py-10 lg:grid-cols-12 lg:items-start"
              >
                <div className="lg:col-span-3 text-sm text-kala-muted">
                  <time dateTime={entry.publishedDate}>
                    {entry.publishedDate}
                  </time>
                  {entry.author && <p className="mt-1">{entry.author}</p>}
                </div>

                <div className="lg:col-span-5">
                  <h2 className="font-display text-2xl sm:text-3xl leading-snug text-kala">
                    <Link
                      href={`/journal/${entry.slug}`}
                      className="hover:text-hingula transition-colors"
                    >
                      {entry.title}
                    </Link>
                  </h2>
                  <p className="mt-3 prose-measure text-base text-kala-muted leading-relaxed">
                    {entry.summary}
                  </p>
                  <div className="mt-4">
                    <Link
                      href={`/journal/${entry.slug}`}
                      className="inline-flex min-h-[40px] items-center text-sm font-medium text-hingula underline underline-offset-4 hover:text-kala"
                    >
                      Read note
                    </Link>
                  </div>
                </div>

                {entry.coverImage && (
                  <div className="lg:col-span-4">
                    <Link href={`/journal/${entry.slug}`} className="block">
                      <ArtworkFrame
                        image={entry.coverImage}
                        aspectRatio={entry.coverImage.aspectRatio ?? '4 / 3'}
                        sizes="(max-width: 1024px) 100vw, 32vw"
                      />
                    </Link>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
