export const API_URL = import.meta.env.VITE_WIKI_API_URL || 'https://hollowknight.wiki/mw/api.php';

export const WIKI_ORIGIN = new URL(API_URL).origin;

export function toAbsoluteUrl(source) {
  if (!source) return null;
  if (source.startsWith('//')) return `https:${source}`;
  if (source.startsWith('http://')) return source.replace('http://', 'https://');
  if (source.startsWith('/')) return `${WIKI_ORIGIN}${source}`;
  return source;
}

export function wikiPageUrl(title) {
  return `${WIKI_ORIGIN}/w/${encodeURIComponent(title.replace(/ /g, '_'))}`;
}

export function entryPath(sectionId, title) {
  const encoded = encodeURIComponent(title);
  if (!sectionId || sectionId === 'wiki') return `/wiki/${encoded}`;
  return `/${sectionId}/${encoded}`;
}
