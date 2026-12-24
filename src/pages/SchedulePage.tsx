import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { ScheduleSection } from '../components/ScheduleSection';
import { PageId } from '../types';
import { GYM_DETAILS } from '../data/gymData';
import { Clock, Calendar, Check, AlertCircle, Phone } from 'lucide-react';

interface SchedulePageProps {
  onNavigate: (page: PageId) => void;
  onOpenTrial: () => void;
}

export const SchedulePage: React.FC<SchedulePageProps> = ({ onNavigate, onOpenTrial }) => {
  return (
    <div className="bg-[#0A0A0A] min-h-screen">
      <PageHeader
        pageId="schedule"
        title="BATCH"
        italicWord="SCHEDULE"
        subtitle="Convenient morning & evening workout slots from 6:00 AM to 10:00 PM. Includes specialized CrossFit and Zumba sessions."
        onNavigate={onNavigate}
      />

      {/* Main Schedule Section */}
      <ScheduleSection />

      {/* Additional Schedule Context & Sunday Timings */}
      <section className="py-16 bg-black border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Operational Hours Card */}
            <div className="p-6 bg-[#0e0e0e] border border-white/10 space-y-4">
              <div className="flex items-center gap-2 text-orange-500 text-xs font-bold uppercase tracking-widest">
                <Clock className="w-4 h-4" />
                <span>Operating Timings</span>
              </div>
              <h3 className="text-xl font-black uppercase text-white font-display">
                Weekly Gym Hours
              </h3>
              <div className="space-y-3 pt-2 text-xs font-mono">
                <div className="flex items-center justify-between pb-2 border-b border-white/10">
                  <span className="text-gray-400 uppercase">Monday – Saturday</span>
                  <span className="text-white font-bold">06:00 AM – 10:00 PM</span>
                </div>
                <div className="flex items-center justify-between pb-2 border-b border-white/10">
                  <span className="text-gray-400 uppercase">Sunday Special Hours</span>
                  <span className="text-orange-400 font-bold">05:30 AM – 12:00 PM (Noon)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400 uppercase">Personal Coaching</span>
                  <span className="text-gray-300">Custom Scheduled with Trainer</span>
                </div>
              </div>
            </div>

            {/* AIIMS Batch Tip Card */}
            <div className="p-6 bg-[#0e0e0e] border border-white/10 space-y-4">
              <div className="flex items-center gap-2 text-orange-500 text-xs font-bold uppercase tracking-widest">
                <AlertCircle className="w-4 h-4" />
                <span>Shift Workers & Doctors</span>
              </div>
              <h3 className="text-xl font-black uppercase text-white font-display">
                Flexible Slots for AIIMS Staff
              </h3>
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                We understand hospital rotations and emergency duties can shift weekly. Sky Fit Gym memberships allow you to train at any slot during our 16-hour open window without rigid attendance lock-in.
              </p>
              <div className="pt-2 flex items-center gap-3">
                <button
                  onClick={onOpenTrial}
                  className="px-5 py-2.5 bg-orange-500 hover:bg-orange-400 text-black text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  Book Free Trial Pass
                </button>
                <a
                  href={`tel:${GYM_DETAILS.phoneRaw}`}
                  className="px-5 py-2.5 border border-white/20 text-white text-xs font-light uppercase tracking-wider hover:border-orange-500 transition-colors flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-orange-500" />
                  <span>Call Us</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
