export const LOCALES = ['en', 'id'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

export interface LocaleMeta {
  code: Locale;
  label: string;
  shortLabel: string;
  htmlLang: string;
  ogLocale: string;
  dateLocale: string;
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  en: {
    code: 'en',
    label: 'English',
    shortLabel: 'EN',
    htmlLang: 'en',
    ogLocale: 'en_US',
    dateLocale: 'en-US',
  },
  id: {
    code: 'id',
    label: 'Bahasa Indonesia',
    shortLabel: 'ID',
    htmlLang: 'id',
    ogLocale: 'id_ID',
    dateLocale: 'id-ID',
  },
};

export function stripLocalePrefix(pathname: string): string {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  if (normalized === '/id' || normalized === '/id/') {
    return '/';
  }
  if (normalized.startsWith('/id/')) {
    return normalized.slice(3);
  }
  return normalized;
}

export function getLocalizedPath(path: string, locale: Locale): string {
  const [rawPath, hash] = path.split('#');
  const cleanPath = rawPath === '' ? '/' : rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
  const unprefixed = stripLocalePrefix(cleanPath);

  let result: string;
  if (locale === DEFAULT_LOCALE) {
    result = unprefixed;
  } else if (unprefixed === '/') {
    result = `/${locale}/`;
  } else {
    result = `/${locale}${unprefixed}`;
  }

  return hash ? `${result}#${hash}` : result;
}

export function getAlternateLocale(locale: Locale): Locale {
  return locale === 'en' ? 'id' : 'en';
}

export function formatDate(date: Date, locale: Locale): string {
  return date.toLocaleDateString(LOCALE_META[locale].dateLocale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
