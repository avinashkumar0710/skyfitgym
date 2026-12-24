import React, { useState, useMemo } from 'react';
import { 
  HelpCircle, 
  ChevronDown, 
  Search, 
  X, 
  Sparkles, 
  ShieldCheck, 
  Phone, 
  MessageSquare, 
  Calendar,
  Layers,
  MapPin,
  Dumbbell
} from 'lucide-react';
import { GYM_FAQS } from '../data/faqData';
import { GYM_DETAILS } from '../data/gymData';
import { PageId } from '../types';

interface FAQsProps {
  onOpenTrial?: () => void;
  onNavigate?: (page: PageId) => void;
  showHeader?: boolean;
  defaultCategory?: 'all' | 'membership' | 'training' | 'facilities' | 'general';
  title?: string;
  subtitle?: string;
  className?: string;
}

export const FAQs: React.FC<FAQsProps> = ({
  onOpenTrial,
  onNavigate,
  showHeader = true,
  defaultCategory = 'all',
  title = 'FREQUENTLY ASKED QUESTIONS',
  subtitle = 'Everything you need to know about our 4th-floor facility, membership plans, coaching, and workout amenities in Tatibandh, Raipur.',
  className = '',
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(defaultCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-free-trial');

  const categories = [
    { id: 'all', label: 'All Questions', count: GYM_FAQS.length },
    { id: 'membership', label: 'Membership & Pricing', count: GYM_FAQS.filter((f) => f.category === 'membership').length },
    { id: 'training', label: 'Training & Coaching', count: GYM_FAQS.filter((f) => f.category === 'training').length },
    { id: 'facilities', label: 'Facilities & Ambiance', count: GYM_FAQS.filter((f) => f.category === 'facilities').length },
    { id: 'general', label: 'Timings & Location', count: GYM_FAQS.filter((f) => f.category === 'general').length },
  ];

  const filteredFaqs = useMemo(() => {
    return GYM_FAQS.filter((item) => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const query = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !query ||
        item.question.toLowerCase().includes(query) ||
        item.answer.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query) ||
        (item.badge && item.badge.toLowerCase().includes(query));

      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <div id="faqs-component" className={`w-full ${className}`}>
      {/* Section Header */}
      {showHeader && (
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-500/10 border border-orange-500/30 text-orange-500 text-[10px] font-bold uppercase tracking-[0.25em] mb-4">
            <HelpCircle className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>MEMBER KNOWLEDGE BASE</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase text-white font-display tracking-tight">
            {title.includes('QUESTIONS') ? (
              <>
                {title.replace('QUESTIONS', '')}
                <span className="text-orange-500 italic">QUESTIONS</span>
              </>
            ) : (
              title
            )}
          </h2>

          <p className="mt-4 text-xs sm:text-sm text-gray-400 font-light max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        </div>
      )}

      {/* Interactive Controls: Search & Category Filters */}
      <div className="max-w-4xl mx-auto space-y-6 mb-10">
        {/* Search Input Bar */}
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-orange-500" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search gym questions (e.g., free pass, trial, AIIMS, trainers, parking, AC)..."
            className="w-full pl-11 pr-10 py-3.5 bg-[#0C0C0C] border border-white/15 focus:border-orange-500 text-white placeholder-gray-500 text-xs sm:text-sm font-medium transition-all shadow-inner focus:outline-none faq-search-input"
            aria-label="Search frequently asked gym questions"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-gray-400 hover:text-white"
              title="Clear search query"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Category Pills Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none sm:justify-center">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex-shrink-0 flex items-center gap-2 px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-all border faq-category-pill ${
                  isSelected
                    ? 'bg-orange-500 text-black border-orange-500 shadow-md font-black is-active'
                    : 'bg-[#0E0E0E] text-gray-400 border-white/10 hover:border-white/25 hover:text-white is-inactive'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${
                    isSelected ? 'bg-black/20 text-black font-black' : 'bg-white/10 text-gray-400 font-bold'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* FAQ Accordion List */}
      <div className="max-w-4xl mx-auto space-y-3">
        {filteredFaqs.length === 0 ? (
          <div className="text-center py-16 bg-[#0E0E0E] border border-white/10 p-8 faq-empty-state">
            <HelpCircle className="w-12 h-12 text-gray-600 mx-auto mb-3" />
            <h3 className="text-base font-bold text-white uppercase font-display">
              No matching questions found
            </h3>
            <p className="text-xs text-gray-400 max-w-sm mx-auto mt-2 leading-relaxed">
              We couldn’t find an answer for "{searchQuery}". Call our front desk directly at {GYM_DETAILS.phone} or chat with us on WhatsApp.
            </p>
            <div className="flex justify-center gap-3 mt-6">
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
                className="px-4 py-2 bg-white text-black text-xs font-bold uppercase tracking-wider hover:bg-orange-500 hover:text-white transition-colors"
              >
                Reset Filters
              </button>
            </div>
          </div>
        ) : (
          filteredFaqs.map((faq, index) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className={`border transition-all duration-200 faq-accordion-card ${
                  isOpen
                    ? 'bg-[#111111] border-orange-500/80 shadow-lg shadow-orange-500/5 is-open'
                    : 'bg-[#0A0A0A] border-white/10 hover:border-white/20 is-closed'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4 focus:outline-none cursor-pointer"
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${faq.id}`}
                >
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[9px] font-mono uppercase tracking-widest text-orange-400 font-bold px-2 py-0.5 bg-orange-500/10 border border-orange-500/20">
                        {faq.categoryLabel}
                      </span>
                      {faq.badge && (
                        <span className="text-[9px] font-mono uppercase tracking-widest text-emerald-400 font-bold px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 flex items-center gap-1">
                          <Sparkles className="w-2.5 h-2.5" />
                          <span>{faq.badge}</span>
                        </span>
                      )}
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-white font-display tracking-tight pr-2">
                      {faq.question}
                    </h3>
                  </div>

                  <div
                    className={`w-7 h-7 flex items-center justify-center rounded-full flex-shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? 'bg-orange-500 text-black rotate-180'
                        : 'bg-white/5 text-gray-400 group-hover:text-white'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4 stroke-[2.5]" />
                  </div>
                </button>

                {isOpen && (
                  <div
                    id={`faq-answer-${faq.id}`}
                    className="px-5 pb-6 sm:px-6 text-gray-300 text-xs sm:text-sm font-light leading-relaxed border-t border-white/5 pt-4 space-y-4"
                  >
                    <p>{faq.answer}</p>

                    {/* Contextual Action helper */}
                    {faq.id === 'faq-free-trial' && onOpenTrial && (
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={onOpenTrial}
                          className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500 text-black font-bold text-xs uppercase tracking-wider hover:bg-orange-400 transition-colors shadow-sm"
                        >
                          <Calendar className="w-3.5 h-3.5 stroke-[2.5]" />
                          <span>Claim Free 1-Day Trial Pass &rarr;</span>
                        </button>
                      </div>
                    )}

                    {faq.id === 'faq-aiims-discount' && onNavigate && (
                      <div className="pt-2 flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => onNavigate('memberships')}
                          className="text-xs font-bold uppercase tracking-wider text-orange-400 hover:text-white underline transition-colors"
                        >
                          View Membership Packages &rarr;
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Still Have Questions CTA Banner */}
      <div className="max-w-4xl mx-auto mt-12 bg-gradient-to-r from-[#121212] via-[#0e0e0e] to-[#121212] border border-white/10 p-6 sm:p-8 faq-cta-banner">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-2">
            <span className="text-orange-500 font-bold uppercase tracking-[0.25em] text-[10px]">
              STILL HAVE QUESTIONS?
            </span>
            <h4 className="text-xl sm:text-2xl font-black text-white uppercase font-display">
              TALK TO OUR <span className="text-orange-500 italic">4TH FLOOR RECEPTION</span>
            </h4>
            <p className="text-xs text-gray-400 max-w-md font-light leading-relaxed faq-cta-desc">
              Our floor manager and certified coaches are available daily from 6:00 AM to 10:00 PM to answer all your admission, fee, or schedule queries.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 flex-shrink-0">
            <a
              href={`tel:${GYM_DETAILS.phoneRaw}`}
              className="inline-flex items-center gap-2 px-5 py-3 border border-white/20 hover:border-orange-500 hover:text-orange-400 text-white text-xs font-bold uppercase tracking-wider transition-all faq-call-btn"
            >
              <Phone className="w-3.5 h-3.5 text-orange-500" />
              <span>Call Front Desk</span>
            </a>
            <a
              href={GYM_DETAILS.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-orange-500 hover:bg-orange-400 text-black text-xs font-bold uppercase tracking-wider transition-all shadow-md faq-whatsapp-btn"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Ask on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
