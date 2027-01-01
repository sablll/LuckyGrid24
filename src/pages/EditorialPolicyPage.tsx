import React from 'react';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { useTranslation } from '../i18n/LanguageContext';
import {
  FileCheck2,
  ShieldCheck,
  AlertCircle,
  Clock,
  Search,
  CheckCircle2,
  RefreshCw,
  ExternalLink
} from 'lucide-react';

export const EditorialPolicyPage: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <SEOHead
        title="Editorial Policy & How We Verify Results | My India Lottery"
        description="Learn how My India Lottery gathers, verifies, cross-checks, and publishes official Indian state lottery results with zero fabrication."
        url="https://www.myindialottery.online/editorial-policy"
      />

      <Breadcrumbs
        items={[
          { name: t('nav.home', 'Home'), url: '/' },
          { name: t('legal.editorialTitle', 'Editorial Policy & Verification Methodology') }
        ]}
      />

      {/* Header */}
      <div className="pb-6 border-b-2 border-blue-600">
        <div className="flex items-center gap-2">
          <FileCheck2 className="w-6 h-6 text-blue-600" />
          <h1 className="text-2xl sm:text-4xl font-black text-blue-900 tracking-tight uppercase">
            {t('legal.editorialTitle', 'Editorial Policy & Verification Methodology')}
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 font-semibold mt-1 max-w-2xl leading-relaxed">
          How we source, audit, transcribe, and correct Indian lottery results with strict accuracy and zero-fabrication standards.
        </p>
      </div>

      {/* Independent Status Banner */}
      <div className="bg-white border-2 border-blue-600 rounded-lg p-6 space-y-3 shadow-sm">
        <div className="flex items-center gap-2 text-blue-900 font-black text-base uppercase">
          <AlertCircle className="w-5 h-5 text-blue-600" />
          Independent Information Portal Disclosure
        </div>
        <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-semibold">
          My India Lottery is an independent informational and archival website. It is not an official government website and has no formal affiliation with any state government or state lottery directorate unless a verified statutory agreement establishes otherwise. We exist to provide accessible, searchable, and structured archives for the public.
        </p>
      </div>

      {/* Methodology Grid */}
      <div className="space-y-6 text-xs sm:text-sm text-slate-700 leading-relaxed">
        {/* Step 1 */}
        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-3 shadow-xs">
          <div className="flex items-center gap-2 text-blue-900 font-black text-base uppercase">
            <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs">
              1
            </span>
            <span>Primary Authorized Sources</span>
          </div>
          <p>
            We do not guess, estimate, predict, or invent lottery results. Every winning number published on My India Lottery originates from one of the following primary sources:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Official State Government Gazettes:</strong> Digital or printed gazette notifications released by the respective Directorate of State Lotteries (e.g., Kerala State Lotteries, Directorate of Nagaland State Lotteries, Directorate of Sikkim State Lotteries).
            </li>
            <li>
              <strong>Authorized Live Draw Broadcasts:</strong> Official draw proceedings conducted under the supervision of state-appointed judges and gazetted officers (such as Kerala lottery draws conducted at Gorky Bhavan, Thiruvananthapuram).
            </li>
            <li>
              <strong>Official State Directorate Result Bulletins:</strong> Official daily summary sheets issued by state lottery departments immediately following draw completion.
            </li>
          </ul>
        </div>

        {/* Step 2 */}
        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-3 shadow-xs">
          <div className="flex items-center gap-2 text-blue-900 font-black text-base uppercase">
            <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs">
              2
            </span>
            <span>Three-Tier Verification &amp; Transcription Process</span>
          </div>
          <p>
            To prevent clerical and typographical errors, our archival workflow enforces a strict three-tier check:
          </p>
          <div className="grid sm:grid-cols-3 gap-3 pt-2">
            <div className="p-3 bg-slate-50 border border-slate-200 rounded">
              <span className="font-bold text-slate-900 block mb-1">Tier 1: Capture</span>
              <span className="text-[11px] text-slate-600">
                Live draw transcript or official gazette PDF is downloaded directly from the authorized source.
              </span>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded">
              <span className="font-bold text-slate-900 block mb-1">Tier 2: Dual Entry</span>
              <span className="text-[11px] text-slate-600">
                1st prize, 2nd prize, consolation, and lower tier series are verified against the gazette text.
              </span>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded">
              <span className="font-bold text-slate-900 block mb-1">Tier 3: Audit Stamp</span>
              <span className="text-[11px] text-slate-600">
                Record is stamped with draw date, draw time, and verified timestamp with original source reference link.
              </span>
            </div>
          </div>
        </div>

        {/* Step 3 */}
        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-3 shadow-xs">
          <div className="flex items-center gap-2 text-blue-900 font-black text-base uppercase">
            <span className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs">
              3
            </span>
            <span>Clear Distinction: Official Data vs Editorial Analysis</span>
          </div>
          <p>
            We maintain an uncompromising separation between raw government data and our own editorial features:
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Official Data:</strong> Winning ticket numbers, series, draw numbers, prize amounts, and gazette references are displayed exactly as published by the directorate.
            </li>
            <li>
              <strong>Editorial Content:</strong> Explanatory articles, search tools, historical charts, frequency tables, and guides on how to claim prizes are clearly marked as editorial reference material authored by our team.
            </li>
          </ul>
        </div>

        {/* Step 4 */}
        <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-3 shadow-xs">
          <div className="flex items-center gap-2 text-blue-900 font-black text-base uppercase">
            <RefreshCw className="w-5 h-5 text-blue-600" />
            <span>Corrections, Errata &amp; Discrepancy Protocol</span>
          </div>
          <p>
            Despite our rigorous verification, if a discrepancy is identified between our website and an official government gazette:
          </p>
          <ol className="list-decimal pl-5 space-y-1.5">
            <li>We re-examine the official government gazette PDF immediately.</li>
            <li>If an error is discovered in our transcription, our database is updated instantly.</li>
            <li>The draw entry is stamped with an explicit correction note, indicating what was updated and the time of revision.</li>
            <li>In every scenario, the official printed or digitally signed state gazette takes legal precedence over any website information.</li>
          </ol>
          <p className="pt-2 font-medium">
            To report a discrepancy, email us at <a href="mailto:contact@myindialottery.online" className="text-blue-600 hover:underline font-bold">contact@myindialottery.online</a> with the state name, draw date, and draw number.
          </p>
        </div>
      </div>
    </div>
  );
};
