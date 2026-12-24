import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { ProgramsSection } from '../components/ProgramsSection';
import { PageId } from '../types';
import { Flame, Dumbbell, Music, HeartPulse, UserCheck, Apple, ArrowRight } from 'lucide-react';

interface ProgramsPageProps {
  onNavigate: (page: PageId) => void;
  onSelectProgram: (programName: string) => void;
  onOpenTrial: () => void;
}

export const ProgramsPage: React.FC<ProgramsPageProps> = ({
  onNavigate,
  onSelectProgram,
  onOpenTrial,
}) => {
  return (
    <div className="bg-[#0A0A0A] min-h-screen">
      <PageHeader
        pageId="programs"
        title="WORKOUT"
        italicWord="PROGRAMS"
        subtitle="Scientifically structured fitness paths built around heavy iron, metabolic circuits, rhythmic Zumba cardio, and certified 1-on-1 coaching."
        onNavigate={onNavigate}
      />

      {/* Main Programs Section */}
      <ProgramsSection onSelectProgram={onSelectProgram} />

      {/* Training Disciplines Breakdown */}
      <section className="py-16 bg-black border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-orange-500 font-bold uppercase tracking-[0.3em] text-[10px] block">
              TRAINING MATRIX
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase text-white font-display mt-2">
              HOW WE CUSTOMIZE YOUR <span className="text-orange-500 italic">SPLIT</span>
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 font-light mt-3">
              Whether you want to build lean muscle mass, shave stubborn body fat, or increase stamina for demanding medical shifts at AIIMS, we have a curated regimen.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="p-6 bg-[#0e0e0e] border border-white/10 space-y-3">
              <span className="text-orange-500 font-mono text-xs font-bold">LEVEL 01</span>
              <h3 className="text-lg font-black uppercase text-white font-display">
                Beginner Induction
              </h3>
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                First 2 weeks focused on lifting mechanics, core stabilization, baseline endurance, and building consistency without joint injury.
              </p>
            </div>

            <div className="p-6 bg-[#0e0e0e] border border-white/10 space-y-3">
              <span className="text-orange-500 font-mono text-xs font-bold">LEVEL 02</span>
              <h3 className="text-lg font-black uppercase text-white font-display">
                Hypertrophy & Strength
              </h3>
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                Progressive overload on compound movements (Bench, Squat, Overhead Press, Rows) using Olympic bars and dumbbells up to 50kg.
              </p>
            </div>

            <div className="p-6 bg-[#0e0e0e] border border-white/10 space-y-3">
              <span className="text-orange-500 font-mono text-xs font-bold">LEVEL 03</span>
              <h3 className="text-lg font-black uppercase text-white font-display">
                Metabolic Conditioning
              </h3>
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                High-intensity CrossFit intervals, battle ropes, and kettlebells to skyrocket cardiovascular threshold and VO2 max.
              </p>
            </div>
          </div>

          {/* Direct CTA */}
          <div className="mt-12 text-center">
            <button
              onClick={onOpenTrial}
              className="px-8 py-4 bg-orange-500 hover:bg-orange-400 text-black font-bold uppercase tracking-widest text-xs transition-colors"
            >
              Book 1-Day Trial in Any Program
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
