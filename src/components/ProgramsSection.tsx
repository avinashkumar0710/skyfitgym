import React, { useState } from 'react';
import { Dumbbell, Flame, Music, HeartPulse, Award, Utensils, Check, ArrowRight } from 'lucide-react';
import { PROGRAMS } from '../data/gymData';
import { GymProgram } from '../types';

interface ProgramsSectionProps {
  onSelectProgram: (programName: string) => void;
}

export const ProgramsSection: React.FC<ProgramsSectionProps> = ({ onSelectProgram }) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'strength' | 'crossfit' | 'zumba' | 'cardio'>('all');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Dumbbell': return <Dumbbell className="w-4 h-4" />;
      case 'Flame': return <Flame className="w-4 h-4" />;
      case 'Music': return <Music className="w-4 h-4" />;
      case 'HeartPulse': return <HeartPulse className="w-4 h-4" />;
      case 'Award': return <Award className="w-4 h-4" />;
      case 'Utensils': return <Utensils className="w-4 h-4" />;
      default: return <Dumbbell className="w-4 h-4" />;
    }
  };

  const filteredPrograms = activeFilter === 'all'
    ? PROGRAMS
    : PROGRAMS.filter((p) => p.id === activeFilter);

  return (
    <section id="programs" className="py-24 bg-[#0A0A0A] relative border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 border border-white/10 px-4 py-1.5 bg-black">
              <span className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-orange-500 font-bold">
                Disciplines & Modules
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white font-display uppercase tracking-tight">
              SPECIALIZED PROGRAMS FOR <span className="text-orange-500 italic">PEAK RESULTS</span>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-sans border-l-2 border-orange-500 pl-4">
              From powerlifting and bodybuilding to high-energy Zumba dance and functional CrossFit, our verified training modules cater to beginners and elite athletes alike.
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Programs' },
              { id: 'strength', label: 'Strength' },
              { id: 'crossfit', label: 'CrossFit' },
              { id: 'zumba', label: 'Zumba' },
              { id: 'cardio', label: 'Cardio' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id as any)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-widest transition-all ${
                  activeFilter === tab.id
                    ? 'bg-white text-black shadow-md'
                    : 'border border-white/15 text-gray-400 hover:border-orange-500 hover:text-orange-500 bg-black/40'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPrograms.map((program) => (
            <div
              key={program.id}
              className="bg-black border border-white/10 hover:border-orange-500/60 transition-all duration-300 flex flex-col group shadow-xl"
            >
              {/* Card Image Banner */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={program.bgImage}
                  alt={program.title}
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-90 grayscale-[20%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                
                {/* Tag pill */}
                <div className="absolute top-3 right-3 px-3 py-1 bg-black/90 border border-white/10 text-[10px] uppercase tracking-wider font-bold text-orange-400">
                  {program.tag}
                </div>

                {/* Icon badge */}
                <div className="absolute bottom-3 left-4 w-9 h-9 bg-orange-500 text-black flex items-center justify-center font-bold">
                  {getIcon(program.icon)}
                </div>
              </div>

              {/* Content Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-xl font-black text-white uppercase font-display tracking-tight group-hover:text-orange-400 transition-colors">
                    {program.title}
                  </h3>
                  <p className="text-xs text-gray-400 mt-2.5 leading-relaxed font-sans">
                    {program.description}
                  </p>
                </div>

                {/* Features bullet list */}
                <div className="space-y-2 pt-3 border-t border-white/10">
                  <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-orange-500">
                    Highlights
                  </span>
                  <ul className="space-y-1.5">
                    {program.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-gray-300">
                        <Check className="w-3.5 h-3.5 text-orange-500 flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action CTA */}
                <div className="pt-2">
                  <button
                    onClick={() => onSelectProgram(program.title)}
                    className="w-full flex items-center justify-center gap-2 py-3 border border-white/20 hover:bg-orange-500 hover:text-black hover:border-orange-500 text-white text-xs font-bold uppercase tracking-widest transition-all"
                  >
                    <span>Try In Free Trial</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
