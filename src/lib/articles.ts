import { getCollection, type CollectionEntry } from 'astro:content';
import { getLocalizedPath, type Locale } from '../i18n/config';

export type ArticleEntry = CollectionEntry<'articles'>;

export function getArticleSlug(entry: ArticleEntry): string {
  if (entry.data.slug && entry.data.slug.trim().length > 0) {
    return entry.data.slug.trim();
  }
  const normalized = entry.id.replace(/^(en|id)\//, '');
  const segments = normalized.split('/').filter(Boolean);
  return segments[segments.length - 1] ?? normalized;
}

export function getArticleUrl(entry: ArticleEntry): string {
  const slug = getArticleSlug(entry);
  return getLocalizedPath(`/articles/${slug}/`, entry.data.lang);
}

export function isPublishedArticle(entry: ArticleEntry): boolean {
  return entry.data.draft === false;
}

export async function getPublishedArticles(locale?: Locale): Promise<ArticleEntry[]> {
  const entries = await getCollection('articles');
  return entries
    .filter((entry) => {
      if (!isPublishedArticle(entry)) {
        return false;
      }
      return locale ? entry.data.lang === locale : true;
    })
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

export async function findTranslatedArticle(
  entry: ArticleEntry,
  targetLocale: Locale
): Promise<ArticleEntry | undefined> {
  if (!entry.data.translationKey) {
    return undefined;
  }

  const publishedInTarget = await getPublishedArticles(targetLocale);
  return publishedInTarget.find(
    (candidate) => candidate.data.translationKey === entry.data.translationKey
  );
}

export function estimateReadingTimeMinutes(entry: ArticleEntry): number {
  if (entry.data.readingTimeMinutes) {
    return entry.data.readingTimeMinutes;
  }

  const body = entry.body ?? '';
  const words = body
    .replace(/[#>*`_\-\[\]()]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  return Math.max(1, Math.ceil(words / 200));
}
