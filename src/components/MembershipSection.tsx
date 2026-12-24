import React from 'react';
import { Check, Zap, MessageSquare, ShieldCheck, HeartHandshake, Sparkles, ArrowLeftRight } from 'lucide-react';
import { MEMBERSHIP_PLANS, GYM_DETAILS } from '../data/gymData';
import { MembershipPlan } from '../types';

interface MembershipSectionProps {
  onSelectPlan: (plan: MembershipPlan) => void;
  onComparePlan?: (planId: string) => void;
}

export const MembershipSection: React.FC<MembershipSectionProps> = ({ onSelectPlan, onComparePlan }) => {
  return (
    <section id="memberships" className="py-24 bg-[#0A0A0A] relative border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 border border-white/10 px-4 py-1.5 bg-black">
            <span className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-orange-500 font-bold">
              Membership Tiers
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white font-display uppercase tracking-tight">
            TRANSPARENT, HONEST <span className="text-orange-500 italic">FITNESS INVESTMENTS</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-sans max-w-2xl mx-auto">
            Zero hidden admission surcharges or aggressive sales tactics. Every membership grants full floor access, air conditioning, showers, lockers, and floor trainer assistance.
          </p>
        </div>

        {/* AIIMS & Student Banner */}
        <div className="mb-10 p-6 bg-black border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="w-10 h-10 bg-orange-500 text-black flex items-center justify-center font-bold flex-shrink-0">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2 justify-center sm:justify-start">
                <span>AIIMS Raipur & University Student Privilege</span>
                <span className="px-2 py-0.5 text-[9px] bg-orange-500 text-black font-black">10% OFF</span>
              </div>
              <p className="text-xs text-gray-400 mt-1">
                Show your valid AIIMS Raipur hospital or college student ID card at reception to unlock priority batch scheduling and discount perks.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => document.getElementById('plan-comparison')?.scrollIntoView({ behavior: 'smooth' })}
              className="flex items-center gap-2 px-4 py-3 bg-white/5 hover:bg-orange-500 hover:text-black border border-white/15 hover:border-orange-500 text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-colors cursor-pointer"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              <span>Compare Plans</span>
            </button>

            <a
              href={`https://wa.me/919244671318?text=Hello%20Sky%20Fit%20Gym%2C%20I%20am%20an%20AIIMS%20Raipur%20student%2Fdoctor%20inquiring%20about%20the%20membership%20discount.`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-3 border border-orange-500/40 text-orange-400 hover:bg-orange-500 hover:text-black text-xs font-bold uppercase tracking-widest whitespace-nowrap transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Verify Via WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MEMBERSHIP_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`p-6 flex flex-col justify-between transition-all duration-300 relative ${
                plan.popular
                  ? 'bg-black border-2 border-orange-500 shadow-2xl lg:-translate-y-2'
                  : 'bg-black border border-white/10 hover:border-orange-500/40'
              }`}
            >
              {/* Popular / Value badge */}
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-orange-500 text-black text-[9px] font-black uppercase tracking-widest shadow">
                  {plan.badge}
                </div>
              )}

              <div>
                {/* Plan Header */}
                <div className="text-center pb-6 border-b border-white/10">
                  <h3 className="text-base font-black text-white uppercase font-display tracking-wider">
                    {plan.name}
                  </h3>
                  <div className="mt-4 flex items-baseline justify-center gap-1.5">
                    <span className="text-3xl sm:text-4xl font-black text-white font-display">
                      {plan.price}
                    </span>
                    <span className="text-xs uppercase tracking-wider text-gray-400">/ {plan.duration}</span>
                  </div>
                  {plan.originalPrice && (
                    <span className="text-[11px] text-gray-500 line-through block mt-1">
                      Regular: {plan.originalPrice}
                    </span>
                  )}
                  <p className="text-xs text-gray-400 mt-2.5 leading-relaxed font-sans">
                    {plan.description}
                  </p>
                </div>

                {/* Features list */}
                <div className="py-5 space-y-2.5">
                  <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-orange-500">
                    Inclusions
                  </span>
                  <ul className="space-y-2">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-gray-300">
                        <Check className="w-3.5 h-3.5 text-orange-500 flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* CTA button */}
              <div className="pt-4 border-t border-white/10 space-y-2">
                <button
                  onClick={() => onSelectPlan(plan)}
                  className={`w-full py-3 text-xs font-bold tracking-widest uppercase transition-all cursor-pointer ${
                    plan.popular
                      ? 'bg-orange-500 hover:bg-orange-400 text-black font-black'
                      : 'membership-join-btn border border-white/25 hover:border-orange-500 hover:bg-orange-500 hover:text-black text-white'
                  }`}
                >
                  Join The Elite
                </button>

                {onComparePlan ? (
                  <button
                    type="button"
                    onClick={() => onComparePlan(plan.id)}
                    className="w-full py-1.5 text-[11px] font-bold tracking-wider uppercase text-gray-400 hover:text-orange-400 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <ArrowLeftRight className="w-3 h-3" />
                    <span>Compare vs Other Plans</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => document.getElementById('plan-comparison')?.scrollIntoView({ behavior: 'smooth' })}
                    className="w-full py-1.5 text-[11px] font-bold tracking-wider uppercase text-gray-400 hover:text-orange-400 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <ArrowLeftRight className="w-3 h-3" />
                    <span>Compare in Matrix</span>
                  </button>
                )}
              </div>

            </div>
          ))}
        </div>

        {/* Assurance footer */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-8 text-xs text-gray-400 uppercase tracking-wider font-semibold">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
            <span>Zero Admission Or Registration Surcharges</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
            <span>Free 1-Day Trial Session Before Enrolling</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
            <span>UPI, NetBanking & Cash Accepted</span>
          </div>
        </div>

      </div>
    </section>
  );
};
