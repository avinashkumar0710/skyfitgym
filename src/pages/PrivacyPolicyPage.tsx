import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { PageId } from '../types';
import { GYM_DETAILS } from '../data/gymData';
import { ShieldCheck, Lock, Database, Phone, MapPin } from 'lucide-react';

interface PrivacyPolicyPageProps {
  onNavigate: (page: PageId) => void;
  onOpenTrial: () => void;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ onNavigate, onOpenTrial }) => {
  return (
    <div className="bg-[#0A0A0A] min-h-screen text-white">
      <PageHeader
        pageId="privacy"
        title="PRIVACY"
        italicWord="POLICY"
        subtitle="How Sky Fit Gym Raipur collects, uses, and safeguards your contact details, workout logs, and website storage preferences."
        onNavigate={onNavigate}
      />

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="p-5 bg-[#0e0e0e] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-gray-300">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-orange-500 flex-shrink-0" />
              <span>
                Effective Date: <strong className="text-white">December 2026</strong> · Applicable to{' '}
                <strong className="text-white">Sky Fit Gym, Tatibandh, Raipur</strong>
              </span>
            </div>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('skyfit:open-cookie-preferences'))}
              className="px-3.5 py-2 border border-orange-500/40 text-orange-400 hover:bg-orange-500 hover:text-black text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Manage Cookie Preferences
            </button>
          </div>

          <div className="space-y-6 text-xs sm:text-sm text-gray-300 leading-relaxed font-sans">
            <div className="p-6 bg-[#0e0e0e] border border-white/10 space-y-3">
              <h2 className="text-lg font-black uppercase text-white font-display flex items-center gap-2">
                <Database className="w-4 h-4 text-orange-500" />
                <span>1. Information We Collect</span>
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong className="text-white">Trial Pass & Membership Inquiries:</strong> When you reserve a 1-Day Free Trial Pass or submit a plan inquiry, we collect your name, phone number, preferred workout program, preferred batch timing, and optional institutional eligibility note (such as AIIMS Raipur student/staff status).
                </li>
                <li>
                  <strong className="text-white">AI Fitness Assistant Conversations:</strong> Messages sent to our on-site chat widget are processed on our server (and optionally routed to Google Gemini APIs when configured) strictly to generate fitness and reception replies. Do not enter sensitive medical records or passwords in chat.
                </li>
                <li>
                  <strong className="text-white">Local Browser Storage (localStorage):</strong> Your dark/light theme choice, Workout Tracker exercise logs, Member Goal Tracker entries, and cookie consent choice are stored locally on your own device and are never uploaded to our servers.
                </li>
              </ul>
            </div>

            <div className="p-6 bg-[#0e0e0e] border border-white/10 space-y-3">
              <h2 className="text-lg font-black uppercase text-white font-display flex items-center gap-2">
                <Lock className="w-4 h-4 text-orange-500" />
                <span>2. How We Use & Protect Information</span>
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>To schedule and verify your complimentary trial workout pass or membership onboarding at our 4th-floor reception desk.</li>
                <li>To respond to phone, WhatsApp, or AI desk inquiries about batch timings, coaching, and AIIMS institutional concessions.</li>
                <li>We <strong className="text-white">never sell, rent, or trade</strong> your phone number or personal information to third-party marketers.</li>
                <li>Booking records on the application server are access-restricted and retained only as needed for front-desk follow-up.</li>
              </ul>
            </div>

            <div className="p-6 bg-[#0e0e0e] border border-white/10 space-y-3">
              <h2 className="text-lg font-black uppercase text-white font-display">
                3. Cookies, Analytics & Third-Party Embeds
              </h2>
              <p>
                Optional analytics cookies (Google Analytics 4, when enabled) are loaded <strong className="text-white">only after you click "Accept All"</strong> in our cookie consent banner. You can switch back to "Essential Only" anytime via the Cookie Preferences link in the footer.
              </p>
              <p>
                Pages displaying embedded interactive maps (
                <button
                  type="button"
                  onClick={() => onNavigate('location')}
                  className="text-orange-400 hover:underline font-medium"
                >
                  Location
                </button>
                ) and external fonts connect to Google services, which operate under Google’s privacy policy.
              </p>
            </div>

            <div className="p-6 bg-[#0e0e0e] border border-white/10 space-y-3">
              <h2 className="text-lg font-black uppercase text-white font-display">
                4. Your Rights & Contact Details
              </h2>
              <p>
                You may request correction or deletion of your trial inquiry record, or clear your browser’s local storage for tracker/theme data at any time. For privacy questions, contact our front desk:
              </p>
              <div className="pt-2 space-y-1.5 text-xs font-mono text-gray-200">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-orange-500" />
                  <span>{GYM_DETAILS.address}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-orange-500" />
                  <a href={`tel:${GYM_DETAILS.phoneRaw}`} className="text-orange-400 hover:underline">
                    {GYM_DETAILS.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
            <button
              type="button"
              onClick={() => onNavigate('terms')}
              className="text-xs font-bold uppercase tracking-wider text-orange-400 hover:text-orange-300 underline cursor-pointer"
            >
              Read Terms & Conditions &rarr;
            </button>
            <button
              type="button"
              onClick={onOpenTrial}
              className="px-6 py-3 bg-orange-500 hover:bg-orange-400 text-black font-bold text-xs uppercase tracking-widest cursor-pointer"
            >
              Claim Free 1-Day Trial
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
