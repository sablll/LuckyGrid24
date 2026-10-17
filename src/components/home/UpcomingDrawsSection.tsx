import React from 'react';
import { UpcomingDraw } from '../../types/lottery';
import { Clock, Trophy, Calendar } from 'lucide-react';
import { useTranslation } from '../../i18n/LanguageContext';

interface UpcomingDrawsSectionProps {
  draws: UpcomingDraw[];
  onSelectState?: (stateCode: string) => void;
}

export const UpcomingDrawsSection: React.FC<UpcomingDrawsSectionProps> = ({ draws, onSelectState }) => {
  const { t } = useTranslation();

  return (
    <section className="my-10">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 pb-3 border-b-2 border-blue-600">
        <div>
          <div className="flex items-center gap-2">
            <Clock className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl sm:text-3xl font-black text-blue-900 tracking-tight uppercase">
              {t('draws.upcomingTitle', 'Upcoming Draws')}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 font-semibold">
            {t('draws.upcomingSubtitle', 'Scheduled lottery draws and official gazette timings across India.')}
          </p>
        </div>
        <div className="text-xs font-bold text-blue-900 self-start sm:self-auto bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-200">
          {t('draws.officialScheduleBadge', 'Official Daily Schedule')}
        </div>
      </div>

      {/* Grid of Draws */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {draws.map(draw => (
          <div
            key={draw.id}
            onClick={() => onSelectState && onSelectState(draw.stateCode)}
            className={`bg-white border-2 border-slate-200 hover:border-blue-600 rounded-lg p-5 transition-all shadow-xs flex flex-col justify-between ${
              onSelectState ? 'cursor-pointer' : ''
            }`}
          >
            <div>
              {/* Top Meta Bar */}
              <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-200 text-xs">
                <span className="font-extrabold text-xs uppercase px-2.5 py-0.5 rounded bg-blue-600 text-white">
                  {draw.stateName}
                </span>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-900 bg-blue-50 px-2.5 py-0.5 rounded border border-blue-200 font-mono-code">
                  <Clock className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  <span>{draw.drawTime}</span>
                </div>
              </div>

              {/* Title & Frequency */}
              <div className="mt-3.5 mb-3.5">
                <h3 className="text-base sm:text-lg font-black text-slate-900 leading-tight mb-1">
                  {draw.lotteryName}
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  {t('draws.frequencyDaily', 'Daily Authorized Draw')}
                </p>
              </div>

              {/* Prize Badge */}
              <div className="bg-blue-50 rounded-lg p-3 border border-blue-200 mb-2">
                <div className="text-[11px] font-bold text-blue-800 uppercase flex items-center gap-1">
                  <Trophy className="w-3.5 h-3.5 text-blue-600" />
                  <span>{t('results.firstPrizeJackpot', '1st Prize (Jackpot)')}</span>
                </div>
                <div className="text-base font-black text-blue-900 font-mono-code mt-0.5">
                  {draw.firstPrize}
                </div>
              </div>
            </div>

            {/* Action Row */}
            <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-semibold">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-blue-600" />
                <span>{draw.drawDate}</span>
              </span>
              <span className="text-blue-600 font-bold hover:underline">
                {t('draws.viewDraws', 'View State Schedule')} &rarr;
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
