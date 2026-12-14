import Link from 'next/link';

/**
 * Single small preview-only badge shown while any `demo: true` content
 * or /public/demo reference imagery remains in /content.
 * Anchored bottom-center so it never collides with bottom-left dev tools
 * or bottom-right caption links and footer credits. Links to Reference credits.
 */
export default function DemoPreviewBadge() {
  return (
    <Link
      href="#reference-credits"
      data-surface="dark"
      className="surface-dark fixed bottom-3 left-1/2 -translate-x-1/2 z-30 inline-flex items-center border border-haritala/80 bg-kala/92 px-2.5 py-1 text-xs font-medium tracking-normal text-sankha transition-colors hover:bg-hingula"
    >
      Demo content
    </Link>
  );
}
