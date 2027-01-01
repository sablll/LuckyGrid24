import React from 'react';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { useTranslation } from '../i18n/LanguageContext';
import {
  ShieldCheck,
  Lock,
  Cookie,
  Eye,
  Server,
  ExternalLink,
  Mail,
  AlertCircle,
  Settings
} from 'lucide-react';

interface PrivacyPolicyPageProps {
  onOpenCookieSettings?: () => void;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ onOpenCookieSettings }) => {
  const { t } = useTranslation();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <SEOHead
        title="Privacy Policy | My India Lottery Data & Cookie Information"
        description="Read the official Privacy Policy for My India Lottery. Understand how we handle server logs, cookies, analytics, and third-party advertising transparency."
        url="https://www.myindialottery.online/privacy"
      />

      <Breadcrumbs
        items={[
          { name: t('nav.home', 'Home'), url: '/' },
          { name: t('legal.privacyTitle', 'Privacy Policy') }
        ]}
      />

      {/* Header */}
      <div className="pb-6 border-b-2 border-blue-600">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-blue-600" />
          <h1 className="text-2xl sm:text-4xl font-black text-blue-900 tracking-tight uppercase">
            {t('legal.privacyTitle', 'Privacy Policy')}
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-slate-600 font-semibold mt-1 max-w-2xl leading-relaxed">
          Last Updated: October 2026 • Effective Date: January 1, 2025
        </p>
      </div>

      {/* Summary Box */}
      <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-5 space-y-2 text-xs sm:text-sm text-slate-800">
        <div className="font-bold text-blue-900 flex items-center gap-2 text-sm uppercase">
          <AlertCircle className="w-4 h-4 text-blue-600" />
          Summary of Our Privacy Practices
        </div>
        <p>
          My India Lottery (<strong>https://www.myindialottery.online</strong>) is an independent informational and archival website. We do not require visitors to register an account, purchase subscriptions, or provide financial details. We collect minimal technical information (such as server access logs and basic aggregated analytics) to deliver fast, secure, and reliable lottery result lookups.
        </p>
      </div>

      {/* Main Sections */}
      <div className="space-y-6 text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
        {/* Section 1 */}
        <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-3 shadow-xs">
          <h2 className="text-base sm:text-lg font-black text-blue-900 uppercase flex items-center gap-2">
            <Eye className="w-5 h-5 text-blue-600" />
            1. Information We Collect
          </h2>
          <p>
            Because we do not offer ticket sales, wagering, or user accounts, we do not solicit or store names, home addresses, payment card details, bank information, or sensitive identity documents.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Voluntary Communications:</strong> When you send a message through our Contact Us form or email our editorial desk, we receive the name, email address, and message content you provide to respond to your inquiry or data correction request.
            </li>
            <li>
              <strong>Automated Technical Data:</strong> When you browse our site, our web servers automatically log standard network requests. This includes your IP address, browser type and version, operating system, referring URL, time stamp, and requested pages. These logs are used strictly for server health, DDoS defense, bot protection, and system performance diagnostics.
            </li>
            <li>
              <strong>Ticket Search Queries:</strong> Searches performed via our on-site Ticket Checker or Number Search are processed in memory and aggregated anonymously for frequency statistics; they are not linked to your personal identity.
            </li>
          </ul>
        </section>

        {/* Section 2 */}
        <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-3 shadow-xs">
          <h2 className="text-base sm:text-lg font-black text-blue-900 uppercase flex items-center gap-2">
            <Cookie className="w-5 h-5 text-blue-600" />
            2. Cookies and Local Storage
          </h2>
          <p>
            Cookies are small text files stored on your device by your browser. We use local storage and cookies strictly for the following purposes:
          </p>
          <div className="grid sm:grid-cols-3 gap-3 pt-2">
            <div className="p-3 bg-slate-50 border border-slate-200 rounded">
              <span className="font-bold text-slate-900 block mb-1">Essential / Technical</span>
              <span className="text-[11px] text-slate-600">
                Required for core navigation, layout preferences, and recording your cookie consent preferences.
              </span>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded">
              <span className="font-bold text-slate-900 block mb-1">Performance & Analytics</span>
              <span className="text-[11px] text-slate-600">
                Measures page load speeds, popular state result pages, and traffic trends to improve uptime and server response.
              </span>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded">
              <span className="font-bold text-slate-900 block mb-1">Advertising (Third-Party)</span>
              <span className="text-[11px] text-slate-600">
                May be used by third-party advertising partners (such as Google AdSense) if active, in accordance with applicable ad policies.
              </span>
            </div>
          </div>
          <div className="pt-2">
            {onOpenCookieSettings && (
              <button
                onClick={onOpenCookieSettings}
                className="inline-flex items-center gap-1.5 text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 px-3 py-1.5 rounded transition-colors cursor-pointer"
              >
                <Settings className="w-3.5 h-3.5" />
                <span>Adjust Cookie Preferences</span>
              </button>
            )}
          </div>
        </section>

        {/* Section 3: Google AdSense & Third-Party Advertising */}
        <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-3 shadow-xs">
          <h2 className="text-base sm:text-lg font-black text-blue-900 uppercase flex items-center gap-2">
            <Server className="w-5 h-5 text-blue-600" />
            3. Google AdSense & Third-Party Advertising Transparency
          </h2>
          <p>
            To support free public access to archival state lottery information, My India Lottery may display advertisements delivered by third-party vendors, including Google.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Google and the DoubleClick Cookie:</strong> Google, as a third-party vendor, uses cookies to serve ads on websites. Google&apos;s use of advertising cookies enables it and its partners to serve ads to users based on their visits to this site and/or other sites across the internet.
            </li>
            <li>
              <strong>User Opt-Out:</strong> Users may opt out of personalized advertising by visiting Google&apos;s <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-bold inline-flex items-center gap-1">Google Ads Settings <ExternalLink className="w-3 h-3" /></a> or by visiting <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-bold inline-flex items-center gap-1">aboutads.info <ExternalLink className="w-3 h-3" /></a>.
            </li>
            <li>
              <strong>Current Status Notice:</strong> If Google AdSense is pending review or in onboarding, advertising cookies are not deployed until explicitly approved and activated in compliance with Google AdSense Publisher Policies.
            </li>
          </ul>
        </section>

        {/* Section 4 */}
        <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-3 shadow-xs">
          <h2 className="text-base sm:text-lg font-black text-blue-900 uppercase flex items-center gap-2">
            <ExternalLink className="w-5 h-5 text-blue-600" />
            4. External Government Sources and Outbound Links
          </h2>
          <p>
            Our website contains outbound links to official state government gazettes, directorates of state lotteries, and official result bulletins (such as Kerala State Lotteries, Directorate of Nagaland State Lotteries, Directorate of Sikkim State Lotteries, etc.). Once you follow an external link to any third-party or government domain, you become subject to that external domain&apos;s own terms of service and privacy policies. We do not control or take responsibility for the privacy practices of external government portals.
          </p>
        </section>

        {/* Section 5 */}
        <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-3 shadow-xs">
          <h2 className="text-base sm:text-lg font-black text-blue-900 uppercase flex items-center gap-2">
            <Lock className="w-5 h-5 text-blue-600" />
            5. Data Security & Retention
          </h2>
          <p>
            We deploy standard security measures including SSL/TLS encryption (HTTPS), secure DNS configurations, and hardened infrastructure to safeguard information in transit. Routine server access logs are purged periodically in accordance with standard infrastructure lifecycle rules.
          </p>
        </section>

        {/* Section 6 */}
        <section className="bg-white border border-slate-200 rounded-lg p-6 space-y-3 shadow-xs">
          <h2 className="text-base sm:text-lg font-black text-blue-900 uppercase flex items-center gap-2">
            <Mail className="w-5 h-5 text-blue-600" />
            6. Your Privacy Rights & Contact Information
          </h2>
          <p>
            Depending on your jurisdiction, you have the right to request clarification on any data we hold regarding your inquiries, request erasure of messages sent via our contact form, or lodge feedback regarding privacy compliance.
          </p>
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-1 font-medium text-xs">
            <p className="font-bold text-slate-900">Privacy Desk &amp; Compliance Officer:</p>
            <p>My India Lottery Independent Archival Network</p>
            <p>Email: <a href="mailto:privacy@myindialottery.online" className="text-blue-600 hover:underline font-bold">privacy@myindialottery.online</a></p>
            <p>General Inquiries: <a href="mailto:contact@myindialottery.online" className="text-blue-600 hover:underline font-bold">contact@myindialottery.online</a></p>
          </div>
        </section>
      </div>
    </div>
  );
};
