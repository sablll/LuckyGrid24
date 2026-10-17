import React, { useState, useEffect } from 'react';
import { Cookie, X, Check, Settings, ShieldCheck } from 'lucide-react';
import { useTranslation } from '../../i18n/LanguageContext';

export interface CookiePreferences {
  essential: boolean;
  analytics: boolean;
  advertising: boolean;
  hasConsented: boolean;
  updatedAt: string;
}

const STORAGE_KEY = 'mil_cookie_preferences';

export function getStoredCookiePreferences(): CookiePreferences | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function saveCookiePreferences(prefs: CookiePreferences) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    window.dispatchEvent(new CustomEvent('mil_cookie_preferences_updated', { detail: prefs }));
  } catch (e) {
    console.error('Failed to save cookie preferences', e);
  }
}

interface CookieConsentProps {
  isOpenModalExternally?: boolean;
  onCloseExternalModal?: () => void;
  onNavigate?: (path: string) => void;
}

export const CookieConsent: React.FC<CookieConsentProps> = ({
  isOpenModalExternally = false,
  onCloseExternalModal,
  onNavigate
}) => {
  const { t } = useTranslation();
  const [preferences, setPreferences] = useState<CookiePreferences>({
    essential: true,
    analytics: false,
    advertising: false,
    hasConsented: false,
    updatedAt: new Date().toISOString()
  });

  const [showBanner, setShowBanner] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // Draft state inside modal
  const [modalAnalytics, setModalAnalytics] = useState(false);
  const [modalAdvertising, setModalAdvertising] = useState(false);

  useEffect(() => {
    const stored = getStoredCookiePreferences();
    if (stored && stored.hasConsented) {
      setPreferences(stored);
      setShowBanner(false);
    } else {
      setShowBanner(true);
    }
  }, []);

  useEffect(() => {
    if (isOpenModalExternally) {
      const stored = getStoredCookiePreferences() || preferences;
      setModalAnalytics(stored.analytics);
      setModalAdvertising(stored.advertising);
      setShowModal(true);
    }
  }, [isOpenModalExternally, preferences]);

  const handleAcceptAll = () => {
    const newPrefs: CookiePreferences = {
      essential: true,
      analytics: true,
      advertising: true,
      hasConsented: true,
      updatedAt: new Date().toISOString()
    };
    setPreferences(newPrefs);
    saveCookiePreferences(newPrefs);
    setShowBanner(false);
    setShowModal(false);
    if (onCloseExternalModal) onCloseExternalModal();
  };

  const handleAcceptEssentialOnly = () => {
    const newPrefs: CookiePreferences = {
      essential: true,
      analytics: false,
      advertising: false,
      hasConsented: true,
      updatedAt: new Date().toISOString()
    };
    setPreferences(newPrefs);
    saveCookiePreferences(newPrefs);
    setShowBanner(false);
    setShowModal(false);
    if (onCloseExternalModal) onCloseExternalModal();
  };

  const handleSaveModalPreferences = () => {
    const newPrefs: CookiePreferences = {
      essential: true,
      analytics: modalAnalytics,
      advertising: modalAdvertising,
      hasConsented: true,
      updatedAt: new Date().toISOString()
    };
    setPreferences(newPrefs);
    saveCookiePreferences(newPrefs);
    setShowBanner(false);
    setShowModal(false);
    if (onCloseExternalModal) onCloseExternalModal();
  };

  const handleCloseModal = () => {
    setShowModal(false);
    if (onCloseExternalModal) onCloseExternalModal();
  };

  return (
    <>
      {/* Bottom Sticky Banner */}
      {showBanner && !showModal && (
        <aside
          aria-label="Cookie consent banner"
          className="fixed bottom-0 inset-x-0 z-50 p-4 bg-slate-950/95 text-white backdrop-blur-md border-t-2 border-blue-500 shadow-2xl transition-all"
        >
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-blue-600/20 text-blue-400 rounded-lg shrink-0 mt-0.5">
                <Cookie className="w-5 h-5" />
              </div>
              <div className="space-y-1 text-xs sm:text-sm">
                <p className="font-bold text-white">
                  {t('cookie.bannerTitle', 'Cookie & Privacy Transparency')}
                </p>
                <p className="text-slate-300 leading-relaxed text-xs">
                  {t(
                    'cookie.bannerText',
                    'We use cookies to maintain basic site functionality and respect your privacy choices under applicable regulations. You can adjust your preferences at any time.'
                  )}
                  {onNavigate && (
                    <button
                      onClick={() => onNavigate('/privacy')}
                      className="ml-1 text-blue-400 underline hover:text-blue-300 font-semibold cursor-pointer"
                    >
                      {t('legal.privacyTitle', 'Read our Privacy Policy')}
                    </button>
                  )}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 flex-wrap justify-end w-full md:w-auto">
              <button
                onClick={() => {
                  setModalAnalytics(preferences.analytics);
                  setModalAdvertising(preferences.advertising);
                  setShowModal(true);
                }}
                className="px-3.5 py-2 text-xs font-bold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Settings className="w-3.5 h-3.5" />
                <span>{t('cookie.customize', 'Customize')}</span>
              </button>

              <button
                onClick={handleAcceptEssentialOnly}
                className="px-3.5 py-2 text-xs font-bold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded transition-colors cursor-pointer"
              >
                {t('cookie.essentialOnly', 'Essential Only')}
              </button>

              <button
                onClick={handleAcceptAll}
                className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 rounded transition-colors shadow-xs cursor-pointer flex items-center gap-1"
              >
                <Check className="w-3.5 h-3.5" />
                <span>{t('cookie.acceptAll', 'Accept All')}</span>
              </button>
            </div>
          </div>
        </aside>
      )}

      {/* Preferences Modal */}
      {showModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-settings-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs"
        >
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto border border-slate-200">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-5 border-b border-slate-200">
              <div className="flex items-center gap-2 text-blue-900 font-black text-base uppercase">
                <Settings className="w-5 h-5 text-blue-600" />
                <span id="cookie-settings-title">{t('cookie.modalTitle', 'Cookie & Tracking Preferences')}</span>
              </div>
              <button
                onClick={handleCloseModal}
                className="text-slate-400 hover:text-slate-700 transition-colors p-1 cursor-pointer"
                aria-label="Close cookie preferences modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 space-y-4 text-xs sm:text-sm text-slate-700">
              <p className="leading-relaxed">
                Choose which categories of cookies and technical storage you permit on My India Lottery. You can update these settings at any time via the link in the footer.
              </p>

              {/* Option 1: Strictly Necessary */}
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    {t('cookie.essentialLabel', 'Strictly Necessary (Always Active)')}
                  </span>
                  <span className="text-xs font-extrabold text-emerald-700 uppercase bg-emerald-100 px-2 py-0.5 rounded">
                    Active
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {t('cookie.essentialDesc', 'Required for site navigation, security, lottery ticket validation forms, and remembering your privacy and language settings.')}
                </p>
              </div>

              {/* Option 2: Analytics & Performance */}
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900">
                    {t('cookie.analyticsLabel', 'Analytics & Performance')}
                  </span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={modalAnalytics}
                      onChange={(e) => setModalAnalytics(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-slate-300 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {t('cookie.analyticsDesc', 'Helps us understand aggregated page traffic to improve verification speeds.')}
                </p>
              </div>

              {/* Option 3: Advertising & Personalization */}
              <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900">
                    {t('cookie.advertisingLabel', 'Advertising & Personalization')}
                  </span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={modalAdvertising}
                      onChange={(e) => setModalAdvertising(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-slate-300 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {t('cookie.advertisingDesc', 'Supports maintenance of this free informational portal through non-intrusive ads.')}
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-end gap-2 p-4 bg-slate-50 border-t border-slate-200">
              <button
                onClick={handleAcceptEssentialOnly}
                className="px-3.5 py-2 text-xs font-bold text-slate-700 hover:text-slate-900 bg-white border border-slate-300 rounded transition-colors cursor-pointer"
              >
                {t('cookie.essentialOnly', 'Essential Only')}
              </button>
              <button
                onClick={handleSaveModalPreferences}
                className="px-4 py-2 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded transition-colors shadow-xs cursor-pointer"
              >
                {t('cookie.savePreferences', 'Save Preferences')}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
