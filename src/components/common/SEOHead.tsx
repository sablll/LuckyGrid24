import React, { useEffect } from 'react';
import { useLanguage } from '../../i18n/LanguageContext';

interface SEOHeadProps {
  title?: string;
  description?: string;
  jsonLd?: object | object[];
  url?: string;
  lang?: string;
}

const LOCALE_MAP: Record<string, string> = {
  en: 'en_IN',
  hi: 'hi_IN',
  bn: 'bn_IN',
  mr: 'mr_IN',
  ml: 'ml_IN',
  pa: 'pa_IN',
  gu: 'gu_IN',
  ta: 'ta_IN',
  te: 'te_IN',
  kn: 'kn_IN',
  or: 'or_IN',
  as: 'as_IN',
  ne: 'ne_IN',
  lus: 'lus_IN',
  kha: 'kha_IN',
  grt: 'grt_IN',
  kok: 'kok_IN'
};

export const SEOHead: React.FC<SEOHeadProps> = ({
  title = 'All India Lottery Result Today | Indian State Lottery Results & Draw Schedule - My India Lottery',
  description = 'Check all India lottery results today with live winning numbers for Kerala 3 PM, Nagaland Sambad 1 PM, 6 PM, 8 PM, Sikkim, and Punjab. Cross-checked with official state gazettes.',
  jsonLd,
  url,
  lang
}) => {
  const langContext = useLanguage();
  const activeLang = lang || langContext?.currentLanguage || 'en';

  useEffect(() => {
    // 1. Update document title
    document.title = title;

    // 2. Update meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', description);

    // 3. Update OpenGraph Title
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      ogTitle = document.createElement('meta');
      ogTitle.setAttribute('property', 'og:title');
      document.head.appendChild(ogTitle);
    }
    ogTitle.setAttribute('content', title);

    // 4. Update OpenGraph Description
    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (!ogDesc) {
      ogDesc = document.createElement('meta');
      ogDesc.setAttribute('property', 'og:description');
      document.head.appendChild(ogDesc);
    }
    ogDesc.setAttribute('content', description);

    // 5. Update Twitter Card Tags
    let twTitle = document.querySelector('meta[name="twitter:title"]');
    if (!twTitle) {
      twTitle = document.createElement('meta');
      twTitle.setAttribute('name', 'twitter:title');
      document.head.appendChild(twTitle);
    }
    twTitle.setAttribute('content', title);

    let twDesc = document.querySelector('meta[name="twitter:description"]');
    if (!twDesc) {
      twDesc = document.createElement('meta');
      twDesc.setAttribute('name', 'twitter:description');
      document.head.appendChild(twDesc);
    }
    twDesc.setAttribute('content', description);

    // 6. Update HTML Lang and OpenGraph Locale
    const currentCode = activeLang || 'en';
    if (document.documentElement) {
      document.documentElement.lang = currentCode;
    }

    let ogLocale = document.querySelector('meta[property="og:locale"]');
    if (!ogLocale) {
      ogLocale = document.createElement('meta');
      ogLocale.setAttribute('property', 'og:locale');
      document.head.appendChild(ogLocale);
    }
    ogLocale.setAttribute('content', LOCALE_MAP[currentCode] || 'en_IN');

    // 7. Compute Canonical URL
    const canonicalUrl = url || (typeof window !== 'undefined'
      ? `https://www.myindialottery.online${window.location.pathname}`
      : 'https://www.myindialottery.online/');

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute('content', canonicalUrl);

    // 8. Inject or update JSON-LD Structured Data
    if (jsonLd) {
      let scriptTag = document.getElementById('json-ld-structured-data') as HTMLScriptElement;
      if (!scriptTag) {
        scriptTag = document.createElement('script');
        scriptTag.id = 'json-ld-structured-data';
        scriptTag.type = 'application/ld+json';
        document.head.appendChild(scriptTag);
      }
      scriptTag.textContent = JSON.stringify(jsonLd);
    } else {
      const existingTag = document.getElementById('json-ld-structured-data');
      if (existingTag) {
        existingTag.remove();
      }
    }
  }, [title, description, jsonLd, url, activeLang]);

  return null;
};
