import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[1392px] px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="max-w-[58ch] border-t border-kala/25 pt-10">
        <p className="font-odia text-2xl text-hingula" lang="or">
          ପଟ୍ଟଚିତ୍ର
        </p>
        <h1 className="mt-4 font-display text-[length:var(--text-h1-inner)] leading-tight text-kala">
          This page could not be found
        </h1>
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-kala-muted">
          The saree, painting, or note you were looking for may have moved or
          the address may be mistyped.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href="/"
            className="inline-flex min-h-[48px] items-center justify-center bg-hingula px-6 py-3 text-base font-medium text-sankha transition-colors hover:bg-hingula-deep"
          >
            Return home
          </Link>
          <Link
            href="/collection"
            className="inline-flex min-h-[48px] items-center justify-center border border-kala/35 px-6 py-3 text-base font-medium text-kala transition-colors hover:border-kala"
          >
            Browse collection
          </Link>
        </div>
      </div>
    </div>
  );
}
