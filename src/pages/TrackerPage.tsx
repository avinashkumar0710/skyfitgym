import React, { useState } from 'react';
import { WorkoutTracker } from '../components/WorkoutTracker';
import { MemberGoalTracker } from '../components/MemberGoalTracker';
import { PageId } from '../types';
import { Dumbbell, ArrowLeft, Target, Clock, Flame, LineChart, Sparkles } from 'lucide-react';

interface TrackerPageProps {
  onNavigate: (page: PageId) => void;
  onOpenTrial: () => void;
}

export const TrackerPage: React.FC<TrackerPageProps> = ({ onNavigate, onOpenTrial }) => {
  const [activeTab, setActiveTab] = useState<'goals' | 'workouts'>('goals');

  return (
    <div className="pt-28 pb-20 bg-[#0A0A0A] min-h-screen text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 text-xs uppercase font-mono tracking-widest text-gray-400 hover:text-orange-500 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Main Dashboard</span>
          </button>

          <button
            type="button"
            onClick={onOpenTrial}
            className="px-4 py-1.5 bg-orange-500 hover:bg-orange-600 text-black text-xs font-semibold uppercase tracking-wider rounded transition-colors cursor-pointer"
          >
            Claim 1-Day Pass
          </button>
        </div>

        {/* Page Header */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-orange-500 rounded-full" />
            <span className="text-xs uppercase font-mono tracking-[0.25em] text-orange-400">
              Sky Fit Raipur Athlete Deck
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white font-display">
            MEMBER GOAL <span className="text-orange-500 italic">& TRANSFORMATION TRACKER</span>
          </h1>
          <p className="text-gray-400 text-sm max-w-2xl font-light leading-relaxed">
            Track your body weight trajectory, target milestones, and body fat reduction with interactive D3/Recharts visual analytics. Plus, record progressive overload on Sky Fit's 4th-floor equipment.
          </p>
        </div>

        {/* Primary Tab Switcher */}
        <div className="flex items-center gap-2 p-1.5 bg-[#121212] border border-white/15 rounded-xl max-w-md">
          <button
            type="button"
            onClick={() => setActiveTab('goals')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'goals'
                ? 'bg-orange-500 text-black shadow-lg shadow-orange-500/20'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Target className="w-4 h-4" />
            <span>Member Goal Tracker</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('workouts')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'workouts'
                ? 'bg-orange-500 text-black shadow-lg shadow-orange-500/20'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <Dumbbell className="w-4 h-4" />
            <span>Workout Log & 1RM</span>
          </button>
        </div>

        {/* Active Content */}
        {activeTab === 'goals' ? (
          <MemberGoalTracker onOpenTrial={onOpenTrial} />
        ) : (
          <div className="space-y-8">
            {/* Feature Highlights */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-[#111111] border border-white/10 p-4 rounded-xl flex items-start gap-3">
                <div className="p-2 bg-orange-500/10 text-orange-400 rounded-lg">
                  <Dumbbell className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase text-white">50kg Heavy Dumbbells</h4>
                  <p className="text-[11px] text-gray-400 font-light mt-0.5">
                    Olympic bars, heavy dumbbells, and power racks ready for your progression.
                  </p>
                </div>
              </div>

              <div className="bg-[#111111] border border-white/10 p-4 rounded-xl flex items-start gap-3">
                <div className="p-2 bg-orange-500/10 text-orange-400 rounded-lg">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase text-white">6 AM - 10 PM Access</h4>
                  <p className="text-[11px] text-gray-400 font-light mt-0.5">
                    Train before hospital rounds or after long shifts opposite AIIMS Raipur Gate 1.
                  </p>
                </div>
              </div>

              <div className="bg-[#111111] border border-white/10 p-4 rounded-xl flex items-start gap-3">
                <div className="p-2 bg-orange-500/10 text-orange-400 rounded-lg">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase text-white">Overload Analytics</h4>
                  <p className="text-[11px] text-gray-400 font-light mt-0.5">
                    Automatic 1RM calculation and session volume graphing across all workout days.
                  </p>
                </div>
              </div>
            </div>

            {/* Workout Tracker Component */}
            <WorkoutTracker />
          </div>
        )}
      </div>
    </div>
  );
};

