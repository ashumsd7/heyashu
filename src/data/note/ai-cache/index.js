import { AI_CACHE_LOADERS } from "./loaders.js";

export const AI_CACHED_COLLECTIONS = new Set(Object.keys(AI_CACHE_LOADERS));

const NAMASTE_AI_PDF_SLUGS = new Set([
  "welcome-to-namaste-ai-notes",
  "complete-artificial-intelligence-history",
  "chatgpt-vs-google-search-engine-how-llms-work",
  "llm-language-tokenization-misconceptions",
  "llm-embeddings-explained-1",
  "how-llms-work-transformers-attention",
  "how-ai-models-learn-parameters-training-prediction",
  "how-ai-models-become-assistants-pre-training-to-post-training",
  "how-ai-learns-to-reason-reward-models-thinking",
]);

function findLoader(type, slug, collection) {
  if (!type || !slug) return null;
  if (collection) {
    return AI_CACHE_LOADERS[collection]?.[type]?.[slug] ?? null;
  }
  for (const col of Object.keys(AI_CACHE_LOADERS)) {
    const loader = AI_CACHE_LOADERS[col]?.[type]?.[slug];
    if (loader) return loader;
  }
  return null;
}

/** Public URL for a cached Namaste AI note PDF (served from public/pdfs/namaste-ai/). */
export function getNamasteAiPdfUrl(slug) {
  if (!slug || !NAMASTE_AI_PDF_SLUGS.has(slug)) return null;
  return `/pdfs/namaste-ai/${slug}.pdf`;
}

export function hasNamasteAiPdf(slug) {
  return Boolean(getNamasteAiPdfUrl(slug));
}

/** @param {'summary'|'quiz'|'qna'} type */
export function hasAiCache(type, slug, collection) {
  return Boolean(findLoader(type, slug, collection));
}

export function hasAnyAiCache(slug, collection) {
  return (
    hasAiCache("summary", slug, collection) ||
    hasAiCache("quiz", slug, collection) ||
    hasAiCache("qna", slug, collection)
  );
}

/** @param {'summary'|'quiz'|'qna'} type */
export async function loadAiCache(type, slug, collection) {
  const loader = findLoader(type, slug, collection);
  if (!loader) return null;
  const mod = await loader();
  return mod?.default ?? mod ?? null;
}

export function hasNamasteAiCache(type, slug) {
  return hasAiCache(type, slug, "namaste-ai-notes");
}
