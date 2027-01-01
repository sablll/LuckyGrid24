import React, { useState } from 'react';
import { SEOHead } from '../components/common/SEOHead';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { useTranslation } from '../i18n/LanguageContext';
import {
  Mail,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  MapPin,
  Phone,
  Send,
  Loader2,
  FileQuestion
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [inquiryId, setInquiryId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to submit inquiry. Please try again.');
      }

      setSubmitted(true);
      setInquiryId(data.inquiryId || null);
    } catch (err: any) {
      setSubmitError(err.message || 'An unexpected error occurred while sending your message.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <SEOHead
        title="Contact Us & Directorate Inquiries | My India Lottery"
        description="Get in touch with the My India Lottery editorial and archival team for inquiries, gazette corrections, or technical assistance."
        url="https://www.myindialottery.online/contact"
      />

      <Breadcrumbs
        items={[
          { name: t('nav.home', 'Home'), url: '/' },
          { name: t('legal.contactTitle', 'Contact Us') }
        ]}
      />

      {/* Header */}
      <div className="text-center space-y-3 pb-8 border-b-2 border-blue-600">
        <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 px-4 py-1.5 rounded-full text-xs text-blue-900 font-bold">
          <Mail className="w-4 h-4 text-blue-600" />
          Public Support &amp; Gazette Inquiries
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-blue-900 tracking-tight uppercase">
          {t('legal.contactTitle', 'Contact Us')}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed font-semibold">
          {t('legal.contactSub', 'Have a question about official draw publications or need assistance? Reach out to our public archival team.')}
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Contact Info & Policy */}
        <div className="space-y-6">
          <div className="bg-white border-2 border-slate-200 rounded-lg p-6 space-y-4 shadow-xs">
            <h2 className="text-lg font-black text-blue-900 uppercase">
              Archival Team Contact
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-medium">
              My India Lottery maintains an index of official state government lottery gazettes. For data correction requests, please include the state name, lottery scheme name, draw date, and draw number.
            </p>

            <div className="space-y-3 text-xs sm:text-sm text-slate-700 font-semibold pt-2 border-t border-slate-200">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-600 shrink-0" />
                <a href="mailto:contact@myindialottery.online" className="text-blue-900 hover:underline font-bold">
                  contact@myindialottery.online
                </a>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Zero-Fabrication Data Team (Online Operations)</span>
              </div>
            </div>

            {/* Clear Publisher Placeholders for Physical Address / Phone */}
            <div className="pt-3 border-t border-slate-200 space-y-2">
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                Publisher Contact Details Notice
              </div>
              <div className="p-2.5 bg-slate-50 border border-slate-200 rounded text-xs space-y-1 text-slate-600">
                <div className="flex items-start gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 mt-0.5 shrink-0" />
                  <span>
                    <strong>Registered Address:</strong> [Publisher Note: If displaying a physical business location, add your registered street address, city, and pin code here prior to AdSense application]
                  </span>
                </div>
                <div className="flex items-start gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-slate-400 mt-0.5 shrink-0" />
                  <span>
                    <strong>Telephone:</strong> [Publisher Note: If providing a telephone helpline, add your verified customer support phone number here]
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg space-y-2 text-xs text-slate-700">
            <div className="font-bold text-blue-900 flex items-center gap-1.5 uppercase">
              <AlertCircle className="w-4 h-4 text-blue-600" />
              Notice on Ticket Purchases
            </div>
            <p className="text-xs leading-relaxed text-slate-600 font-medium">
              Please note that we are strictly an informational portal. We do not sell lottery tickets, accept wagers, or distribute prize claims. For prize disbursements, please contact the respective State Lottery Directorate.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white border-2 border-slate-200 rounded-lg p-6 shadow-xs">
          {submitted ? (
            <div className="p-8 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center mx-auto text-blue-600">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-black text-blue-900">
                Message Received
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-xs mx-auto font-medium">
                Thank you for contacting My India Lottery. Our archival and editorial team has recorded your message.
              </p>
              {inquiryId && (
                <div className="text-[11px] font-mono text-slate-500 bg-slate-50 border border-slate-200 py-1 px-2 rounded inline-block">
                  Reference ID: {inquiryId}
                </div>
              )}
              <div>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', subject: '', message: '' });
                  }}
                  className="mt-4 px-5 py-2.5 bg-blue-600 text-white text-xs font-bold uppercase rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="text-lg font-black text-blue-900 uppercase">
                Send an Inquiry
              </h2>

              {submitError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                  <span>{submitError}</span>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  {t('contact.nameLabel', 'Your Name')} *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={t('contact.namePlaceholder', 'Enter your name')}
                  disabled={isSubmitting}
                  className="w-full bg-white border-2 border-slate-300 rounded-lg px-3 py-2 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-blue-600 disabled:bg-slate-100"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  {t('contact.emailLabel', 'Email Address')} *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder={t('contact.emailPlaceholder', 'Enter your email')}
                  disabled={isSubmitting}
                  className="w-full bg-white border-2 border-slate-300 rounded-lg px-3 py-2 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-blue-600 disabled:bg-slate-100"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  {t('contact.subjectLabel', 'Subject')}
                </label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder={t('contact.subjectPlaceholder', 'e.g. Draw result question or gazette feedback')}
                  disabled={isSubmitting}
                  className="w-full bg-white border-2 border-slate-300 rounded-lg px-3 py-2 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-blue-600 disabled:bg-slate-100"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 mb-1">
                  {t('contact.messageLabel', 'Message')} *
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder={t('contact.messagePlaceholder', 'Type your message, state draw date, or inquiry here...')}
                  disabled={isSubmitting}
                  className="w-full bg-white border-2 border-slate-300 rounded-lg px-3 py-2 text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-blue-600 resize-none disabled:bg-slate-100"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-black uppercase tracking-wider rounded-lg transition-colors shadow-xs cursor-pointer disabled:bg-blue-400 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>{t('contact.submitting', 'Submitting Message...')}</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>{t('contact.submitButton', 'Send Message')}</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
