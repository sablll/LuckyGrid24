import React from 'react';
import { STATE_SEO_MAP } from '../../utils/seoHelpers';
import { useTranslation } from '../../i18n/LanguageContext';

interface FooterProps {
  onNavigate: (path: string) => void;
  onOpenCookieSettings?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenCookieSettings }) => {
  const { t } = useTranslation();

  return (
    <footer className="bg-white border-t-2 border-blue-600 text-slate-700 text-xs mt-16 no-print">
      {/* 18+ & Statutory Notice */}
      <div className="bg-blue-50 border-b border-blue-200 py-3.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center w-7 h-7 rounded bg-blue-600 font-black text-white text-xs">
              18+
            </span>
            <p className="text-xs text-slate-800 font-bold">
              {t('legal.eighteenPlus', 'Legal Age 18+ Only. Governed by The Lotteries (Regulation) Act, 1998.')}
            </p>
          </div>
          <div className="text-xs text-blue-900 font-extrabold uppercase tracking-wide">
            {t('topbar.independent', 'Independent informational website • Not affiliated with any government lottery department • No ticket sales')}
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand & Mission */}
          <div className="space-y-2 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center font-black text-white text-xs">
                MIL
              </div>
              <span className="font-black text-lg text-blue-900 uppercase">
                {t('brand.name', 'My India Lottery')}
              </span>
            </div>
            <p className="text-slate-600 text-xs font-semibold leading-relaxed">
              {t('footer.independentSummary', 'My India Lottery is an independent informational website providing lottery results, draw information, archives, and result references collected and cross-checked from publicly available official sources.')}
            </p>
          </div>

          {/* Quick Results Links */}
          <div className="space-y-2">
            <div className="text-xs font-black uppercase text-blue-900 tracking-wider">
              {t('footer.quickLinks', 'Quick Navigation')}
            </div>
            <ul className="space-y-1.5 font-bold text-slate-700">
              <li>
                <button
                  onClick={() => onNavigate('/lottery-sambad-today')}
                  className="hover:text-blue-600 transition-colors cursor-pointer text-left"
                >
                  {t('nav.lotterySambad', 'Lottery Sambad Today (1 PM, 6 PM, 8 PM)')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/dear-lottery-result-today')}
                  className="hover:text-blue-600 transition-colors cursor-pointer text-left"
                >
                  {t('nav.dearLottery', 'Dear Lottery Result Today')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/lottery-result-today')}
                  className="hover:text-blue-600 transition-colors cursor-pointer text-left"
                >
                  {t('nav.allResults', 'Lottery Result Today (All States)')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/lottery-sambad-old-result')}
                  className="hover:text-blue-600 transition-colors cursor-pointer text-left"
                >
                  {t('nav.oldResults', 'Old Lottery Sambad Results')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/search')}
                  className="hover:text-blue-600 transition-colors cursor-pointer text-left"
                >
                  {t('nav.checkWinningNumber', 'Check Winning Ticket Number')}
                </button>
              </li>
            </ul>
          </div>

          {/* State Lottery Hubs */}
          <div className="space-y-2">
            <div className="text-xs font-black uppercase text-blue-900 tracking-wider">
              {t('footer.statesTitle', 'State Lottery Hubs')}
            </div>
            <div className="grid grid-cols-2 gap-1.5 font-bold text-slate-700">
              {Object.entries(STATE_SEO_MAP).map(([code, cfg]) => (
                <button
                  key={code}
                  onClick={() => onNavigate(`/states/${cfg.slug}`)}
                  className="hover:text-blue-600 transition-colors cursor-pointer text-left truncate"
                >
                  {cfg.name}
                </button>
              ))}
            </div>
          </div>

          {/* Legal & Info */}
          <div className="space-y-2">
            <div className="text-xs font-black uppercase text-blue-900 tracking-wider">
              {t('footer.legalTitle', 'Legal & Compliance')}
            </div>
            <ul className="space-y-1.5 font-bold text-slate-700">
              <li>
                <button
                  onClick={() => onNavigate('/about')}
                  className="hover:text-blue-600 transition-colors cursor-pointer text-left"
                >
                  {t('legal.aboutTitle', 'About My India Lottery')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/editorial-policy')}
                  className="hover:text-blue-600 transition-colors cursor-pointer text-left"
                >
                  {t('legal.editorialTitle', 'Editorial & Verification Policy')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/privacy')}
                  className="hover:text-blue-600 transition-colors cursor-pointer text-left"
                >
                  {t('legal.privacyTitle', 'Privacy Policy')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/terms')}
                  className="hover:text-blue-600 transition-colors cursor-pointer text-left"
                >
                  {t('legal.termsTitle', 'Terms and Conditions')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/disclaimer')}
                  className="hover:text-blue-600 transition-colors cursor-pointer text-left"
                >
                  {t('legal.disclaimerTitle', 'Statutory Disclaimer')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/contact')}
                  className="hover:text-blue-600 transition-colors cursor-pointer text-left"
                >
                  {t('legal.contactTitle', 'Contact Us')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/lottery-timings-guide')}
                  className="hover:text-blue-600 transition-colors cursor-pointer text-left"
                >
                  {t('nav.timingsGuide', 'Lottery Timings & Verification Guide')}
                </button>
              </li>
              {onOpenCookieSettings && (
                <li>
                  <button
                    onClick={onOpenCookieSettings}
                    className="hover:text-blue-600 transition-colors cursor-pointer text-left text-slate-500 hover:text-slate-900"
                  >
                    {t('footer.cookieSettings', 'Cookie Settings')}
                  </button>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Mandatory Independent Disclaimer Block */}
        <div className="pt-6 border-t border-slate-200 text-[11px] sm:text-xs text-slate-500 leading-relaxed space-y-2 bg-slate-50 p-4 rounded-lg border border-slate-200">
          <p className="font-semibold text-slate-700">
            {t('legal.nonAffiliation', 'My India Lottery is an independent informational website. It is not owned, operated, sponsored, endorsed, or officially affiliated with any Indian state government, government lottery department, or lottery operator. We do not sell lottery tickets, process lottery payments, or guarantee lottery winnings.')}
          </p>
          <p className="font-medium text-slate-600">
            {t('results.disclaimerNote', 'For official confirmation, users should always verify lottery results with the relevant state government\'s official lottery department or gazette.')}
          </p>
        </div>

        {/* Copyright */}
        <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 font-semibold">
          <p>{t('footer.copyright', `© ${new Date().getFullYear()} My India Lottery. All rights reserved. For informational and reference purposes only.`, { year: new Date().getFullYear() })}</p>
          <div className="flex items-center gap-4">
            <a
              href="/sitemap.xml"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-700 transition-colors"
            >
              Sitemap
            </a>
            <span>&bull;</span>
            <a
              href="/robots.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-700 transition-colors"
            >
              Robots.txt
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
