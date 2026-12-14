import type { JournalEntry } from '../types';

/**
 * Local Journal articles.
 * No invented posts: add verified articles here as objects matching JournalEntry.
 * When empty, /journal renders the editorial empty state.
 */
export const journalEntries: JournalEntry[] = [];

export function getJournalEntryBySlug(slug: string): JournalEntry | undefined {
  return journalEntries.find((entry) => entry.slug === slug);
}
