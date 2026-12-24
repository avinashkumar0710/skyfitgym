import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { ReviewsSection } from '../components/ReviewsSection';
import { PageId } from '../types';
import { GYM_DETAILS } from '../data/gymData';
import { Star, ExternalLink, MessageSquare, CheckCircle } from 'lucide-react';

interface ReviewsPageProps {
  onNavigate: (page: PageId) => void;
  onOpenTrial: () => void;
}

export const ReviewsPage: React.FC<ReviewsPageProps> = ({
  onNavigate,
  onOpenTrial,
}) => {
  return (
    <div className="bg-[#0A0A0A] min-h-screen">
      <PageHeader
        pageId="reviews"
        title="GOOGLE"
        italicWord="REVIEWS"
        subtitle="Read real ratings and member feedback from our Google Business profile. Rated 4.6★ by fitness enthusiasts and medical professionals in Raipur."
        onNavigate={onNavigate}
      />

      {/* Main Reviews Section */}
      <ReviewsSection />

      {/* Write a Review Section */}
      <section className="py-16 bg-black border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 border border-orange-500/30 bg-orange-500/10 px-3.5 py-1 text-[10px] uppercase font-bold tracking-[0.25em] text-orange-400">
            <Star className="w-3.5 h-3.5 fill-orange-500 text-orange-500" />
            <span>ALREADY A MEMBER?</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black uppercase text-white font-display">
            SHARE YOUR <span className="text-orange-500 italic">FEEDBACK</span> ON GOOGLE
          </h2>

          <p className="text-xs sm:text-sm text-gray-400 font-light max-w-xl mx-auto leading-relaxed">
            Your review helps fellow Raipur residents and incoming AIIMS students find a safe, motivating, and well-equipped place to work out.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href={GYM_DETAILS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 bg-orange-500 hover:bg-orange-400 text-black font-bold uppercase tracking-widest text-xs transition-colors flex items-center gap-2 shadow-lg"
            >
              <span>Write a Review on Google Maps</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <button
              onClick={onOpenTrial}
              className="px-7 py-3.5 border border-white/20 hover:border-orange-500 text-white font-light uppercase tracking-widest text-xs transition-colors"
            >
              Claim Free Pass
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
