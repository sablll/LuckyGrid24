import React, { useState } from 'react';
import { LotteryResult } from '../../types/lottery';
import { LotteryCard } from '../lottery/LotteryCard';
import { ArrowRight, RefreshCw } from 'lucide-react';
import { syncAllStateLotteries } from '../../services/api';
import { useTranslation } from '../../i18n/LanguageContext';

interface TodayResultsSectionProps {
  results: LotteryResult[];
  onViewDetails: (id: string) => void;
  onCheckTicket: (drawId: string) => void;
  onViewAllLatest: () => void;
  onRefresh?: () => void;
}

export const TodayResultsSection: React.FC<TodayResultsSectionProps> = ({
  results,
  onViewDetails,
  onCheckTicket,
  onViewAllLatest,
  onRefresh
}) => {
  const [syncing, setSyncing] = useState(false);
  const [syncMessage, setSyncMessage] = useState<string | null>(null);
  const { t } = useTranslation();

  const handleSync = async () => {
    setSyncing(true);
    setSyncMessage(null);
    try {
      const resp = await syncAllStateLotteries();
      if (resp.success) {
        setSyncMessage(`Synced latest official results for all supported states (Total: ${resp.totalRecords || resp.data?.totalIngested || 'Updated'})`);
        if (onRefresh) onRefresh();
      }
    } catch (err: any) {
      setSyncMessage(err.message || 'Sync failed');
    } finally {
      setSyncing(false);
      setTimeout(() => setSyncMessage(null), 5000);
    }
  };

  return (
    <section className="my-10">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-3 border-b-2 border-blue-600">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-3 w-3 rounded-full bg-blue-600 animate-ping" />
            <h2 className="text-2xl sm:text-3xl font-black text-blue-900 tracking-tight uppercase">
              {t('results.latestTitle', 'Latest Lottery Results')}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 font-semibold">
            {t('results.latestSubtitle', 'Winning numbers updated live as cross-checked with gazette publications.')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3 self-start sm:self-auto">
          <button
            onClick={handleSync}
            disabled={syncing}
            className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-900 text-xs sm:text-sm font-bold border border-blue-300 rounded-lg transition-colors cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-blue-600 ${syncing ? 'animate-spin' : ''}`} />
            <span>{syncing ? t('results.syncing', 'Connecting...') : t('results.syncButton', 'Sync Official Results')}</span>
          </button>

          <button
            onClick={onViewAllLatest}
            className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-extrabold rounded-lg shadow-xs transition-colors uppercase tracking-wider cursor-pointer"
          >
            <span>{t('results.allLatestButton', 'All Today Results')}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {syncMessage && (
        <div className="mb-4 p-3 bg-blue-50 border border-blue-300 rounded-lg text-xs font-semibold text-blue-900 animate-in fade-in">
          {syncMessage}
        </div>
      )}

      {/* Grid of Results */}
      {results.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {results.map((res) => (
            <LotteryCard
              key={res.id}
              result={res}
              onViewDetails={onViewDetails}
              onCheckTicket={onCheckTicket}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-lg border-2 border-slate-200 p-6">
          <p className="text-sm font-bold text-slate-600">
            {t('results.noResultsToday', 'No lottery results have been recorded for today yet. Results appear immediately after official draw publication.')}
          </p>
        </div>
      )}
    </section>
  );
};
