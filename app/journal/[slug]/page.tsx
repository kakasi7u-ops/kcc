import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ArtworkFrame from '@/components/ArtworkFrame';
import { getJournalEntryBySlug, journalEntries } from '@/content/journal';

interface JournalArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return journalEntries.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: JournalArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = getJournalEntryBySlug(slug);
  if (!entry) return { title: 'Note not found' };
  return {
    title: entry.title,
    description: entry.summary,
  };
}

export default async function JournalArticlePage({
  params,
}: JournalArticlePageProps) {
  const { slug } = await params;
  const entry = getJournalEntryBySlug(slug);

  if (!entry) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-[1392px] px-4 pt-8 pb-20 sm:px-6 sm:pt-12 lg:px-8 lg:pt-14 lg:pb-28">
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-kala-muted">
        <Link
          href="/journal"
          className="hover:text-hingula underline-offset-4 hover:underline"
        >
          Journal
        </Link>
      </nav>

      <header className="max-w-[68ch]">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-kala-muted">
          <time dateTime={entry.publishedDate}>{entry.publishedDate}</time>
          {entry.author && (
            <>
              <span aria-hidden="true">·</span>
              <span>{entry.author}</span>
            </>
          )}
        </div>
        <h1 className="mt-3 font-display text-[length:var(--text-h1-inner)] leading-[1.1] text-kala">
          {entry.title}
        </h1>
        <p className="mt-4 text-lg text-kala-muted leading-relaxed">
          {entry.summary}
        </p>
      </header>

      {entry.coverImage && (
        <div className="mt-10 max-w-[960px]">
          <ArtworkFrame
            image={entry.coverImage}
            aspectRatio={entry.coverImage.aspectRatio ?? '16 / 10'}
            sizes="(max-width: 1024px) 100vw, 960px"
            priority
          />
        </div>
      )}

      <div className="mt-10 space-y-6 prose-measure text-base sm:text-lg leading-relaxed text-kala/90">
        {entry.paragraphs.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-14 border-t border-kala/20 pt-8">
        <Link
          href="/journal"
          className="inline-flex min-h-[44px] items-center text-base font-medium text-hingula underline underline-offset-4 hover:text-kala"
        >
          Back to Journal
        </Link>
      </div>
    </article>
  );
}
