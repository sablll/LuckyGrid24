import React, { useEffect, useState } from 'react';
import { HeroQuickSearch } from '../components/home/HeroQuickSearch';
import { TodayResultsSection } from '../components/home/TodayResultsSection';
import { UpcomingDrawsSection } from '../components/home/UpcomingDrawsSection';
import { StateCardsSection } from '../components/home/StateCardsSection';
import { LoadingState } from '../components/common/LoadingState';
import { ErrorState } from '../components/common/ErrorState';
import { SEOHead } from '../components/common/SEOHead';
import { LotteryResult, LotteryState, UpcomingDraw } from '../types/lottery';
import { fetchTodayResults, fetchStates, fetchUpcomingDraws } from '../services/api';
import { STATE_SEO_MAP } from '../utils/seoHelpers';
import { useTranslation } from '../i18n/LanguageContext';
import {
  ShieldCheck,
  FileCheck2,
  Scale,
  Info,
  Sparkles,
  Trophy,
  Clock,
  ChevronRight,
  ExternalLink,
  Search,
  Calendar,
  Building2
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onOpenChecker: () => void;
  onSelectDraw: (drawId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenChecker, onSelectDraw }) => {
  const { t } = useTranslation();
  const [todayResults, setTodayResults] = useState<LotteryResult[]>([]);
  const [states, setStates] = useState<LotteryState[]>([]);
  const [upcomingDraws, setUpcomingDraws] = useState<UpcomingDraw[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const formattedToday = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const loadHomeData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [todayResp, statesResp, upcomingResp] = await Promise.all([
        fetchTodayResults(),
        fetchStates(),
        fetchUpcomingDraws()
      ]);
      setTodayResults(todayResp.data);
      setStates(statesResp.data);
      setUpcomingDraws(upcomingResp.data);
    } catch (err: any) {
      setError(err.message || 'Failed to load home data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHomeData();
  }, []);

  const jsonLdHome = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    'name': 'My India Lottery',
    'url': 'https://www.myindialottery.online',
    'description': 'Lottery Result Today | Lottery Sambad | Indian State Lottery Results. Live winning numbers for Kerala, Nagaland, Sikkim, Goa, Punjab, West Bengal & Dear 1 PM, 6 PM, 8 PM draws.',
    'potentialAction': {
      '@type': 'SearchAction',
      'target': 'https://www.myindialottery.online/search?q={search_term_string}',
      'query-input': 'required name=search_term_string'
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      <SEOHead
        title="All India Lottery Result Today | Indian State Lottery Results & Draw Schedule"
        description="Check all India lottery results today with live winning numbers for Kerala 3 PM, Nagaland Sambad 1 PM, 6 PM, 8 PM, Sikkim, and Punjab. Cross-checked with official state gazettes."
        jsonLd={jsonLdHome}
        url="https://www.myindialottery.online/"
      />

      {/* Hero Quick Search Bar */}
      <HeroQuickSearch
        onSearchSubmit={(q) => onNavigate(`/search?q=${encodeURIComponent(q)}`)}
        onOpenChecker={onOpenChecker}
        onSelectState={(code) => {
          const cfg = STATE_SEO_MAP[code.toUpperCase()];
          onNavigate(cfg ? `/states/${cfg.slug}` : `/states/${code.toLowerCase()}`);
        }}
      />

      {/* SEO Quick Jump Chips */}
      <section className="bg-blue-50/80 border border-blue-200 rounded-lg p-3 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-black text-blue-900 uppercase">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <span>{t('home.trending', 'Trending Searches Today:')}</span>
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            <button
              onClick={() => onNavigate('/lottery-sambad-today')}
              className="px-3 py-1 bg-white hover:bg-blue-600 hover:text-white text-blue-900 font-bold rounded-md border border-blue-200 transition-colors shadow-2xs cursor-pointer"
            >
              {t('nav.lotterySambad', 'Lottery Sambad Today')}
            </button>
            <button
              onClick={() => onNavigate('/dear-lottery-result-today')}
              className="px-3 py-1 bg-white hover:bg-blue-600 hover:text-white text-blue-900 font-bold rounded-md border border-blue-200 transition-colors shadow-2xs cursor-pointer"
            >
              {t('nav.dearLottery', 'Dear Lottery Result Today')}
            </button>
            <button
              onClick={() => onNavigate('/states/nagaland-lottery-result')}
              className="px-3 py-1 bg-white hover:bg-blue-600 hover:text-white text-blue-900 font-bold rounded-md border border-blue-200 transition-colors shadow-2xs cursor-pointer"
            >
              Nagaland Lottery Result Today
            </button>
            <button
              onClick={() => onNavigate('/states/kerala-lottery-result')}
              className="px-3 py-1 bg-white hover:bg-blue-600 hover:text-white text-blue-900 font-bold rounded-md border border-blue-200 transition-colors shadow-2xs cursor-pointer"
            >
              Kerala Lottery Result Today
            </button>
            <button
              onClick={() => onNavigate('/states/west-bengal-lottery-result')}
              className="px-3 py-1 bg-white hover:bg-blue-600 hover:text-white text-blue-900 font-bold rounded-md border border-blue-200 transition-colors shadow-2xs cursor-pointer"
            >
              West Bengal Lottery Result
            </button>
            <button
              onClick={() => onNavigate('/states/sikkim-lottery-result')}
              className="px-3 py-1 bg-white hover:bg-blue-600 hover:text-white text-blue-900 font-bold rounded-md border border-blue-200 transition-colors shadow-2xs cursor-pointer"
            >
              Sikkim Lottery Result
            </button>
            <button
              onClick={() => onNavigate('/lottery-sambad-old-result')}
              className="px-3 py-1 bg-white hover:bg-blue-600 hover:text-white text-slate-800 font-bold rounded-md border border-slate-300 transition-colors shadow-2xs cursor-pointer"
            >
              {t('nav.oldResults', 'Old Sambad Result')}
            </button>
          </div>
        </div>
      </section>

      {loading ? (
        <LoadingState message={t('home.fetchingResults', "Fetching today's verified draw results...")} />
      ) : error ? (
        <ErrorState message={error} onRetry={loadHomeData} />
      ) : (
        <>
          {/* Today's Results Grid */}
          <TodayResultsSection
            results={todayResults}
            onViewDetails={onSelectDraw}
            onCheckTicket={onSelectDraw}
            onViewAllLatest={() => onNavigate('/lottery-result-today')}
            onRefresh={loadHomeData}
          />

          {/* Upcoming Draws Grid */}
          <UpcomingDrawsSection
            draws={upcomingDraws}
            onSelectState={(code) => {
              const cfg = STATE_SEO_MAP[code.toUpperCase()];
              onNavigate(cfg ? `/states/${cfg.slug}` : `/states/${code.toLowerCase()}`);
            }}
          />

          {/* State-wise Lottery Directory Cards */}
          <StateCardsSection
            states={states}
            onSelectState={(code) => {
              const cfg = STATE_SEO_MAP[code.toUpperCase()];
              onNavigate(cfg ? `/states/${cfg.slug}` : `/states/${code.toLowerCase()}`);
            }}
            onViewAllStates={() => onNavigate('/states')}
          />

          {/* Comprehensive SEO Informational Section */}
          <section className="bg-white border-2 border-slate-200 rounded-lg p-6 sm:p-8 space-y-6 shadow-xs">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-blue-900 tracking-tight">
                {t('home.infoTitle', 'Indian State Lottery Results & Daily Draw Schedule')}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium leading-relaxed">
                {t(
                  'home.welcomeIntro',
                  'Welcome to My India Lottery, an independent informational website providing lottery results, draw information, archives, and result references collected and cross-checked from publicly available official sources.'
                )}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-4 text-xs">
              <div className="bg-slate-50 border border-slate-200 p-4 rounded-lg space-y-2">
                <div className="font-black text-blue-900 text-sm flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-blue-600" />
                  Lottery Sambad (1 PM, 6 PM, 8 PM)
                </div>
                <p className="text-slate-600 leading-relaxed">
                  {t(
                    'home.sambadCardDesc',
                    'Daily Nagaland & Sikkim Dear lottery draws conducted at 1:00 PM (Dear Morning), 6:00 PM (Dear Day), and 8:00 PM (Dear Evening) offering a 1st prize of ₹1 Crore.'
                  )}
                </p>
                <button
                  onClick={() => onNavigate('/lottery-sambad-today')}
                  className="text-blue-700 font-extrabold flex items-center gap-1 hover:underline pt-1 cursor-pointer"
                >
                  {t('home.viewSambadResults', 'View Lottery Sambad Results')} &rarr;
                </button>
              </div>

              <div className="bg-slate-50 border border-slate-200 p-4 rounded-lg space-y-2">
                <div className="font-black text-blue-900 text-sm flex items-center gap-1.5">
                  <Trophy className="w-4 h-4 text-yellow-600" />
                  Kerala State Lotteries (3 PM)
                </div>
                <p className="text-slate-600 leading-relaxed">
                  {t(
                    'home.keralaCardDesc',
                    'Conducted daily at Gorky Bhavan, Thiruvananthapuram at 3:00 PM including Win-Win, Fifty-Fifty, Sthree Sakthi, Nirmal, Karunya & Thiruvonam Bumper.'
                  )}
                </p>
                <button
                  onClick={() => onNavigate('/states/kerala-lottery-result')}
                  className="text-blue-700 font-extrabold flex items-center gap-1 hover:underline pt-1 cursor-pointer"
                >
                  {t('home.viewKeralaGazette', 'View Kerala Lottery Gazette')} &rarr;
                </button>
              </div>

              <div className="bg-slate-50 border border-slate-200 p-4 rounded-lg space-y-2">
                <div className="font-black text-blue-900 text-sm flex items-center gap-1.5">
                  <Building2 className="w-4 h-4 text-blue-600" />
                  Punjab, Goa &amp; Eastern States
                </div>
                <p className="text-slate-600 leading-relaxed">
                  {t(
                    'home.otherStatesDesc',
                    'Access draw results for Punjab Dear 100 Monthly, Goa Rajshree 50/200, Mizoram Golden King, Maharashtra Gajlaxmi, and Arunachal Singam Peak draws.'
                  )}
                </p>
                <button
                  onClick={() => onNavigate('/states')}
                  className="text-blue-700 font-extrabold flex items-center gap-1 hover:underline pt-1 cursor-pointer"
                >
                  {t('home.browseAll10States', 'Browse All 10 States')} &rarr;
                </button>
              </div>
            </div>

            {/* Daily Draw Timings & Search Clarifications Callout */}
            <div className="pt-4 border-t border-slate-200">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div className="text-xs font-black uppercase text-blue-900 tracking-wider flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-blue-600" />
                  <span>{t('timings.clarificationsTitle', 'Indian Lottery Result Timings & Search Clarifications')}</span>
                </div>
                <button
                  onClick={() => onNavigate('/lottery-timings-guide')}
                  className="text-xs font-extrabold text-blue-700 hover:text-blue-900 hover:underline flex items-center gap-1 self-start sm:self-auto cursor-pointer"
                >
                  <span>{t('timings.readCompleteGuide', 'Read Complete Timings & Verification Guide')}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
                <div className="bg-slate-50 border border-slate-200 p-3 rounded-lg">
                  <div className="font-black text-blue-900 font-mono-code">1:00 PM Draw</div>
                  <div className="font-bold text-slate-800 text-[11px] mt-0.5">Nagaland Dear Morning</div>
                  <div className="text-[11px] text-slate-600 mt-0.5">Dear Narmada, Ganga, Respect schemes.</div>
                </div>
                <div className="bg-slate-50 border border-slate-200 p-3 rounded-lg">
                  <div className="font-black text-blue-900 font-mono-code">3:00 PM Draw</div>
                  <div className="font-bold text-slate-800 text-[11px] mt-0.5">Kerala State Lotteries</div>
                  <div className="text-[11px] text-slate-600 mt-0.5">Note: Kerala draws occur at 3 PM (not 1 PM).</div>
                </div>
                <div className="bg-slate-50 border border-slate-200 p-3 rounded-lg">
                  <div className="font-black text-blue-900 font-mono-code">6:00 PM Draw</div>
                  <div className="font-bold text-slate-800 text-[11px] mt-0.5">Dear Day &amp; Punjab</div>
                  <div className="text-[11px] text-slate-600 mt-0.5">Dear Desert, Meghna, Punjab Dear 100/200.</div>
                </div>
                <div className="bg-slate-50 border border-slate-200 p-3 rounded-lg">
                  <div className="font-black text-blue-900 font-mono-code">8:00 PM Draw</div>
                  <div className="font-bold text-slate-800 text-[11px] mt-0.5">Dear Evening Sambad</div>
                  <div className="text-[11px] text-slate-600 mt-0.5">Dear Falcon, Sandpiper, Seagull Evening.</div>
                </div>
              </div>
            </div>

            {/* Quick State Grid */}
            <div className="pt-4 border-t border-slate-200">
              <div className="text-xs font-black uppercase text-blue-900 tracking-wider mb-3">
                {t('home.stateHubsTitle', 'State Lottery Result Hubs')}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
                {Object.entries(STATE_SEO_MAP).map(([code, cfg]) => (
                  <button
                    key={code}
                    onClick={() => onNavigate(`/states/${cfg.slug}`)}
                    className="p-2 text-left rounded bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-300 font-bold text-slate-800 transition-colors cursor-pointer truncate"
                  >
                    {cfg.name} Lottery Result
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Legal Information & Gazette Banner */}
          <section className="my-8 bg-white border border-slate-200 rounded-lg p-6 sm:p-8 shadow-xs">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-blue-700" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 mb-1">
                    {t('home.officialCrossCheckingTitle', 'Official Source Cross-Checking')}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {t('home.officialCrossCheckingDesc', 'Every result is cross-checked against publicly available official state government directorate publications and gazette records.')}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0">
                  <Scale className="w-5 h-5 text-blue-700" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 mb-1">
                    {t('home.centralActTitle', 'Central Act 39 of 1998')}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {t('home.centralActDesc', 'Lotteries in India are strictly regulated under The Lotteries (Regulation) Act, 1998, permitted only in designated authorized states.')}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0">
                  <Info className="w-5 h-5 text-blue-700" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 mb-1">
                    {t('home.strictInfoOnlyTitle', 'Strict Information-Only')}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {t('home.strictInfoOnlyDesc', 'This portal sells no tickets and facilitates no gambling. We provide open public archives and verification tools.')}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
};
