import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { PageId } from '../types';
import { GYM_DETAILS } from '../data/gymData';
import { FileText, AlertTriangle, Dumbbell, Phone } from 'lucide-react';

interface TermsPageProps {
  onNavigate: (page: PageId) => void;
  onOpenTrial: () => void;
}

export const TermsPage: React.FC<TermsPageProps> = ({ onNavigate, onOpenTrial }) => {
  return (
    <div className="bg-[#0A0A0A] min-h-screen text-white">
      <PageHeader
        pageId="terms"
        title="TERMS &"
        italicWord="CONDITIONS"
        subtitle="Membership rules, 1-day trial terms, freeze guidelines, and health disclaimers for Sky Fit Gym Raipur."
        onNavigate={onNavigate}
      />

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 text-xs sm:text-sm text-gray-300 leading-relaxed font-sans">
          <div className="p-6 bg-[#0e0e0e] border border-white/10 space-y-3">
            <h2 className="text-lg font-black uppercase text-white font-display flex items-center gap-2">
              <FileText className="w-4 h-4 text-orange-500" />
              <span>1. Membership, Free Trial & Institutional Discounts</span>
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong className="text-white">1-Day Complimentary Trial:</strong> Available once per first-time visitor with valid ID verification at our 4th-floor reception desk, Gagan Regency, Tatibandh, Raipur.
              </li>
              <li>
                <strong className="text-white">Membership Plans & Freezing:</strong> Plans (1, 3, 6, and 12 months) are non-transferable. Freeze allowances (up to 7 days on 3-month, 15 days on 6-month, and 30 days on 12-month plans) require prior notice at reception.
              </li>
              <li>
                <strong className="text-white">AIIMS Raipur Concession:</strong> The 10% institutional discount applies on presentation of a valid AIIMS Raipur employee, doctor, or student ID card at enrollment or renewal.
              </li>
            </ul>
          </div>

          <div className="p-6 bg-[#0e0e0e] border border-white/10 space-y-3">
            <h2 className="text-lg font-black uppercase text-white font-display flex items-center gap-2">
              <Dumbbell className="w-4 h-4 text-orange-500" />
              <span>2. Facility Safety & Code of Conduct</span>
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>Clean indoor sports shoes and appropriate workout attire are mandatory on the training deck.</li>
              <li>Members must re-rack dumbbells and Olympic plates after use, use safety collars on heavy barbell lifts, and wipe down benches with provided towels/sanitizers.</li>
              <li>Respectful, harassment-free conduct is strictly enforced; management reserves the right to revoke access for unsafe behavior or property damage.</li>
            </ul>
          </div>

          <div className="p-6 bg-[#0e0e0e] border border-orange-500/30 space-y-3">
            <h2 className="text-lg font-black uppercase text-white font-display flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-orange-500" />
              <span>3. Medical & Educational Tools Disclaimer</span>
            </h2>
            <p>
              The BMI/TDEE calculator, Workout Tracker, Goal Tracker, blog articles, and AI Fitness Coach on this website provide general educational fitness information only and do <strong className="text-white">not</strong> constitute medical advice, diagnosis, or prescription. Consult a qualified physician before beginning high-intensity exercise if you have pre-existing cardiovascular, orthopedic, or metabolic conditions.
            </p>
          </div>

          <div className="p-6 bg-[#0e0e0e] border border-white/10 space-y-3">
            <h2 className="text-lg font-black uppercase text-white font-display">
              4. Operating Hours & Governing Law
            </h2>
            <p>
              Standard gym hours are Monday–Saturday 6:00 AM – 10:00 PM and Sunday 5:30 AM – 12:00 PM (subject to public holiday notices). These terms are governed by the laws of India, with jurisdiction in Raipur, Chhattisgarh. For assistance, call{' '}
              <a href={`tel:${GYM_DETAILS.phoneRaw}`} className="text-orange-400 hover:underline font-mono">
                <Phone className="w-3.5 h-3.5 inline mr-1" />
                {GYM_DETAILS.phone}
              </a>.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="text-xs font-bold uppercase tracking-wider text-orange-400 hover:text-orange-300 underline cursor-pointer"
            >
              View Privacy Policy &rarr;
            </button>
            <button
              type="button"
              onClick={onOpenTrial}
              className="px-6 py-3 bg-orange-500 hover:bg-orange-400 text-black font-bold text-xs uppercase tracking-widest cursor-pointer"
            >
              Book 1-Day Free Pass
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
