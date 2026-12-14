import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import StoryViewer from '@/components/StoryViewer';
import {
  getAllPieces,
  getPieceBySlug,
  resolveConfirmedText,
} from '@/lib/content-helpers';

interface StoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPieces().map((piece) => ({ slug: piece.slug }));
}

export async function generateMetadata({
  params,
}: StoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const piece = getPieceBySlug(slug);
  if (!piece) {
    return { title: 'Piece not found' };
  }
  const titleText =
    resolveConfirmedText(piece.name, 'Patachitra piece')?.text ??
    'Patachitra piece';
  return {
    title: titleText,
    description:
      piece.tale ??
      `Story and motif details for ${titleText} from KCC – Kalinga Craft and Cousin.`,
  };
}

export default async function PieceStoryPage({ params }: StoryPageProps) {
  const { slug } = await params;
  const piece = getPieceBySlug(slug);

  if (!piece) {
    notFound();
  }

  return <StoryViewer piece={piece} />;
}
