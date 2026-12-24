import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { AboutSection } from '../components/AboutSection';
import { PageId } from '../types';
import { GYM_DETAILS } from '../data/gymData';
import { Shield, Award, Users, CheckCircle2, MapPin, Phone } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
  onOpenTrial: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenTrial }) => {
  return (
    <div className="bg-[#0A0A0A] min-h-screen">
      <PageHeader
        pageId="about"
        title="ABOUT SKY FIT"
        italicWord="GYM"
        subtitle="Raipur’s premier 4th-floor fitness center located directly opposite AIIMS Raipur Gate No. 1, Gagan Regency, Great Eastern Road."
        onNavigate={onNavigate}
      />

      {/* Core About Facility Section */}
      <AboutSection />

      {/* Additional High-Rise Facility Standards */}
      <section className="py-16 bg-black border-t border-white/10 about-floor-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-orange-500 font-bold uppercase tracking-[0.3em] text-[10px] block">
              THE 4TH FLOOR ADVANTAGE
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase text-white font-display mt-2">
              WHY TRAIN AT <span className="text-orange-500 italic">SKY FIT</span>?
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 font-light mt-3">
              Perched high above Great Eastern Road, our facility pairs fresh natural ventilation with high-performance biomechanics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-[#0e0e0e] border border-white/10 space-y-3 about-advantage-card">
              <div className="w-10 h-10 bg-orange-500 text-black flex items-center justify-center font-bold">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-black uppercase text-white font-display">
                Sanitized & Air-Conditioned
              </h3>
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                Cleaned constantly throughout operating hours. Air-conditioned interior with high-power airflow to keep workouts crisp even in Raipur summer.
              </p>
            </div>

            <div className="p-6 bg-[#0e0e0e] border border-white/10 space-y-3 about-advantage-card">
              <div className="w-10 h-10 bg-orange-500 text-black flex items-center justify-center font-bold">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-black uppercase text-white font-display">
                Supportive Community
              </h3>
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                Home to doctors, medical interns from AIIMS, working professionals, and seasoned lifters. Safe and welcoming for women and beginner lifters.
              </p>
            </div>

            <div className="p-6 bg-[#0e0e0e] border border-white/10 space-y-3 about-advantage-card">
              <div className="w-10 h-10 bg-orange-500 text-black flex items-center justify-center font-bold">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-black uppercase text-white font-display">
                Certified Coaches
              </h3>
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                Trainers with recognized fitness credentials guide posture, prevent injuries, and craft individualized workout regimens.
              </p>
            </div>
          </div>

          {/* Quick CTA banner */}
          <div className="mt-12 p-8 bg-gradient-to-r from-[#141414] via-[#0E0E0E] to-[#141414] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 about-cta-banner">
            <div>
              <h4 className="text-xl font-black uppercase text-white font-display">
                Visit Us at Gagan Regency Today
              </h4>
              <p className="text-xs text-gray-400 font-light mt-1">
                Opposite AIIMS Raipur Gate No. 1 • Elevator available directly to 4th Floor.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={onOpenTrial}
                className="px-6 py-3 bg-orange-500 text-black font-bold uppercase tracking-widest text-xs hover:bg-orange-400 transition-colors"
              >
                Claim Free Pass
              </button>
              <button
                onClick={() => onNavigate('location')}
                className="px-5 py-3 border border-white/20 text-white font-light uppercase tracking-widest text-xs hover:border-orange-500 transition-colors"
              >
                Directions
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
