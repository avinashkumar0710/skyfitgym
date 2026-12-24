import React from 'react';
import { Star, ShieldCheck, ExternalLink, ThumbsUp, Quote } from 'lucide-react';
import { REVIEWS, GYM_DETAILS } from '../data/gymData';

export const ReviewsSection: React.FC = () => {
  return (
    <section id="reviews" className="py-24 bg-[#0A0A0A] relative border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 border border-white/10 px-4 py-1.5 bg-black">
            <span className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-orange-500 font-bold">
              Google Maps Feedback
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white font-display uppercase tracking-tight">
            GOOGLE 4.6★ RATED BY <span className="text-orange-500 italic">RAIPUR COMMUNITY</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-sans max-w-2xl mx-auto">
            Read authentic feedback from AIIMS doctors, students, fitness athletes, and Tatibandh residents who train at Sky Fit Gym daily.
          </p>
        </div>

        {/* Rating Scorecard Summary */}
        <div className="p-6 sm:p-8 bg-black border border-white/10 shadow-2xl mb-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Left Score Block */}
            <div className="md:col-span-4 text-center md:text-left border-b md:border-b-0 md:border-r border-white/10 pb-6 md:pb-0 md:pr-8">
              <div className="flex items-center justify-center md:justify-start gap-4">
                <span className="text-5xl sm:text-7xl font-black text-white font-display">4.6</span>
                <div>
                  <div className="flex text-orange-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-orange-500 text-orange-500" />
                    ))}
                  </div>
                  <div className="text-xs text-gray-400 mt-1 uppercase tracking-wider font-bold">
                    21 Google Reviews
                  </div>
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-3 font-sans">
                Top rated fitness center on Great Eastern Road, Tatibandh.
              </p>
              <div className="mt-4">
                <a
                  href={GYM_DETAILS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 border border-white/20 hover:border-orange-500 hover:text-orange-400 text-white text-xs font-bold uppercase tracking-widest transition-colors"
                >
                  <span>Review Us On Google</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Middle Rating Bars */}
            <div className="md:col-span-5 space-y-2.5">
              {[
                { stars: '5 Star', pct: 85, count: '18 reviews' },
                { stars: '4 Star', pct: 10, count: '2 reviews' },
                { stars: '3 Star', pct: 5, count: '1 review' },
                { stars: '2 Star', pct: 0, count: '0' },
                { stars: '1 Star', pct: 0, count: '0' },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-xs">
                  <span className="w-12 text-gray-400 font-mono text-[11px] uppercase">{item.stars}</span>
                  <div className="flex-1 h-2 bg-[#1c1c1c] overflow-hidden">
                    <div
                      className="h-full bg-orange-500"
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                  <span className="w-20 text-right text-gray-400 text-[10px] font-mono">{item.count}</span>
                </div>
              ))}
            </div>

            {/* Right Quick Highlights */}
            <div className="md:col-span-3 space-y-2 text-xs text-gray-300 border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-8">
              <div className="flex items-center gap-2 text-orange-400 font-bold uppercase tracking-wider text-[11px]">
                <ThumbsUp className="w-3.5 h-3.5" />
                <span>Most Praised Attributes</span>
              </div>
              <ul className="space-y-1.5 text-gray-400 text-[11px] font-sans">
                <li>• Directly opposite AIIMS Gate 1</li>
                <li>• Supportive, certified coaches</li>
                <li>• High floor natural ventilation</li>
                <li>• Clean equipment & washrooms</li>
                <li>• Flexible hours (6 AM - 10 PM)</li>
              </ul>
            </div>

          </div>
        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className="p-6 bg-black border border-white/10 hover:border-orange-500/60 transition-all flex flex-col justify-between space-y-4"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-orange-500 text-black font-black flex items-center justify-center text-xs">
                      {review.author[0]}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white uppercase tracking-wider leading-tight">
                        {review.author}
                      </h3>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="text-[10px] text-gray-500 uppercase">{review.date}</span>
                        {review.verified && (
                          <span className="inline-flex items-center gap-0.5 text-[9px] uppercase tracking-wider text-orange-400 font-medium">
                            <ShieldCheck className="w-3 h-3" />
                            <span>Verified Member</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex text-orange-500">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < Math.floor(review.rating)
                            ? 'fill-orange-500 text-orange-500'
                            : 'text-neutral-800'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Highlight chip */}
                {review.highlight && (
                  <div className="mt-3.5 px-3 py-1 bg-[#141414] border border-orange-500/30 text-[10px] font-bold uppercase tracking-wider text-orange-400">
                    "{review.highlight}"
                  </div>
                )}

                {/* Review text */}
                <p className="text-xs text-gray-200 font-bold mt-3.5 leading-relaxed font-sans">
                  {review.text}
                </p>
              </div>

              {/* Card Footer: Google verified stamp */}
              <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[10px] uppercase tracking-wider text-gray-500">
                <span>Google Maps Verified</span>
                <span className="text-orange-500 font-bold">{review.rating.toFixed(1)} ★</span>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
