import React, { useState } from 'react';
import {
  Menu,
  X,
  Search,
  Globe
} from 'lucide-react';
import { useTranslation } from '../../i18n/LanguageContext';
import { LanguageSelectorModal } from '../common/LanguageSelectorModal';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPath, onNavigate, onOpenSearch }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [languageModalOpen, setLanguageModalOpen] = useState(false);
  const { t, languageInfo } = useTranslation();

  const navItems = [
    { label: t('nav.home', 'Home'), path: '/' },
    { label: t('nav.lotterySambad', 'Lottery Sambad'), path: '/lottery-sambad-today' },
    { label: t('nav.dearLottery', 'Dear Lottery'), path: '/dear-lottery-result-today' },
    { label: t('nav.allResults', 'All Results'), path: '/lottery-result-today' },
    { label: t('nav.states', 'States'), path: '/states' },
    { label: t('nav.oldResults', 'Old Results'), path: '/lottery-sambad-old-result' },
    { label: t('nav.timingsGuide', 'Timings Guide'), path: '/lottery-timings-guide' },
    { label: t('nav.search', 'Search'), path: '/search' }
  ];

  const handleNavClick = (path: string) => {
    onNavigate(path);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white border-b-2 border-blue-600 shadow-sm">
        {/* Top Simple Notification Bar */}
        <div className="bg-blue-800 text-white px-4 py-1.5 text-xs">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 font-medium truncate">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <span className="truncate">{t('topbar.independent', 'Independent Lottery Results Portal • Daily Draw Updates')}</span>
            </div>
            <div className="hidden sm:flex items-center gap-3 text-[11px] text-blue-100 font-medium shrink-0">
              <span>{t('topbar.crossChecked', 'Results Cross-Checked With Official Sources')}</span>
              <span>&bull;</span>
              <span>{t('topbar.act', 'The Lotteries (Regulation) Act, 1998')}</span>
            </div>
          </div>
        </div>

        {/* Main Header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-2">
            {/* Brand Title */}
            <div
              onClick={() => handleNavClick('/')}
              className="flex items-center gap-3 cursor-pointer select-none shrink-0"
            >
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-600 text-white rounded-lg flex items-center justify-center font-black text-xl tracking-wider shadow-sm">
                MIL
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-lg sm:text-2xl tracking-tight text-blue-900 uppercase">
                    {t('brand.name', 'MY INDIA LOTTERY')}
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs font-semibold text-blue-600 tracking-wide">
                  {t('brand.tagline', 'Latest Lottery Results & Archives')}
                </p>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden xl:flex items-center gap-1">
              {navItems.map(item => {
                const isActive = currentPath === item.path || (item.path !== '/' && currentPath.startsWith(item.path));
                return (
                  <button
                    key={item.path}
                    onClick={() => handleNavClick(item.path)}
                    className={`px-2.5 py-2 text-xs lg:text-sm font-bold rounded-lg transition-colors cursor-pointer ${
                      isActive
                        ? 'text-white bg-blue-600'
                        : 'text-slate-700 hover:text-blue-700 hover:bg-blue-50'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Quick Actions (Language Selector & Verify Ticket) */}
            <div className="flex items-center gap-2">
              {/* Language Selector Button */}
              <button
                onClick={() => setLanguageModalOpen(true)}
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 text-xs sm:text-sm font-bold text-slate-800 bg-slate-100 hover:bg-blue-50 hover:text-blue-700 border border-slate-300 rounded-lg transition-colors cursor-pointer"
                aria-label="Change website language"
                title="Change website language"
              >
                <Globe className="w-4 h-4 text-blue-600 shrink-0" />
                <span className="font-bold">{languageInfo.nativeName}</span>
              </button>

              {/* Quick Check Ticket Button */}
              <button
                onClick={onOpenSearch}
                className="hidden md:inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 px-3.5 py-2.5 rounded-lg shadow-sm transition-colors uppercase tracking-wide cursor-pointer shrink-0"
              >
                <Search className="w-4 h-4" />
                <span>{t('nav.verifyTicket', 'Verify Ticket')}</span>
              </button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="xl:hidden p-2 text-blue-900 hover:bg-blue-50 border border-blue-200 rounded-lg"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-white border-t border-blue-100 px-4 py-4 space-y-1 shadow-lg max-h-[80vh] overflow-y-auto">
            {/* Mobile Language Selector trigger */}
            <div className="pb-3 mb-2 border-b border-slate-200 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                {t('nav.chooseLanguage', 'Choose Language')}
              </span>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setLanguageModalOpen(true);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 border border-blue-300 text-blue-900 text-xs font-bold rounded-lg cursor-pointer"
              >
                <Globe className="w-3.5 h-3.5 text-blue-600" />
                <span>{languageInfo.nativeName} ({languageInfo.name})</span>
              </button>
            </div>

            {navItems.map(item => {
              const isActive = currentPath === item.path || (item.path !== '/' && currentPath.startsWith(item.path));
              return (
                <button
                  key={item.path}
                  onClick={() => handleNavClick(item.path)}
                  className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-bold transition-colors ${
                    isActive
                      ? 'text-white bg-blue-600'
                      : 'text-slate-800 hover:bg-blue-50 hover:text-blue-700'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-3 border-t border-slate-200">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSearch();
                }}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold uppercase rounded-lg shadow-sm cursor-pointer"
              >
                <Search className="w-4 h-4" />
                {t('nav.checkWinningNumber', 'Check Winning Ticket Number')}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Language Selector Modal */}
      <LanguageSelectorModal
        isOpen={languageModalOpen}
        onClose={() => setLanguageModalOpen(false)}
      />
    </>
  );
};
