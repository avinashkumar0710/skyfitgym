import React from 'react';
import { PageId } from '../types';
import { ArrowLeft, Home, Dumbbell, CreditCard, Calendar } from 'lucide-react';

interface NotFoundPageProps {
  onNavigate: (page: PageId) => void;
  onOpenTrial: () => void;
  attemptedPath?: string;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({
  onNavigate,
  onOpenTrial,
  attemptedPath,
}) => {
  return (
    <section className="min-h-[80vh] bg-[#0A0A0A] text-white pt-32 pb-20 flex items-center justify-center border-b border-white/10">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 border border-orange-500/40 bg-orange-500/10 text-orange-400 text-[10px] font-mono uppercase tracking-[0.25em] font-bold">
          <span>Error 404 · Page Not Found</span>
        </div>

        <h1 className="text-6xl sm:text-8xl font-black font-display tracking-tighter text-white">
          4<span className="text-orange-500 italic">0</span>4
        </h1>

        <h2 className="text-2xl sm:text-3xl font-black uppercase font-display text-white">
          THIS SET ISN’T ON OUR FLOOR
        </h2>

        <p className="text-xs sm:text-sm text-gray-400 leading-relaxed max-w-lg mx-auto font-sans">
          {attemptedPath ? (
            <>
              We couldn’t find <code className="text-orange-400 font-mono">{attemptedPath}</code> at Sky Fit Gym Raipur. Use one of the quick links below to jump back to your workout plan.
            </>
          ) : (
            'The page you requested does not exist or may have moved. Use one of the quick links below to get back on track.'
          )}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="px-6 py-3 bg-orange-500 hover:bg-orange-400 text-black font-black text-xs uppercase tracking-widest transition-colors flex items-center gap-2 cursor-pointer"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
          <button
            type="button"
            onClick={onOpenTrial}
            className="px-6 py-3 border border-white/25 hover:border-orange-500 text-white font-bold text-xs uppercase tracking-widest transition-colors flex items-center gap-2 cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-orange-500" />
            <span>Claim Free Pass</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-6 text-left">
          <button
            type="button"
            onClick={() => onNavigate('programs')}
            className="p-4 bg-[#0e0e0e] border border-white/10 hover:border-orange-500/60 transition-colors cursor-pointer"
          >
            <Dumbbell className="w-4 h-4 text-orange-500 mb-2" />
            <div className="text-xs font-bold uppercase text-white">Programs</div>
            <div className="text-[11px] text-gray-400 mt-0.5">Strength, CrossFit & Zumba</div>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('memberships')}
            className="p-4 bg-[#0e0e0e] border border-white/10 hover:border-orange-500/60 transition-colors cursor-pointer"
          >
            <CreditCard className="w-4 h-4 text-orange-500 mb-2" />
            <div className="text-xs font-bold uppercase text-white">Pricing</div>
            <div className="text-[11px] text-gray-400 mt-0.5">1, 3, 6 & 12-Month Plans</div>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('location')}
            className="p-4 bg-[#0e0e0e] border border-white/10 hover:border-orange-500/60 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-orange-500 mb-2" />
            <div className="text-xs font-bold uppercase text-white">Location</div>
            <div className="text-[11px] text-gray-400 mt-0.5">Opp. AIIMS Raipur Gate 1</div>
          </button>
        </div>
      </div>
    </section>
  );
};
