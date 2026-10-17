import React from 'react';
import { Info } from 'lucide-react';
import { useTranslation } from '../../i18n/LanguageContext';

interface IndependentResultNoticeProps {
  sourceDetail?: string;
  className?: string;
}

export const IndependentResultNotice: React.FC<IndependentResultNoticeProps> = ({
  sourceDetail,
  className = ''
}) => {
  const { t } = useTranslation();

  return (
    <div
      id="independent-result-notice"
      className={`bg-slate-50 border border-slate-300 rounded-lg p-3.5 text-xs text-slate-700 leading-relaxed font-medium space-y-1 ${className}`}
    >
      <div className="flex items-center gap-1.5 font-bold text-slate-900">
        <Info className="w-4 h-4 text-blue-600 shrink-0" />
        <span>
          {t('results.sourceLabel', 'Official lottery source')} {sourceDetail ? `(${sourceDetail})` : ''}
        </span>
      </div>
      <p className="text-slate-600">
        {t(
          'results.disclaimerNote',
          'This website independently publishes this information for reference. Verify important results with the relevant official source.'
        )}
      </p>
    </div>
  );
};
