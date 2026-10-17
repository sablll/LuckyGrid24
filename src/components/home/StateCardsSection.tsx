import React from 'react';
import { LotteryState } from '../../types/lottery';
import { Building2, ArrowRight } from 'lucide-react';
import { useTranslation } from '../../i18n/LanguageContext';

interface StateCardsSectionProps {
  states: LotteryState[];
  onSelectState: (stateCode: string) => void;
  onViewAllStates: () => void;
}

export const StateCardsSection: React.FC<StateCardsSectionProps> = ({
  states,
  onSelectState,
  onViewAllStates
}) => {
  const { t } = useTranslation();

  return (
    <section className="my-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-3 border-b-2 border-blue-600">
        <div>
          <div className="flex items-center gap-2">
            <Building2 className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl sm:text-3xl font-black text-blue-900 tracking-tight uppercase">
              {t('states.sectionTitle', 'State Lottery Information')}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 mt-1 font-semibold">
            {t('states.sectionSubtitle', 'Directory of legal, government-run state lotteries operating under Central Act 39 of 1998.')}
          </p>
        </div>

        <button
          onClick={onViewAllStates}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-extrabold rounded-lg shadow-xs transition-colors uppercase tracking-wider self-start sm:self-auto cursor-pointer"
        >
          <span>{t('states.viewAllButton', 'View All State Guides')}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {states.map(st => (
          <div
            key={st.code}
            onClick={() => onSelectState(st.code)}
            className="bg-white border-2 border-slate-200 hover:border-blue-600 rounded-lg p-5 cursor-pointer transition-all shadow-xs flex flex-col justify-between group"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-blue-600 text-white flex items-center justify-center font-black text-xs">
                    {st.code}
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-900 group-hover:text-blue-700 transition-colors">
                      {st.name}
                    </h3>
                    <span className="text-xs text-slate-500 font-medium">
                      {t('states.established', `Est. ${st.establishedYear}`, { year: st.establishedYear })}
                    </span>
                  </div>
                </div>

                <span className="text-[11px] font-bold text-blue-900 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                  {t('states.schemesCount', `${st.activeSchemesCount || 0} Daily Schemes`, { count: st.activeSchemesCount || 0 })}
                </span>
              </div>

              <div className="space-y-2 text-xs text-slate-600">
                <div className="font-medium">
                  <span className="font-bold text-slate-800">
                    {t('states.drawTimes', `Draw Timings: ${(st.drawTimings || []).join(', ')}`, { times: (st.drawTimings || []).join(', ') })}
                  </span>
                </div>
                <p className="line-clamp-2 text-slate-500 leading-relaxed font-medium">
                  {st.description}
                </p>
              </div>
            </div>

            <div className="pt-3 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-[11px] text-slate-500 font-mono-code font-semibold">
                Act 39/1998
              </span>
              <span className="text-blue-600 font-bold group-hover:translate-x-1 transition-transform inline-flex items-center gap-1">
                <span>{t('draws.viewDraws', 'View Draws')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
