import { getRelativeLocaleUrl } from 'astro:i18n';

export const isEnglish = (locale: string | undefined) => locale === 'en';
export const translatedPages = new Set(['/', '/servers', '/lookup', '/records', '/map', '/projects', '/plugins', '/about', '/community', '/members']);

// Keep links to untranslated pages on their existing Chinese URLs.
export function localizePath(path: string, locale: string | undefined) {
  return isEnglish(locale) && translatedPages.has(path)
    ? getRelativeLocaleUrl('en', path === '/' ? undefined : path.slice(1))
    : path;
}
