import React from 'react';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { useTranslation } from '../i18n/LanguageContext';
import { IndependentResultNotice } from '../components/common/IndependentResultNotice';
import {
  Clock,
  Search,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  Calendar,
  Building2,
  FileCheck2,
  ExternalLink,
  Scale,
  Award,
  ArrowRight
} from 'lucide-react';
import { STATE_SEO_MAP } from '../utils/seoHelpers';

interface LotteryTimingsGuidePageProps {
  onNavigate: (path: string) => void;
  onOpenChecker: () => void;
}

export const LotteryTimingsGuidePage: React.FC<LotteryTimingsGuidePageProps> = ({
  onNavigate,
  onOpenChecker
}) => {
  const { t } = useTranslation();
  const breadcrumbItems = [
    { name: t('nav.home', 'Home'), url: '/' },
    { name: t('nav.timingsGuide', 'Indian Lottery Result Timings & Verification Guide') }
  ];

  const faqItems = [
    {
      question: 'What are the daily draw timings for Indian lotteries?',
      answer: 'The major daily draw timings in India are 1:00 PM (Dear Morning / Nagaland), 3:00 PM (Kerala State Lotteries), 6:00 PM (Dear Day / Punjab), and 8:00 PM (Dear Evening Sambad). Additional state draws in Goa, Sikkim, Mizoram, and Maharashtra take place between 11:55 AM and 7:30 PM.'
    },
    {
      question: 'Is there a Kerala lottery draw at 1:00 PM?',
      answer: 'No. The Directorate of Kerala State Lotteries does not conduct any 1:00 PM draw. All official Kerala state lottery draws begin daily at 3:00 PM at Gorky Bhavan, Thiruvananthapuram. Searchers looking for a 1:00 PM result in India are usually looking for the Nagaland State Dear Morning lottery (Dear Lottery Sambad).'
    },
    {
      question: 'How can I verify if my lottery ticket has won?',
      answer: 'To verify a ticket, match both the alphabetical series (e.g., 74A) and the 5-digit number against the official winning list. For lower-tier prizes (2nd to 5th prize), only the last 4 or 5 digits must match regardless of series. Always cross-reference numbers with the official State Gazette sheet.'
    },
    {
      question: 'Which Indian states legally permit lotteries?',
      answer: 'Under The Lotteries (Regulation) Act, 1998 (Central Act 39 of 1998), lotteries are permitted only in designated states: Kerala, Nagaland, Sikkim, Punjab, Goa, Maharashtra, Mizoram, Arunachal Pradesh, Meghalaya, and West Bengal. Lotteries are prohibited in other states.'
    },
    {
      question: 'What is the tax rate on lottery winnings in India?',
      answer: 'Under Section 194B of the Indian Income Tax Act, all lottery prize winnings exceeding ₹10,000 are subject to a flat 30% TDS (Tax Deducted at Source) plus applicable cess, deducted before disbursement.'
    }
  ];

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      'headline': 'Indian Lottery Result Timings & How to Check Results Online',
      'description': 'Comprehensive guide to Indian lottery result timings (1 PM, 3 PM, 6 PM, 8 PM), how to check and verify winning tickets online, and official state sources.',
      'url': 'https://www.myindialottery.online/lottery-timings-guide',
      'publisher': {
        '@type': 'Organization',
        'name': 'My India Lottery',
        'url': 'https://www.myindialottery.online'
      }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      'mainEntity': faqItems.map(item => ({
        '@type': 'Question',
        'name': item.question,
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': item.answer
        }
      }))
    }
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <SEOHead
        title="Indian Lottery Result Timings & How to Check Results Online | Draw Schedule & Verification Guide"
        description="Comprehensive guide to Indian lottery result timings (1 PM, 3 PM, 6 PM, 8 PM), how to verify winning tickets online, and official state directorate gazette sources."
        jsonLd={jsonLd}
        url="https://www.myindialottery.online/lottery-timings-guide"
      />

      <Breadcrumbs items={breadcrumbItems} onNavigate={onNavigate} />

      {/* Hero Header */}
      <div className="bg-white border-2 border-blue-600 rounded-lg p-6 sm:p-8 space-y-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 px-3.5 py-1 rounded-full text-xs font-bold text-blue-900">
            <Clock className="w-4 h-4 text-blue-600" />
            <span>Official Timings &amp; Verification Manual</span>
          </div>
          <button
            onClick={onOpenChecker}
            className="inline-flex items-center gap-1.5 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-1.5 rounded transition-colors shadow-2xs cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Verify Ticket Online</span>
          </button>
        </div>

        <div>
          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Indian Lottery Result Timings &amp; Verification Guide
          </h1>
          <p className="text-sm sm:text-base text-slate-600 font-medium mt-1 leading-relaxed">
            Understand official daily draw schedules (1:00 PM, 3:00 PM, 6:00 PM, 8:00 PM), step-by-step methods to verify tickets against published gazettes, and official state sources across India.
          </p>
        </div>
      </div>

      <IndependentResultNotice sourceDetail="State Lottery Directorates & Published Gazettes" />

      {/* Section 1: Daily Draw Timings */}
      <section className="bg-white border-2 border-slate-200 rounded-lg p-6 sm:p-8 space-y-6 shadow-xs">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-blue-900 tracking-tight flex items-center gap-2">
            <Clock className="w-5 h-5 text-blue-600" />
            Daily Indian Lottery Result Timings by State
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1 leading-relaxed">
            State-run paper lotteries in India adhere to strict time-slots regulated by the respective State Directorate of Lotteries under Central Act 39 of 1998.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 text-xs">
          {/* 1:00 PM */}
          <div className="p-4 rounded-lg bg-blue-50/70 border border-blue-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono-code font-black text-blue-900 text-sm">1:00 PM</span>
              <span className="bg-blue-600 text-white font-bold text-[10px] px-2 py-0.5 rounded uppercase">Daily</span>
            </div>
            <div className="font-extrabold text-slate-900 text-sm">Dear Morning Sambad (Nagaland / Sikkim)</div>
            <p className="text-slate-600 leading-relaxed">
              Schemes include Dear Narmada, Dear Respect, Dear Ganga, and Dear Meghna Morning. 1st prize is ₹1 Crore. Drawn at the Kohima/Gangtok draw hall.
            </p>
            <button
              onClick={() => onNavigate('/lottery-sambad-today')}
              className="text-blue-700 font-bold hover:underline inline-flex items-center gap-1 pt-1"
            >
              View 1:00 PM Results &rarr;
            </button>
          </div>

          {/* 3:00 PM */}
          <div className="p-4 rounded-lg bg-emerald-50/70 border border-emerald-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono-code font-black text-emerald-900 text-sm">3:00 PM</span>
              <span className="bg-emerald-600 text-white font-bold text-[10px] px-2 py-0.5 rounded uppercase">Daily</span>
            </div>
            <div className="font-extrabold text-slate-900 text-sm">Kerala State Lotteries</div>
            <p className="text-slate-600 leading-relaxed">
              Conducted daily at Gorky Bhavan, Near Vanross, Thiruvananthapuram. Includes Win-Win, Sthree Sakthi, Fifty-Fifty, Karunya Plus, Nirmal, and Karunya. 1st prize ₹70L–₹1 Crore.
            </p>
            <button
              onClick={() => onNavigate('/states/kerala-lottery-result')}
              className="text-emerald-800 font-bold hover:underline inline-flex items-center gap-1 pt-1"
            >
              View Kerala 3:00 PM Results &rarr;
            </button>
          </div>

          {/* 6:00 PM */}
          <div className="p-4 rounded-lg bg-amber-50/70 border border-amber-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono-code font-black text-amber-900 text-sm">6:00 PM</span>
              <span className="bg-amber-600 text-white font-bold text-[10px] px-2 py-0.5 rounded uppercase">Daily</span>
            </div>
            <div className="font-extrabold text-slate-900 text-sm">Dear Day &amp; Punjab State Lotteries</div>
            <p className="text-slate-600 leading-relaxed">
              Nagaland Dear Day schemes (Dear Desert, Dear Meghna, Dear Mountain) and Punjab Dear 100/200 Monthly draws. 1st prize ₹1 Crore to ₹50 Lakhs.
            </p>
            <button
              onClick={() => onNavigate('/dear-lottery-result-today')}
              className="text-amber-800 font-bold hover:underline inline-flex items-center gap-1 pt-1"
            >
              View 6:00 PM Dear Day Results &rarr;
            </button>
          </div>

          {/* 8:00 PM */}
          <div className="p-4 rounded-lg bg-indigo-50/70 border border-indigo-200 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono-code font-black text-indigo-900 text-sm">8:00 PM</span>
              <span className="bg-indigo-600 text-white font-bold text-[10px] px-2 py-0.5 rounded uppercase">Daily</span>
            </div>
            <div className="font-extrabold text-slate-900 text-sm">Dear Evening Sambad &amp; Goa Rajshree</div>
            <p className="text-slate-600 leading-relaxed">
              Prime-time evening draws including Dear Sandpiper, Dear Falcon, Dear Ostrich, and Goa Rajshree 50 Som Weekly.
            </p>
            <button
              onClick={() => onNavigate('/lottery-sambad-today')}
              className="text-indigo-800 font-bold hover:underline inline-flex items-center gap-1 pt-1"
            >
              View 8:00 PM Evening Results &rarr;
            </button>
          </div>
        </div>
      </section>

      {/* Section 2: Kerala 1 PM Clarification */}
      <section className="bg-blue-50 border-2 border-blue-600 rounded-lg p-6 sm:p-8 space-y-3 shadow-xs">
        <div className="flex items-center gap-2 text-blue-900 font-black text-base uppercase">
          <HelpCircle className="w-5 h-5 text-blue-600" />
          Search Query Clarification: Is There a Kerala Lottery Draw at 1:00 PM?
        </div>
        <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
          Many Indian lottery enthusiasts search online for <em>"Kerala lottery 1:00 p.m."</em> or <em>"Kerala lottery result 1 PM"</em>.
          However, <strong>the Government of Kerala Directorate of State Lotteries does not hold any draw at 1:00 PM</strong>.
        </p>
        <div className="bg-white p-4 rounded-lg border border-blue-200 text-xs text-slate-700 space-y-2 leading-relaxed">
          <p className="font-semibold text-slate-900">
            Key difference between Indian 1:00 PM and 3:00 PM draws:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>1:00 PM Draw:</strong> Conducted by the <em>Directorate of Nagaland State Lotteries</em> (popularly known as Dear Morning Sambad).
            </li>
            <li>
              <strong>3:00 PM Draw:</strong> Conducted by the <em>Directorate of Kerala State Lotteries</em> at Gorky Bhavan, Thiruvananthapuram.
            </li>
          </ul>
        </div>
        <div className="pt-2 flex flex-wrap gap-2 text-xs">
          <button
            onClick={() => onNavigate('/states/kerala-lottery-result')}
            className="px-3.5 py-1.5 bg-blue-600 text-white font-bold rounded hover:bg-blue-700 transition-colors cursor-pointer"
          >
            Check Kerala 3:00 PM Result Today
          </button>
          <button
            onClick={() => onNavigate('/dear-lottery-result-today')}
            className="px-3.5 py-1.5 bg-white text-blue-900 border border-blue-300 font-bold rounded hover:bg-blue-50 transition-colors cursor-pointer"
          >
            Check 1:00 PM Dear Lottery Result
          </button>
        </div>
      </section>

      {/* Section 3: How to Check & Verify Results */}
      <section className="bg-white border-2 border-slate-200 rounded-lg p-6 sm:p-8 space-y-6 shadow-xs">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-blue-900 tracking-tight flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-blue-600" />
            How to Check and Verify a Lottery Result Online
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1 leading-relaxed">
            Follow this 4-step checklist to accurately verify your lottery ticket against authentic state gazettes.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-4 text-xs">
          <div className="bg-slate-50 border border-slate-200 p-4 rounded-lg space-y-2">
            <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center font-black">
              1
            </div>
            <h3 className="font-extrabold text-slate-900 text-sm">Confirm Draw Date &amp; Time</h3>
            <p className="text-slate-600 leading-relaxed">
              Verify the date printed on your paper ticket matches the draw result date. Ensure you are checking the correct time slot (1 PM, 3 PM, 6 PM, or 8 PM).
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 p-4 rounded-lg space-y-2">
            <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center font-black">
              2
            </div>
            <h3 className="font-extrabold text-slate-900 text-sm">Match 1st Prize Series + Digits</h3>
            <p className="text-slate-600 leading-relaxed">
              The 1st Jackpot prize requires both the 2-digit alphabetical series (e.g. 74A) AND all 5 numeric digits to match identically.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 p-4 rounded-lg space-y-2">
            <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center font-black">
              3
            </div>
            <h3 className="font-extrabold text-slate-900 text-sm">Inspect Lower-Tier Digits</h3>
            <p className="text-slate-600 leading-relaxed">
              For 2nd, 3rd, 4th, and 5th tier prizes, only the last 4 or 5 digits must match, across any valid series published in the gazette.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 p-4 rounded-lg space-y-2">
            <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center font-black">
              4
            </div>
            <h3 className="font-extrabold text-slate-900 text-sm">Cross-Check Official Gazette</h3>
            <p className="text-slate-600 leading-relaxed">
              Always inspect the official state government gazette notification or download the gazette reference sheet before lodging any claim.
            </p>
          </div>
        </div>

        <div className="p-4 bg-slate-50 rounded-lg border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="font-semibold text-slate-700">
            Have a physical ticket in hand? Use our automated ticket digit checker tool:
          </div>
          <button
            onClick={onOpenChecker}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-extrabold uppercase rounded shadow-2xs cursor-pointer whitespace-nowrap self-start sm:self-auto"
          >
            Launch Ticket Checker
          </button>
        </div>
      </section>

      {/* Section 4: Official State Sources */}
      <section className="bg-white border-2 border-slate-200 rounded-lg p-6 sm:p-8 space-y-6 shadow-xs">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-blue-900 tracking-tight flex items-center gap-2">
            <Building2 className="w-5 h-5 text-blue-600" />
            Official Lottery Result Sources &amp; State Directorates
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1 leading-relaxed">
            All authentic lottery information in India originates from legal state government directorates:
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
          {Object.entries(STATE_SEO_MAP).map(([code, cfg]) => (
            <div key={code} className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 text-sm">{cfg.name} State Lottery</span>
                <span className="font-mono-code font-bold text-blue-900 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">{cfg.code}</span>
              </div>
              <p className="text-slate-600 text-[11px] leading-relaxed line-clamp-2">{cfg.directorate}</p>
              <div className="pt-1">
                <button
                  onClick={() => onNavigate(`/states/${cfg.slug}`)}
                  className="text-blue-700 hover:text-blue-900 font-bold text-xs inline-flex items-center gap-1"
                >
                  View State Directory &rarr;
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 5: FAQs */}
      <section className="bg-white border-2 border-slate-200 rounded-lg p-6 sm:p-8 space-y-6 shadow-xs">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-blue-900 tracking-tight flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-blue-600" />
            Frequently Asked Questions (FAQ)
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1 leading-relaxed">
            Quick answers to common questions about Indian state lotteries, schedules, and prize claims.
          </p>
        </div>

        <div className="divide-y divide-slate-200 text-xs sm:text-sm">
          {faqItems.map((faq, idx) => (
            <div key={idx} className="py-4 space-y-1.5 first:pt-0 last:pb-0">
              <h3 className="font-extrabold text-slate-900 text-sm sm:text-base">
                {faq.question}
              </h3>
              <p className="text-slate-600 leading-relaxed font-medium">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
