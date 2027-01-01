import React from 'react';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { useTranslation } from '../i18n/LanguageContext';
import {
  Scale,
  AlertTriangle,
  FileCheck2,
  ShieldAlert,
  Info,
  ExternalLink,
  Mail
} from 'lucide-react';

export const TermsPage: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <SEOHead
        title="Terms and Conditions | My India Lottery Terms of Service"
        description="Review the Terms and Conditions for using My India Lottery. Understand terms regarding informational use, third-party government data, and liability."
        url="https://www.myindialottery.online/terms"
      />

      <Breadcrumbs
        items={[
          { name: t('nav.home', 'Home'), url: '/' },
          { name: t('legal.termsTitle', 'Terms and Conditions') }
        ]}
      />

      {/* Header */}
      <div className="pb-6 border-b-2 border-blue-600">
        <div className="flex items-center gap-2">
          <Scale className="w-6 h-6 text-blue-600" />
          <h1 className="text-2xl sm:text-4xl font-black text-blue-900 tracking-tight uppercase">
            {t('legal.termsTitle', 'Terms and Conditions')}
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 font-semibold mt-1 max-w-2xl leading-relaxed">
          Last Updated: October 2026 • Please read these terms carefully before using our informational service.
        </p>
      </div>

      {/* Mandatory Clarification Box */}
      <div className="bg-white border-2 border-blue-600 rounded-lg p-6 space-y-3 shadow-sm">
        <div className="flex items-center gap-2 text-blue-900 font-black text-base uppercase">
          <Info className="w-5 h-5 text-blue-600" />
          Core Principle: Independent Information Only
        </div>
        <p className="font-bold text-slate-900 text-xs sm:text-sm leading-relaxed">
          My India Lottery (https://www.myindialottery.online) is an independent informational and archival website. We do not organize, operate, promote, sell tickets for, or process prize claims for any lottery. All lottery information is compiled from publicly published state government gazettes and official announcements for public research and convenience.
        </p>
      </div>

      {/* Terms Sections */}
      <div className="space-y-6 text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
        {/* Section 1 */}
        <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-3 shadow-xs">
          <h2 className="text-base sm:text-lg font-black text-blue-900 uppercase">
            1. Acceptance of Terms
          </h2>
          <p>
            By accessing or using this website, you confirm that you have read, understood, and agreed to be bound by these Terms and Conditions and our Privacy Policy. If you do not agree to these terms, please do not use our website.
          </p>
        </section>

        {/* Section 2 */}
        <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-3 shadow-xs">
          <h2 className="text-base sm:text-lg font-black text-blue-900 uppercase">
            2. Informational Purpose &amp; Verification Requirement
          </h2>
          <p>
            The winning numbers, draw schedules, prize breakdowns, and lottery statistics presented on this website are provided strictly for informational reference.
          </p>
          <div className="p-4 bg-amber-50 border-l-4 border-amber-500 rounded text-slate-800 space-y-2">
            <p className="font-bold">
              Mandatory Gazette Verification Before Any Claim or Ticket Disposal:
            </p>
            <p className="text-xs">
              Draw participants must verify their ticket numbers directly against the official Government Gazette issued by the relevant State Directorate of Lotteries. Never discard a ticket or attempt to claim a prize based solely on numbers viewed on an unofficial or third-party web page.
            </p>
          </div>
        </section>

        {/* Section 3 */}
        <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-3 shadow-xs">
          <h2 className="text-base sm:text-lg font-black text-blue-900 uppercase">
            3. Accuracy and Availability of Third-Party Data
          </h2>
          <p>
            While our team exercises high diligence to extract and cross-reference lottery results from official government gazettes promptly, we cannot guarantee that the website will always be completely free from mechanical, clerical, typographical, or technical transmission errors. In the event of any discrepancy between data displayed on this website and the official printed or digital state gazette, the official gazette published by the Directorate of State Lotteries shall take absolute precedence.
          </p>
        </section>

        {/* Section 4 */}
        <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-3 shadow-xs">
          <h2 className="text-base sm:text-lg font-black text-blue-900 uppercase">
            4. Statutory Compliance &amp; Territorial Restrictions
          </h2>
          <p>
            Lotteries in India are governed by <strong>The Lotteries (Regulation) Act, 1998</strong> and the respective rules framed by state governments.
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Lottery games are legally operated by only certain authorized state governments (including Kerala, Nagaland, Sikkim, Punjab, Goa, Mizoram, Maharashtra, Arunachal Pradesh, Meghalaya, and West Bengal).</li>
            <li>Several Indian states prohibit the sale and distribution of lottery tickets within their territorial borders. It is the sole responsibility of the user to comply with local state laws.</li>
            <li>Lottery ticket purchase and participation is strictly prohibited for individuals under the age of 18 (minors).</li>
          </ul>
        </section>

        {/* Section 5 */}
        <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-3 shadow-xs">
          <h2 className="text-base sm:text-lg font-black text-blue-900 uppercase">
            5. Limitation of Liability Within Applicable Law
          </h2>
          <p>
            To the fullest extent permitted by applicable Indian law, My India Lottery, its authors, operators, and affiliates shall not be liable for any direct, indirect, incidental, consequential, special, or exemplary damages, including but not limited to loss of profits, claims, uncollected prizes, or travel expenses arising from the use of, or inability to use, information provided on this platform.
          </p>
          <p>
            We do not claim immunity from non-waivable statutory rights granted to consumers under applicable law; however, visitors acknowledge that this platform is a free informational directory and that official state lotteries are governed exclusively by their respective statutory directors and appointed gazette officers.
          </p>
        </section>

        {/* Section 6 */}
        <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-3 shadow-xs">
          <h2 className="text-base sm:text-lg font-black text-blue-900 uppercase">
            6. Intellectual Property &amp; Acceptable Use
          </h2>
          <p>
            Official state lottery scheme names, logos, draw numbers, and published gazette winning sequences belong to their respective state governments and directorates. The original formatting, design, searchable indexing, code, analytical articles, and editorial guides on My India Lottery are protected by intellectual property laws.
          </p>
          <p>
            You may view, share, and print results for personal, non-commercial reference. Automated scraping, bulk harvesting, or reselling of this compiled dataset without explicit permission is strictly prohibited.
          </p>
        </section>

        {/* Section 7 */}
        <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-3 shadow-xs">
          <h2 className="text-base sm:text-lg font-black text-blue-900 uppercase">
            7. Contact Information
          </h2>
          <p>
            For questions regarding these Terms and Conditions or to report data discrepancies:
          </p>
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg font-medium text-xs space-y-1">
            <p className="font-bold text-slate-900">My India Lottery Editorial &amp; Legal Desk</p>
            <p>Email: <a href="mailto:legal@myindialottery.online" className="text-blue-600 hover:underline font-bold">legal@myindialottery.online</a></p>
            <p>General Inquiries: <a href="mailto:contact@myindialottery.online" className="text-blue-600 hover:underline font-bold">contact@myindialottery.online</a></p>
          </div>
        </section>
      </div>
    </div>
  );
};
