import React from 'react';
import { Building2, Wind, ShieldCheck, Dumbbell, Sparkles, CheckCircle2, Award, HeartPulse } from 'lucide-react';
import { GYM_DETAILS } from '../data/gymData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#0A0A0A] text-white relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <div className="inline-flex items-center gap-2 border border-white/10 px-4 py-1.5 bg-black">
            <span className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-orange-500 font-bold">
              About Sky Fit Gym Raipur
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white font-display tracking-tight uppercase">
            BUILT FOR RESULTS ON THE <span className="text-orange-500 italic">4TH FLOOR</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto font-sans">
            Situated right across from AIIMS Raipur Gate No. 1 on Great Eastern Road, Sky Fit Gym provides an inspiring, airy 4th-floor training ground designed for unmatched consistency.
          </p>
        </div>

        {/* Feature Grid with imagery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          
          {/* Visual Showcase */}
          <div className="lg:col-span-6 relative">
            <div className="relative overflow-hidden border border-white/10 shadow-2xl image-overlay">
              <img
                src="/images/gym/skyfit-interior-wide.webp"
                alt="Sky Fit Gym High Floor Workout Area Tatibandh Raipur"
                width={1280}
                height={698}
                loading="lazy"
                decoding="async"
                className="w-full h-[420px] object-cover filter brightness-95 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
              
              {/* Floating badge */}
              <div className="absolute bottom-4 left-4 right-4 p-4 bg-black/90 backdrop-blur-md border border-white/20 flex items-center justify-between keep-black media-text">
                <div>
                  <div className="text-white font-black text-sm uppercase tracking-wide">Real Photo • 4th Floor Sky-Level Ambiance</div>
                  <div className="text-xs text-gray-300">Actual Sky Fit Gym floor overlooking Great Eastern Road, Tatibandh</div>
                </div>
                <div className="px-3 py-1 bg-orange-500 text-black font-black text-xs uppercase tracking-wider">
                  Gagan Regency
                </div>
              </div>
            </div>

            {/* Small offset card */}
            <div className="hidden sm:block absolute -bottom-6 -right-6 p-4 bg-[#0A0A0A] border border-white/15 shadow-2xl max-w-xs about-rating-badge">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-500/10 border border-orange-500/30 text-orange-500 flex items-center justify-center font-black">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white uppercase tracking-wider">4.6 / 5.0 Rating</div>
                  <div className="text-[11px] text-gray-400">21+ Verified Reviews on Google Maps</div>
                </div>
              </div>
            </div>
          </div>

          {/* Core Values & Pillars */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <p className="text-[10px] uppercase tracking-[0.3em] text-orange-500 font-bold">
                Why Raipur Chooses Sky Fit Gym
              </p>
              <h3 className="text-2xl sm:text-4xl font-black text-white font-display uppercase tracking-tight">
                ELITE EQUIPMENT, HYGIENE & DISCIPLINE
              </h3>
              <p className="text-sm sm:text-base text-gray-400 leading-relaxed border-l-2 border-orange-500 pl-4 about-quote">
                Whether you’re an AIIMS doctor finishing a demanding hospital shift, a student building your dream physique, or a Tatibandh resident prioritizing wellness, Sky Fit Gym combines industrial-strength equipment with an encouraging, ego-free community.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-4 p-4 border border-white/10 bg-black/40 hover:border-orange-500/40 transition-colors about-pillar-card">
                <div className="w-8 h-8 bg-orange-500 flex items-center justify-center font-black text-black text-sm flex-shrink-0 mt-0.5">
                  1
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wide">Comprehensive Commercial Equipment</h4>
                  <p className="text-xs text-gray-400 mt-1">Heavy dumbbells up to 50kg, multiple power cages, incline/flat bench presses, cables, and dedicated leg day machinery.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 border border-white/10 bg-black/40 hover:border-orange-500/40 transition-colors about-pillar-card">
                <div className="w-8 h-8 bg-orange-500 flex items-center justify-center font-black text-black text-sm flex-shrink-0 mt-0.5">
                  2
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wide">Air Conditioned With Sky Ventilation</h4>
                  <p className="text-xs text-gray-400 mt-1">Unlike congested basement gyms, our 4th-floor facility ensures continuous fresh air circulation and climate-controlled coolness.</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 border border-white/10 bg-black/40 hover:border-orange-500/40 transition-colors about-pillar-card">
                <div className="w-8 h-8 bg-orange-500 flex items-center justify-center font-black text-black text-sm flex-shrink-0 mt-0.5">
                  3
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wide">Certified Coaches & Form Discipline</h4>
                  <p className="text-xs text-gray-400 mt-1">Coaches who focus on injury-free biomechanics, progressive overload, and authentic Indian diet adjustments.</p>
                </div>
              </div>
            </div>

          </div>

        </div>

        {/* Amenities Highlights Grid */}
        <div className="pt-12 border-t border-white/10">
          <div className="text-center mb-10">
            <p className="text-[10px] uppercase tracking-[0.3em] text-orange-500 font-bold mb-1">
              Member Infrastructure
            </p>
            <h3 className="text-2xl font-black text-white font-display uppercase tracking-tight">
              FACILITY FEATURES & AMENITIES
            </h3>
            <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider">
              Everything you need for an efficient, hassle-free daily session
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {GYM_DETAILS.amenities.map((amenity, index) => (
              <div
                key={index}
                className="p-5 border border-white/10 bg-black/50 hover:border-orange-500/60 transition-all group about-amenity-card"
              >
                <div className="w-8 h-8 border border-orange-500/40 text-orange-500 flex items-center justify-center mb-3 group-hover:bg-orange-500 group-hover:text-black transition-colors">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider group-hover:text-orange-400 transition-colors">
                  {amenity.title}
                </h4>
                <p className="text-xs text-gray-400 mt-1.5 leading-relaxed font-sans">
                  {amenity.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
