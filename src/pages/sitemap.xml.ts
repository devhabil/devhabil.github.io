import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE_IDENTITY } from '../data/profile';
import { findTranslatedArticle, getArticleUrl, getPublishedArticles } from '../lib/articles';

interface SitemapEntry {
  loc: string;
  lastmod?: string;
  alternates?: Array<{ hreflang: string; href: string }>;
}

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function toAbsoluteUrl(path: string, origin: string): string {
  return new URL(path, origin).href;
}

export const GET: APIRoute = async ({ site }) => {
  const origin = site?.toString() ?? SITE_IDENTITY.siteUrl;
  const entries: SitemapEntry[] = [];

  // Bilingual static pages
  const pairedStaticPaths: Array<{ en: string; id: string }> = [
    { en: '/', id: '/id/' },
    { en: '/projects/', id: '/id/projects/' },
    { en: '/articles/', id: '/id/articles/' },
  ];

  for (const pair of pairedStaticPaths) {
    const enHref = toAbsoluteUrl(pair.en, origin);
    const idHref = toAbsoluteUrl(pair.id, origin);
    const alternates = [
      { hreflang: 'en', href: enHref },
      { hreflang: 'id', href: idHref },
      { hreflang: 'x-default', href: enHref },
    ];
    entries.push({ loc: enHref, alternates });
    entries.push({ loc: idHref, alternates });
  }

  // Bilingual project case studies
  const projects = await getCollection('projects');
  for (const project of projects) {
    const enHref = toAbsoluteUrl(`/projects/${project.id}/`, origin);
    const idHref = toAbsoluteUrl(`/id/projects/${project.id}/`, origin);
    const alternates = [
      { hreflang: 'en', href: enHref },
      { hreflang: 'id', href: idHref },
      { hreflang: 'x-default', href: enHref },
    ];
    entries.push({ loc: enHref, alternates });
    entries.push({ loc: idHref, alternates });
  }

  // Published articles only (drafts are strictly excluded)
  const publishedArticles = await getPublishedArticles();
  for (const article of publishedArticles) {
    const loc = toAbsoluteUrl(getArticleUrl(article), origin);
    const targetLocale = article.data.lang === 'en' ? 'id' : 'en';
    const translated = await findTranslatedArticle(article, targetLocale);

    let alternates: Array<{ hreflang: string; href: string }> | undefined;
    if (translated) {
      const translatedHref = toAbsoluteUrl(getArticleUrl(translated), origin);
      alternates = [
        { hreflang: article.data.lang, href: loc },
        { hreflang: targetLocale, href: translatedHref },
        {
          hreflang: 'x-default',
          href: article.data.lang === 'en' ? loc : translatedHref,
        },
      ];
    }

    entries.push({
      loc,
      lastmod: (article.data.updatedDate ?? article.data.pubDate).toISOString(),
      alternates,
    });
  }

  const body = entries
    .map((entry) => {
      const lines = [`  <url>`, `    <loc>${escapeXml(entry.loc)}</loc>`];
      if (entry.lastmod) {
        lines.push(`    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`);
      }
      if (entry.alternates) {
        for (const alt of entry.alternates) {
          lines.push(
            `    <xhtml:link rel="alternate" hreflang="${escapeXml(alt.hreflang)}" href="${escapeXml(alt.href)}" />`
          );
        }
      }
      lines.push(`  </url>`);
      return lines.join('\n');
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${body}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
