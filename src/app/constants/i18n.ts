export const LANG_STORAGE_KEY = 'app.lang' as const;

// Supported application languages
export const SUPPORTED_LANGS = ['en', 'es'] as const;
export type SupportedLang = (typeof SUPPORTED_LANGS)[number];

// Default language (also used as fallback)
export const DEFAULT_LANG: SupportedLang = 'en';
