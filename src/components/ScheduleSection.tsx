import React, { useState } from 'react';
import { Clock, Calendar, Users, Filter, CheckCircle2 } from 'lucide-react';
import { SCHEDULE_SLOTS, GYM_DETAILS } from '../data/gymData';
import { ScheduleSlot } from '../types';

export const ScheduleSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Gym', 'CrossFit', 'Zumba', 'Personal Training'];

  const filteredSlots = selectedCategory === 'All'
    ? SCHEDULE_SLOTS
    : SCHEDULE_SLOTS.filter((s) => s.category === selectedCategory);

  const getIntensityBadge = (intensity: ScheduleSlot['intensity']) => {
    switch (intensity) {
      case 'High':
        return <span className="px-2.5 py-1 text-[9px] uppercase tracking-wider font-bold bg-orange-600 text-black">High Intensity</span>;
      case 'Medium':
        return <span className="px-2.5 py-1 text-[9px] uppercase tracking-wider font-bold border border-orange-500/60 text-orange-400">Moderate</span>;
      case 'Low':
        return <span className="px-2.5 py-1 text-[9px] uppercase tracking-wider font-bold border border-white/20 text-gray-400">Flexible / Open</span>;
    }
  };

  return (
    <section id="schedule" className="py-24 bg-[#0A0A0A] relative border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 border border-white/10 px-4 py-1.5 bg-black">
            <span className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-orange-500 font-bold">
              Operating Hours & Class Batches
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white font-display uppercase tracking-tight">
            TIMINGS DESIGNED FOR <span className="text-orange-500 italic">HOSPITAL & WORK SHIFTS</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-sans max-w-2xl mx-auto">
            Open 16 hours daily from 06:00 AM to 10:00 PM. AIIMS doctors, hospital staff, college students, and working professionals can easily train before or after shifts.
          </p>
        </div>

        {/* Operating Hours Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          <div className="p-6 bg-black border border-white/10 flex items-start gap-4">
            <div className="w-9 h-9 bg-orange-500 text-black flex items-center justify-center font-black flex-shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] text-orange-500 font-bold uppercase tracking-[0.2em]">Mon – Sat Standard</div>
              <div className="text-lg font-black text-white uppercase font-display mt-0.5">06:00 AM – 10:00 PM</div>
              <div className="text-xs text-gray-400 font-medium mt-1">Continuous Floor Access</div>
            </div>
          </div>

          <div className="p-6 bg-black border border-white/10 flex items-start gap-4">
            <div className="w-9 h-9 bg-orange-500 text-black flex items-center justify-center font-black flex-shrink-0">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] text-orange-500 font-bold uppercase tracking-[0.2em]">Sunday Session</div>
              <div className="text-lg font-black text-white uppercase font-display mt-0.5">05:30 AM – 12:00 PM</div>
              <div className="text-xs text-gray-400 font-medium mt-1">Morning Special Conditioning</div>
            </div>
          </div>

          <div className="p-6 bg-black border border-white/10 flex items-start gap-4">
            <div className="w-9 h-9 bg-orange-500 text-black flex items-center justify-center font-black flex-shrink-0">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[10px] text-orange-500 font-bold uppercase tracking-[0.2em]">AIIMS Doctor Friendly</div>
              <div className="text-lg font-black text-white uppercase font-display mt-0.5">Zero Entry Lock</div>
              <div className="text-xs text-gray-400 font-medium mt-1">Train whenever duty concludes</div>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-white/10">
          <div className="flex items-center gap-2 text-xs text-gray-400 uppercase tracking-wider font-semibold">
            <Filter className="w-3.5 h-3.5 text-orange-500" />
            <span>Filter Batches:</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-widest transition-all ${
                  selectedCategory === cat
                    ? 'bg-white text-black'
                    : 'bg-black border border-white/15 text-gray-400 hover:border-orange-500 hover:text-orange-500'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Schedule Table / Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredSlots.map((slot, index) => (
            <div
              key={index}
              className="p-6 bg-black border border-white/10 hover:border-orange-500/60 transition-all flex flex-col justify-between space-y-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-black uppercase tracking-wider text-orange-500">
                      {slot.time}
                    </span>
                    <span className="text-[10px] text-gray-400 px-2 py-0.5 uppercase tracking-wider border border-white/10">
                      {slot.days}
                    </span>
                  </div>
                  <h3 className="text-lg font-black text-white uppercase font-display tracking-tight mt-1.5">
                    {slot.title}
                  </h3>
                </div>
                {getIntensityBadge(slot.intensity)}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs text-gray-400 font-sans">
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
                  <span>Coach: <strong className="text-white uppercase tracking-wider text-[11px]">{slot.trainer}</strong></span>
                </span>
                <span className="px-2.5 py-0.5 border border-white/10 text-[10px] uppercase tracking-wider text-gray-300 font-mono">
                  {slot.category}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
