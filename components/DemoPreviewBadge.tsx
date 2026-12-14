import Link from 'next/link';

/**
 * Small preview-only badge shown while any `demo: true` content
 * or /public/demo reference imagery remains in /content.
 * Rendered inline inside the header bar so it never overlaps page copy or artwork.
 */
export default function DemoPreviewBadge() {
  return (
    <Link
      href="#reference-credits"
      className="inline-flex items-center border border-haritala bg-kala px-2 py-0.5 text-[11px] font-medium leading-tight tracking-normal text-sankha whitespace-nowrap shrink-0 transition-colors hover:bg-hingula"
    >
      Demo content
    </Link>
  );
}
