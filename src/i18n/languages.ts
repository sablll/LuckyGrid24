import { LanguageCode, LanguageInfo } from './types';

export const SUPPORTED_LANGUAGES: LanguageInfo[] = [
  {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    script: 'Latin',
    region: 'All India / Pan-India',
    status: 'full'
  },
  {
    code: 'hi',
    name: 'Hindi',
    nativeName: 'हिन्दी',
    script: 'Devanagari',
    region: 'North & Central India',
    status: 'full'
  },
  {
    code: 'bn',
    name: 'Bengali',
    nativeName: 'বাংলা',
    script: 'Bengali',
    region: 'West Bengal & Tripura',
    status: 'full'
  },
  {
    code: 'mr',
    name: 'Marathi',
    nativeName: 'मराठी',
    script: 'Devanagari',
    region: 'Maharashtra & Goa',
    status: 'full'
  },
  {
    code: 'ml',
    name: 'Malayalam',
    nativeName: 'മലയാളം',
    script: 'Malayalam',
    region: 'Kerala & Lakshadweep',
    status: 'full'
  },
  {
    code: 'pa',
    name: 'Punjabi',
    nativeName: 'ਪੰਜਾਬੀ',
    script: 'Gurmukhi',
    region: 'Punjab & Chandigarh',
    status: 'full'
  },
  {
    code: 'gu',
    name: 'Gujarati',
    nativeName: 'ગુજરાતી',
    script: 'Gujarati',
    region: 'Gujarat & Daman',
    status: 'full'
  },
  {
    code: 'ta',
    name: 'Tamil',
    nativeName: 'தமிழ்',
    script: 'Tamil',
    region: 'Tamil Nadu & Puducherry',
    status: 'full'
  },
  {
    code: 'te',
    name: 'Telugu',
    nativeName: 'తెలుగు',
    script: 'Telugu',
    region: 'Andhra Pradesh & Telangana',
    status: 'full'
  },
  {
    code: 'kn',
    name: 'Kannada',
    nativeName: 'ಕನ್ನಡ',
    script: 'Kannada',
    region: 'Karnataka',
    status: 'full'
  },
  {
    code: 'or',
    name: 'Odia',
    nativeName: 'ଓଡ଼ିଆ',
    script: 'Odia',
    region: 'Odisha',
    status: 'full'
  },
  {
    code: 'as',
    name: 'Assamese',
    nativeName: 'অসমীয়া',
    script: 'Bengali-Assamese',
    region: 'Assam & Northeast',
    status: 'full'
  },
  {
    code: 'ne',
    name: 'Nepali',
    nativeName: 'नेपाली',
    script: 'Devanagari',
    region: 'Sikkim & West Bengal (Darjeeling)',
    status: 'full'
  },
  {
    code: 'lus',
    name: 'Mizo',
    nativeName: 'Mizo ṭawng',
    script: 'Latin',
    region: 'Mizoram',
    status: 'fallback_prepared',
    fallbackCode: 'en'
  },
  {
    code: 'kha',
    name: 'Khasi',
    nativeName: 'Ka Ktien Khasi',
    script: 'Latin',
    region: 'Meghalaya',
    status: 'fallback_prepared',
    fallbackCode: 'en'
  },
  {
    code: 'grt',
    name: 'Garo',
    nativeName: 'A·chik',
    script: 'Latin',
    region: 'Meghalaya',
    status: 'fallback_prepared',
    fallbackCode: 'en'
  },
  {
    code: 'kok',
    name: 'Konkani',
    nativeName: 'कोंकणी',
    script: 'Devanagari',
    region: 'Goa & Konkan Coast',
    status: 'fallback_prepared',
    fallbackCode: 'en'
  }
];

export const LANGUAGE_MAP = new Map<LanguageCode, LanguageInfo>(
  SUPPORTED_LANGUAGES.map(lang => [lang.code, lang])
);

export const DEFAULT_LANGUAGE: LanguageCode = 'en';

/**
 * Maps browser locale tags (e.g., 'hi-IN', 'bn-BD', 'ml') to supported language code
 */
export function mapBrowserLocaleToSupported(locale: string): LanguageCode | null {
  if (!locale) return null;
  const clean = locale.toLowerCase().trim();
  const primary = clean.split('-')[0];

  const match = SUPPORTED_LANGUAGES.find(
    l => l.code === primary || clean === l.code || clean.startsWith(l.code + '-')
  );

  return match ? match.code : null;
}
