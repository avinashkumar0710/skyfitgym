import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { FitnessCalculator } from '../components/FitnessCalculator';
import { PageId } from '../types';
import { Activity, Target, Flame, Heart, ArrowRight } from 'lucide-react';

interface CalculatorPageProps {
  onNavigate: (page: PageId) => void;
  onOpenTrial: () => void;
}

export const CalculatorPage: React.FC<CalculatorPageProps> = ({
  onNavigate,
  onOpenTrial,
}) => {
  return (
    <div className="bg-[#0A0A0A] min-h-screen">
      <PageHeader
        pageId="calculator"
        title="BMI & FITNESS"
        italicWord="DIAGNOSTICS"
        subtitle="Scientifically compute your Body Mass Index, target calorie requirements, and personalized macronutrient splits based on your physiological metrics."
        onNavigate={onNavigate}
      />

      {/* Main Interactive Calculator Section */}
      <FitnessCalculator onOpenTrial={onOpenTrial} />

      {/* Educational Guide on Fitness Benchmarks */}
      <section className="py-16 bg-black border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-orange-500 font-bold uppercase tracking-[0.3em] text-[10px] block">
              PHYSIOLOGICAL BENCHMARKS
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase text-white font-display mt-2">
              BEYOND JUST THE <span className="text-orange-500 italic">SCALE</span>
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 font-light mt-3">
              While BMI provides an initial baseline, our certified trainers assess muscle mass, posture mechanics, body fat percentage, and resting metabolic rate.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-[#0e0e0e] border border-white/10 space-y-3">
              <div className="text-orange-500 text-xs font-mono font-bold">PILLAR 01</div>
              <h3 className="text-lg font-black uppercase text-white font-display">
                Lean Muscle Retention
              </h3>
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                When dieting for weight loss, resistance training signals your body to burn stored fat while keeping functional muscle mass intact.
              </p>
            </div>

            <div className="p-6 bg-[#0e0e0e] border border-white/10 space-y-3">
              <div className="text-orange-500 text-xs font-mono font-bold">PILLAR 02</div>
              <h3 className="text-lg font-black uppercase text-white font-display">
                Progressive Overload
              </h3>
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                Regularly increasing resistance via weight, repetitions, or reduced rest periods sparks continuous hormonal adaptation.
              </p>
            </div>

            <div className="p-6 bg-[#0e0e0e] border border-white/10 space-y-3">
              <div className="text-orange-500 text-xs font-mono font-bold">PILLAR 03</div>
              <h3 className="text-lg font-black uppercase text-white font-display">
                Metabolic Recovery
              </h3>
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                Adequate 7-8 hours sleep, hydration, and calculated Indian macronutrient balance accelerate muscle protein synthesis.
              </p>
            </div>
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={onOpenTrial}
              className="px-8 py-4 bg-orange-500 text-black font-bold uppercase tracking-widest text-xs hover:bg-orange-400 transition-colors"
            >
              Get Free Body Assessment with Coach
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
