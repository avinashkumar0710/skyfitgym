import React, { useState, useEffect } from 'react';
import { 
  ArrowLeftRight, 
  Check, 
  X, 
  Sparkles, 
  Zap, 
  ShieldCheck, 
  Info, 
  HelpCircle,
  TrendingDown,
  Gift,
  Flame,
  ArrowRight
} from 'lucide-react';
import { 
  PLAN_COMPARISON_DATA, 
  COMPARISON_CATEGORIES, 
  PlanComparisonDetail 
} from '../data/planComparisonData';
import { MEMBERSHIP_PLANS, GYM_DETAILS } from '../data/gymData';
import { MembershipPlan } from '../types';

interface PlanComparisonProps {
  onSelectPlan: (plan: MembershipPlan) => void;
  initialPlan1Id?: string;
  initialPlan2Id?: string;
  className?: string;
}

export const PlanComparison: React.FC<PlanComparisonProps> = ({
  onSelectPlan,
  initialPlan1Id = 'quarterly',
  initialPlan2Id = 'annual',
  className = '',
}) => {
  const [plan1Id, setPlan1Id] = useState<string>(initialPlan1Id);
  const [plan2Id, setPlan2Id] = useState<string>(initialPlan2Id);

  useEffect(() => {
    setPlan1Id(initialPlan1Id);
  }, [initialPlan1Id]);

  useEffect(() => {
    setPlan2Id(initialPlan2Id);
  }, [initialPlan2Id]);

  const planOptions = Object.values(PLAN_COMPARISON_DATA);

  const plan1 = PLAN_COMPARISON_DATA[plan1Id] || PLAN_COMPARISON_DATA['quarterly'];
  const plan2 = PLAN_COMPARISON_DATA[plan2Id] || PLAN_COMPARISON_DATA['annual'];

  // Handle plan selection ensuring they don't pick identical unless intended
  const handleSelectPlan1 = (id: string) => {
    if (id === plan2Id) {
      // If user picks same as plan 2, swap them or pick the other
      setPlan2Id(plan1Id);
    }
    setPlan1Id(id);
  };

  const handleSelectPlan2 = (id: string) => {
    if (id === plan1Id) {
      setPlan1Id(plan2Id);
    }
    setPlan2Id(id);
  };

  const handleSwap = () => {
    const temp = plan1Id;
    setPlan1Id(plan2Id);
    setPlan2Id(temp);
  };

  // Quick preset shortcuts
  const applyPreset = (id1: string, id2: string) => {
    setPlan1Id(id1);
    setPlan2Id(id2);
  };

  // Find original MembershipPlan objects for onSelectPlan
  const originalPlan1 = MEMBERSHIP_PLANS.find((p) => p.id === plan1.id) || MEMBERSHIP_PLANS[0];
  const originalPlan2 = MEMBERSHIP_PLANS.find((p) => p.id === plan2.id) || MEMBERSHIP_PLANS[3];

  // Calculate monthly savings difference
  const monthlyDiff = plan1.effectiveMonthlyPrice - plan2.effectiveMonthlyPrice;
  const isPlan2CheaperMonthly = monthlyDiff > 0;
  const isPlan1CheaperMonthly = monthlyDiff < 0;

  // Helper to format cell value
  const renderValue = (val: string | number | boolean | undefined, plan: PlanComparisonDetail, otherPlan: PlanComparisonDetail) => {
    if (val === undefined || val === null) return null;
    
    if (typeof val === 'boolean') {
      return (
        <div className="flex items-center gap-2">
          {val ? (
            <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
          ) : (
            <X className="w-4 h-4 text-gray-500 flex-shrink-0" />
          )}
          <span className={`text-xs sm:text-sm ${val ? 'text-white' : 'text-gray-500'}`}>
            {val ? 'Included' : 'Not Included'}
          </span>
        </div>
      );
    }

    const text = String(val);
    const lower = text.toLowerCase();

    const isNone = lower.includes('none') || lower.includes('not included') || lower.includes('no freeze');
    const isSpecial = lower.includes('free') || lower.includes('save') || lower.includes('vip') || lower.includes('unlimited') || lower.includes('included');

    return (
      <div className="flex items-start gap-2">
        {isNone ? (
          <X className="w-4 h-4 text-gray-500 flex-shrink-0 mt-0.5" />
        ) : isSpecial ? (
          <Check className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5 font-black" />
        ) : (
          <Check className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
        )}
        <span
          className={`text-xs sm:text-sm leading-relaxed ${
            isNone
              ? 'text-gray-500'
              : isSpecial
              ? 'text-white font-medium'
              : 'text-gray-300'
          }`}
        >
          {text}
        </span>
      </div>
    );
  };

  return (
    <div id="plan-comparison" className={`w-full plan-comparison-section border-2 border-white/20 p-5 sm:p-8 lg:p-10 bg-[#0A0A0A]/40 ${className}`}>
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-500/10 border border-orange-500/40 text-orange-500 text-[10px] font-bold uppercase tracking-[0.25em]">
          <ArrowLeftRight className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>SIDE-BY-SIDE PLAN EVALUATION</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white font-display uppercase tracking-tight">
          COMPARE <span className="text-orange-500 italic">MEMBERSHIP PLANS</span>
        </h2>

        <p className="text-gray-400 text-xs sm:text-sm max-w-2xl mx-auto font-light leading-relaxed">
          Select any two membership tiers below to inspect their effective monthly investments, workout inclusions, guest privileges, and freeze flexibility side by side.
        </p>
      </div>

      {/* Plan Selection Controls & Quick Presets */}
      <div className="bg-[#0D0D0D] border border-white/20 p-6 sm:p-8 mb-8 max-w-5xl mx-auto plan-comparison-panel">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          
          {/* Plan 1 Selector */}
          <div className="w-full lg:w-5/12 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-widest text-orange-400 font-bold flex items-center gap-1.5">
                <span className="w-2 h-2 bg-orange-500 rounded-full" />
                Select Plan A:
              </span>
              <span className="text-[11px] text-gray-400 font-mono font-bold">
                {plan1.priceFormatted} ({plan1.duration})
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {planOptions.map((opt) => {
                const isSelected = opt.id === plan1Id;
                return (
                  <button
                    key={`p1-${opt.id}`}
                    type="button"
                    onClick={() => handleSelectPlan1(opt.id)}
                    className={`px-3 py-2.5 text-left border text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-orange-500 text-black border-orange-500 shadow-md font-black'
                        : 'bg-black text-gray-300 border-white/10 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    <div className="truncate">{opt.name}</div>
                    <div className={`text-[10px] font-mono ${isSelected ? 'text-black/80' : 'text-gray-500'}`}>
                      {opt.priceFormatted}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Swap Button & Quick Presets */}
          <div className="flex flex-col items-center justify-center gap-2">
            <button
              type="button"
              onClick={handleSwap}
              title="Swap Plans A and B"
              className="plan-swap-btn p-3 bg-black hover:bg-orange-500 hover:text-black text-white border border-white/25 hover:border-orange-500 rounded-full transition-all group shadow-md cursor-pointer"
              aria-label="Swap compared plans"
            >
              <ArrowLeftRight className="w-4 h-4 group-hover:rotate-180 transition-transform duration-300" />
            </button>
            <span className="text-[9px] uppercase font-mono tracking-widest text-gray-500">
              VS
            </span>
          </div>

          {/* Plan 2 Selector */}
          <div className="w-full lg:w-5/12 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold flex items-center gap-1.5">
                <span className="w-2 h-2 bg-emerald-500 rounded-full" />
                Select Plan B:
              </span>
              <span className="text-[11px] text-gray-400 font-mono font-bold">
                {plan2.priceFormatted} ({plan2.duration})
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {planOptions.map((opt) => {
                const isSelected = opt.id === plan2Id;
                return (
                  <button
                    key={`p2-${opt.id}`}
                    type="button"
                    onClick={() => handleSelectPlan2(opt.id)}
                    className={`px-3 py-2.5 text-left border text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-emerald-500 text-black border-emerald-500 shadow-md font-black'
                        : 'bg-black text-gray-300 border-white/10 hover:border-white/25 hover:text-white'
                    }`}
                  >
                    <div className="truncate">{opt.name}</div>
                    <div className={`text-[10px] font-mono ${isSelected ? 'text-black/80' : 'text-gray-500'}`}>
                      {opt.priceFormatted}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Popular Comparison Presets */}
        <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-center gap-2">
          <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 mr-1">
            Common Matchups:
          </span>
          <button
            type="button"
            onClick={() => applyPreset('quarterly', 'annual')}
            className={`px-2.5 py-1 text-[10px] uppercase font-bold tracking-wider border transition-colors ${
              plan1Id === 'quarterly' && plan2Id === 'annual'
                ? 'bg-white/10 border-orange-500 text-orange-400'
                : 'bg-black/50 border-white/10 text-gray-400 hover:text-white hover:border-white/30'
            }`}
          >
            3-Month vs 12-Month (Most Popular)
          </button>
          <button
            type="button"
            onClick={() => applyPreset('monthly', 'quarterly')}
            className={`px-2.5 py-1 text-[10px] uppercase font-bold tracking-wider border transition-colors ${
              plan1Id === 'monthly' && plan2Id === 'quarterly'
                ? 'bg-white/10 border-orange-500 text-orange-400'
                : 'bg-black/50 border-white/10 text-gray-400 hover:text-white hover:border-white/30'
            }`}
          >
            1-Month vs 3-Month (Trial vs Habit)
          </button>
          <button
            type="button"
            onClick={() => applyPreset('half-year', 'annual')}
            className={`px-2.5 py-1 text-[10px] uppercase font-bold tracking-wider border transition-colors ${
              plan1Id === 'half-year' && plan2Id === 'annual'
                ? 'bg-white/10 border-orange-500 text-orange-400'
                : 'bg-black/50 border-white/10 text-gray-400 hover:text-white hover:border-white/30'
            }`}
          >
            6-Month vs 12-Month (Power vs Elite)
          </button>
        </div>
      </div>

      {/* Difference Highlights Banner */}
      <div className="max-w-5xl mx-auto mb-8 bg-gradient-to-r from-orange-500/10 via-black to-emerald-500/10 border border-white/20 p-4 sm:p-5 plan-highlight-banner">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-orange-500 text-black flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-orange-400 font-bold">
                Economic Insight:
              </div>
              <p className="text-xs sm:text-sm text-white font-medium mt-0.5">
                {plan1.id === plan2.id ? (
                  <span>Select two distinct packages above to calculate savings & difference.</span>
                ) : isPlan2CheaperMonthly ? (
                  <>
                    <strong className="text-emerald-400">{plan2.name}</strong> costs{' '}
                    <strong className="text-white">₹{Math.abs(monthlyDiff)} less per month</strong> than{' '}
                    <span className="text-gray-300">{plan1.name}</span> ({plan2.effectiveMonthlyFormatted} vs{' '}
                    {plan1.effectiveMonthlyFormatted}).
                  </>
                ) : isPlan1CheaperMonthly ? (
                  <>
                    <strong className="text-orange-400">{plan1.name}</strong> costs{' '}
                    <strong className="text-white">₹{Math.abs(monthlyDiff)} less per month</strong> than{' '}
                    <span className="text-gray-300">{plan2.name}</span> ({plan1.effectiveMonthlyFormatted} vs{' '}
                    {plan2.effectiveMonthlyFormatted}).
                  </>
                ) : (
                  <span>Both plans carry the identical monthly investment of {plan1.effectiveMonthlyFormatted}.</span>
                )}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="text-[10px] font-mono uppercase tracking-widest text-gray-400">
              AIIMS Discount:
            </span>
            <span className="px-2 py-0.5 bg-orange-500/20 border border-orange-500/30 text-orange-400 text-[10px] font-bold uppercase">
              10% Extra Off
            </span>
          </div>
        </div>
      </div>

      {/* Main Side-by-Side Comparison Matrix */}
      <div className="max-w-5xl mx-auto overflow-hidden border-2 border-white/20 bg-[#0B0B0B] plan-comparison-matrix">
        {/* Top Floating Column Headers */}
        <div className="grid grid-cols-12 bg-black border-b-2 border-white/20 divide-x divide-white/20 sticky top-16 z-10 backdrop-blur-md">
          {/* Feature Column Header */}
          <div className="col-span-4 sm:col-span-4 p-4 sm:p-5 flex flex-col justify-end bg-black">
            <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500 font-bold">
              PLAN FEATURES
            </span>
            <span className="text-xs sm:text-sm font-black text-white uppercase font-display mt-1">
              BENEFITS MATRIX
            </span>
          </div>

          {/* Plan 1 Column Header */}
          <div className="col-span-4 sm:col-span-4 p-4 sm:p-5 flex flex-col justify-between bg-[#111111] relative">
            {plan1.badge && (
              <span className="absolute top-2 right-2 px-2 py-0.5 bg-orange-500 text-black text-[8px] sm:text-[9px] font-black uppercase tracking-wider">
                {plan1.badge}
              </span>
            )}
            <div>
              <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-orange-400 font-bold block">
                PLAN A
              </span>
              <h3 className="text-sm sm:text-lg font-black text-white uppercase font-display truncate mt-0.5">
                {plan1.name}
              </h3>
              <div className="mt-1 flex items-baseline gap-1">
                <span className="text-lg sm:text-2xl font-black text-white font-display">
                  {plan1.priceFormatted}
                </span>
                <span className="text-[10px] text-gray-400">/ {plan1.duration}</span>
              </div>
              <div className="text-[10px] sm:text-xs text-orange-400 font-mono font-bold mt-0.5">
                {plan1.effectiveMonthlyFormatted}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectPlan(originalPlan1)}
              className="mt-4 w-full py-2 bg-orange-500 hover:bg-orange-400 text-black text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Choose Plan A &rarr;
            </button>
          </div>

          {/* Plan 2 Column Header */}
          <div className="col-span-4 sm:col-span-4 p-4 sm:p-5 flex flex-col justify-between bg-[#131714] relative">
            {plan2.badge && (
              <span className="absolute top-2 right-2 px-2 py-0.5 bg-emerald-500 text-black text-[8px] sm:text-[9px] font-black uppercase tracking-wider">
                {plan2.badge}
              </span>
            )}
            <div>
              <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold block">
                PLAN B
              </span>
              <h3 className="text-sm sm:text-lg font-black text-white uppercase font-display truncate mt-0.5">
                {plan2.name}
              </h3>
              <div className="mt-1 flex items-baseline gap-1">
                <span className="text-lg sm:text-2xl font-black text-white font-display">
                  {plan2.priceFormatted}
                </span>
                <span className="text-[10px] text-gray-400">/ {plan2.duration}</span>
              </div>
              <div className="text-[10px] sm:text-xs text-emerald-400 font-mono font-bold mt-0.5">
                {plan2.effectiveMonthlyFormatted}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectPlan(originalPlan2)}
              className="mt-4 w-full py-2 bg-emerald-500 hover:bg-emerald-400 text-black text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-colors"
            >
              Choose Plan B &rarr;
            </button>
          </div>
        </div>

        {/* Comparison Categories and Rows */}
        <div className="divide-y divide-white/20">
          {COMPARISON_CATEGORIES.map((cat, catIdx) => (
            <div key={`cat-${catIdx}`}>
              {/* Category Sub-header */}
              <div className="bg-black/90 px-4 sm:px-6 py-2.5 border-y border-white/20 flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-orange-400 font-black">
                  {cat.category}
                </span>
                <span className="text-[9px] text-gray-500 font-mono">
                  {cat.rows.length} Features
                </span>
              </div>

              {/* Category Feature Rows */}
              <div className="divide-y divide-white/15">
                {cat.rows.map((row, rowIdx) => {
                  const val1 = plan1[row.key];
                  const val2 = plan2[row.key];

                  return (
                    <div
                      key={`row-${catIdx}-${rowIdx}`}
                      className="grid grid-cols-12 divide-x divide-white/15 hover:bg-white/[0.02] transition-colors"
                    >
                      {/* Feature Name & Info */}
                      <div className="col-span-4 sm:col-span-4 p-3.5 sm:p-4 bg-black/40">
                        <span className="text-xs sm:text-sm font-bold text-white block">
                          {row.label}
                        </span>
                        {row.description && (
                          <span className="text-[10px] text-gray-400 font-light mt-0.5 block leading-tight">
                            {row.description}
                          </span>
                        )}
                      </div>

                      {/* Plan 1 Value */}
                      <div className="col-span-4 sm:col-span-4 p-3.5 sm:p-4 bg-black/10 flex items-center">
                        {renderValue(val1, plan1, plan2)}
                      </div>

                      {/* Plan 2 Value */}
                      <div className="col-span-4 sm:col-span-4 p-3.5 sm:p-4 bg-black/20 flex items-center">
                        {renderValue(val2, plan2, plan1)}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Call to Action Footer */}
        <div className="grid grid-cols-12 bg-black border-t-2 border-white/20 divide-x divide-white/20 p-4 sm:p-6">
          <div className="col-span-4 sm:col-span-4 flex flex-col justify-center">
            <span className="text-[10px] font-mono uppercase tracking-widest text-gray-400 font-bold">
              Ready to begin?
            </span>
            <span className="text-xs sm:text-sm font-bold text-white mt-0.5">
              Lock in your rate today
            </span>
          </div>

          <div className="col-span-4 sm:col-span-4 p-2 sm:p-4">
            <button
              type="button"
              onClick={() => onSelectPlan(originalPlan1)}
              className="w-full py-3 bg-orange-500 hover:bg-orange-400 text-black font-black text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-1.5"
            >
              <span>Enroll: {plan1.name}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <p className="text-[10px] text-gray-400 text-center mt-2 font-mono">
              Includes 1-Day Free Trial Protection
            </p>
          </div>

          <div className="col-span-4 sm:col-span-4 p-2 sm:p-4">
            <button
              type="button"
              onClick={() => onSelectPlan(originalPlan2)}
              className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-black font-black text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-1.5"
            >
              <span>Enroll: {plan2.name}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <p className="text-[10px] text-gray-400 text-center mt-2 font-mono">
              Includes 1-Day Free Trial Protection
            </p>
          </div>
        </div>

      </div>

      {/* Assurance / Consultation Footer */}
      <div className="max-w-5xl mx-auto mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 p-5 bg-[#0C0C0C] border border-white/20 text-xs text-gray-400 plan-comparison-footer">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <ShieldCheck className="w-5 h-5 text-orange-500 flex-shrink-0" />
          <span>
            Need help choosing? Visit our 4th floor reception in Gagan Regency for a physical walkthrough or chat directly with our head coach.
          </span>
        </div>
        <a
          href={`https://wa.me/919244671318?text=Hello%20Sky%20Fit%20Gym%2C%20I%20am%20comparing%20membership%20plans%20and%20need%20assistance.`}
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 border border-white/20 hover:border-orange-500 hover:text-white text-gray-300 text-[11px] font-bold uppercase tracking-wider whitespace-nowrap transition-colors"
        >
          Consult Coach on WhatsApp
        </a>
      </div>
    </div>
  );
};
