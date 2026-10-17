import React, { useState, useMemo, useEffect } from 'react';
import { X, Globe, Search, Check, Info } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { LanguageCode, LanguageInfo } from '../../i18n/types';

interface LanguageSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LanguageSelectorModal: React.FC<LanguageSelectorModalProps> = ({ isOpen, onClose }) => {
  const { currentLanguage, setLanguage, availableLanguages, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const filteredLanguages = useMemo(() => {
    if (!searchQuery.trim()) return availableLanguages;
    const q = searchQuery.toLowerCase().trim();
    return availableLanguages.filter(
      lang =>
        lang.name.toLowerCase().includes(q) ||
        lang.nativeName.toLowerCase().includes(q) ||
        lang.region.toLowerCase().includes(q) ||
        lang.code.toLowerCase().includes(q)
    );
  }, [availableLanguages, searchQuery]);

  if (!isOpen) return null;

  const handleSelectLanguage = (code: LanguageCode) => {
    setLanguage(code, true);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="lang-modal-title"
    >
      <div
        className="bg-white rounded-xl shadow-2xl border-2 border-blue-600 max-w-2xl w-full max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-blue-600 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
              <Globe className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 id="lang-modal-title" className="text-xl font-black tracking-tight">
                {t('lang.title', 'Select Website Language')}
              </h2>
              <p className="text-xs text-blue-100 font-medium">
                {t('lang.subtitle', 'Choose your preferred language for menus, result tables, and verification guides.')}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
            aria-label="Close language selector"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="p-4 border-b border-slate-200 bg-slate-50">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder={t('lang.searchPlaceholder', 'Search language by name or script...')}
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 font-medium text-slate-900 shadow-2xs"
              autoFocus
            />
          </div>
        </div>

        {/* Language Grid / List */}
        <div className="p-4 overflow-y-auto flex-1 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {filteredLanguages.map(lang => {
            const isSelected = lang.code === currentLanguage;
            return (
              <button
                key={lang.code}
                onClick={() => handleSelectLanguage(lang.code)}
                className={`flex items-center justify-between p-3.5 rounded-lg border-2 text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'border-blue-600 bg-blue-50/80 shadow-xs ring-1 ring-blue-600'
                    : 'border-slate-200 hover:border-blue-400 hover:bg-slate-50/80'
                }`}
              >
                <div className="space-y-0.5 min-w-0 pr-2">
                  <div className="flex items-center gap-2">
                    <span className="text-base font-bold text-slate-900 tracking-tight">
                      {lang.nativeName}
                    </span>
                    {isSelected && (
                      <span className="text-[10px] uppercase font-black px-1.5 py-0.5 rounded bg-blue-600 text-white tracking-wider">
                        {t('lang.current', 'Current')}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-600 font-medium">
                    <span className="font-semibold text-slate-800">{lang.name}</span>
                    <span>&bull;</span>
                    <span className="truncate text-slate-500">{lang.region}</span>
                  </div>
                </div>

                <div className="shrink-0 pl-2">
                  {isSelected ? (
                    <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                  ) : (
                    <div className="w-6 h-6 rounded-full border border-slate-300 group-hover:border-blue-400" />
                  )}
                </div>
              </button>
            );
          })}

          {filteredLanguages.length === 0 && (
            <div className="col-span-full py-8 text-center text-sm text-slate-500 font-medium">
              No matching language found for "{searchQuery}".
            </div>
          )}
        </div>

        {/* Informational Footer Note */}
        <div className="bg-slate-50 p-4 border-t border-slate-200 text-xs text-slate-600 space-y-1">
          <div className="flex items-start gap-2">
            <Info className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
            <p className="leading-relaxed font-medium">
              {t(
                'lang.note',
                'Your language choice is saved for future visits. Official lottery numbers and draw IDs remain unchanged in their original verified format.'
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
