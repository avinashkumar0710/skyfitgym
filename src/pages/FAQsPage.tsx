import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { FAQs } from '../components/FAQs';
import { PageId } from '../types';
import { ShieldCheck, Sparkles, MapPin, Clock, CreditCard, Dumbbell } from 'lucide-react';
import { GYM_DETAILS } from '../data/gymData';

interface FAQsPageProps {
  onNavigate: (page: PageId) => void;
  onOpenTrial: () => void;
}

export const FAQsPage: React.FC<FAQsPageProps> = ({
  onNavigate,
  onOpenTrial,
}) => {
  return (
    <div className="bg-[#0A0A0A] min-h-screen">
      <PageHeader
        pageId="faqs"
        title="HELP &"
        italicWord="FAQS"
        subtitle="Find instant answers to common member inquiries about membership pricing, batch timings, personal training, and 4th-floor amenities in Tatibandh, Raipur."
        onNavigate={onNavigate}
      />

      {/* Quick Value Badges */}
      <section className="bg-black/60 border-y border-white/10 py-6 faq-value-badges-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="p-3 border border-white/5 bg-[#0e0e0e] space-y-1 faq-value-badge-card">
              <span className="text-[10px] uppercase font-mono tracking-widest text-orange-500 font-bold block">
                Free Trial
              </span>
              <p className="text-xs font-bold text-white uppercase font-display">
                1-Day Free Pass
              </p>
            </div>

            <div className="p-3 border border-white/5 bg-[#0e0e0e] space-y-1 faq-value-badge-card">
              <span className="text-[10px] uppercase font-mono tracking-widest text-orange-500 font-bold block">
                Pricing
              </span>
              <p className="text-xs font-bold text-white uppercase font-display">
                Zero Hidden Charges
              </p>
            </div>

            <div className="p-3 border border-white/5 bg-[#0e0e0e] space-y-1 faq-value-badge-card">
              <span className="text-[10px] uppercase font-mono tracking-widest text-orange-500 font-bold block">
                Timings
              </span>
              <p className="text-xs font-bold text-white uppercase font-display">
                6:00 AM – 10:00 PM
              </p>
            </div>

            <div className="p-3 border border-white/5 bg-[#0e0e0e] space-y-1 faq-value-badge-card">
              <span className="text-[10px] uppercase font-mono tracking-widest text-orange-500 font-bold block">
                Location
              </span>
              <p className="text-xs font-bold text-white uppercase font-display">
                Opp. AIIMS Gate No. 1
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main FAQs Interactive Section */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FAQs
            onOpenTrial={onOpenTrial}
            onNavigate={onNavigate}
            showHeader={false}
          />
        </div>
      </section>

      {/* Quick Navigation Cards */}
      <section className="py-12 bg-black border-t border-white/10 faq-quick-nav-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <button
              type="button"
              onClick={() => onNavigate('memberships')}
              className="p-6 bg-[#0E0E0E] hover:bg-[#141414] border border-white/10 hover:border-orange-500 text-left transition-all group cursor-pointer faq-quick-nav-card"
            >
              <div className="w-8 h-8 bg-orange-500/10 text-orange-500 flex items-center justify-center mb-3">
                <CreditCard className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-white uppercase font-display group-hover:text-orange-400 transition-colors">
                View Membership Plans &rarr;
              </h4>
              <p className="text-xs text-gray-400 font-light mt-1">
                Explore monthly, quarterly, and annual gym subscription options.
              </p>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('schedule')}
              className="p-6 bg-[#0E0E0E] hover:bg-[#141414] border border-white/10 hover:border-orange-500 text-left transition-all group cursor-pointer faq-quick-nav-card"
            >
              <div className="w-8 h-8 bg-orange-500/10 text-orange-500 flex items-center justify-center mb-3">
                <Clock className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-white uppercase font-display group-hover:text-orange-400 transition-colors">
                Check Class Schedule &rarr;
              </h4>
              <p className="text-xs text-gray-400 font-light mt-1">
                Browse morning, evening, CrossFit, and Zumba batch hours.
              </p>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('location')}
              className="p-6 bg-[#0E0E0E] hover:bg-[#141414] border border-white/10 hover:border-orange-500 text-left transition-all group cursor-pointer faq-quick-nav-card"
            >
              <div className="w-8 h-8 bg-orange-500/10 text-orange-500 flex items-center justify-center mb-3">
                <MapPin className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-white uppercase font-display group-hover:text-orange-400 transition-colors">
                Directions & Parking &rarr;
              </h4>
              <p className="text-xs text-gray-400 font-light mt-1">
                Turn-by-turn guidance to 4th Floor Gagan Regency opposite AIIMS.
              </p>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
