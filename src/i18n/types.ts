export type LanguageCode =
  | 'en' // English
  | 'hi' // Hindi (हिन्दी)
  | 'bn' // Bengali (বাংলা)
  | 'mr' // Marathi (मराठी)
  | 'ml' // Malayalam (മലയാളം)
  | 'pa' // Punjabi (ਪੰਜਾਬੀ)
  | 'gu' // Gujarati (ગુજરાતી)
  | 'ta' // Tamil (தமிழ்)
  | 'te' // Telugu (తెలుగు)
  | 'kn' // Kannada (ಕನ್ನಡ)
  | 'or' // Odia (ଓଡ଼ିଆ)
  | 'as' // Assamese (অসমীয়া)
  | 'ne' // Nepali (नेपाली)
  | 'lus' // Mizo (Mizo ṭawng)
  | 'kha' // Khasi (Ka Ktien Khasi)
  | 'grt' // Garo (A·chik)
  | 'kok'; // Konkani (कोंकणी)

export type SupportStatus = 'full' | 'fallback_prepared';

export interface LanguageInfo {
  code: LanguageCode;
  name: string;
  nativeName: string;
  script: string;
  region: string;
  status: SupportStatus;
  fallbackCode?: LanguageCode;
}

export type TranslationDictionary = Record<string, string>;
