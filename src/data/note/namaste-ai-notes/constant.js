export const STORAGE_KEY = "namaste-ai-notes";
export const PAGE_TITLE = "Namaste AI Notes";
export const CONTENT_LIST_TITLE = "Namaste AI";

/**
 * Optional season accordion overrides/placeholders for Namaste AI notes.
 * Chapters are grouped by markdown frontmatter `seasonNumber`, and any new
 * `seasonNumber` found in markdown files automatically gets a `Season <n>` accordion.
 */
export const SEASON_ACCORDIONS = [
  { seasonNumber: 1, title: "Season 1" },
  { seasonNumber: 2, title: "Season 2" },
];
