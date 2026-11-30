export const locales = ['es', 'en'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'es';

export function homePath(locale: Locale): string {
  return locale === 'es' ? '/' : '/en/';
}

export function projectPath(locale: Locale, slug: string): string {
  return `${homePath(locale)}project/${slug}/`;
}

export function sectionPath(locale: Locale, section: string): string {
  return `${homePath(locale)}#${section}`;
}
