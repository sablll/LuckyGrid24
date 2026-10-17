import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import { useTranslation } from '../../i18n/LanguageContext';

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title,
  message,
  onRetry
}) => {
  const { t } = useTranslation();
  const displayTitle = title || t('common.errorTitle', 'Failed to load lottery records');
  const displayMessage = message || t('common.errorMessage', 'An error occurred while communicating with the official state results server.');

  return (
    <div className="bg-white border-2 border-rose-300 rounded-lg p-8 text-center max-w-lg mx-auto my-8 shadow-xs">
      <div className="w-12 h-12 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-rose-200">
        <AlertTriangle className="w-6 h-6 text-rose-600" />
      </div>
      <h3 className="text-lg font-black text-slate-900 mb-2">{displayTitle}</h3>
      <p className="text-xs sm:text-sm text-slate-600 mb-6 leading-relaxed font-medium">{displayMessage}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-black uppercase tracking-wider text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors shadow-xs cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
          {t('common.retry', 'Retry Connection')}
        </button>
      )}
    </div>
  );
};
