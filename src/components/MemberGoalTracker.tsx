import React, { useState, useEffect, useMemo } from 'react';
import {
  Target,
  TrendingDown,
  TrendingUp,
  Scale,
  Percent,
  Plus,
  Trash2,
  Edit3,
  Calendar,
  Sparkles,
  RotateCcw,
  CheckCircle2,
  Activity,
  Award,
  ChevronRight,
  Info,
  Layers,
  ArrowUpRight,
  Flame,
  UserCheck
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  Legend
} from 'recharts';
import { MemberGoalProfile, GoalProgressEntry, FitnessGoalType } from '../types';

const PROFILE_STORAGE_KEY = 'skyfit_member_goal_profile_v1';
const ENTRIES_STORAGE_KEY = 'skyfit_member_goal_entries_v1';

const getLocalDateString = (date: Date = new Date()): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// Seed sample transformation data representing an 8-week journey at Skyfit
const getDefaultProfile = (): MemberGoalProfile => ({
  name: 'Sky Fit Member',
  goalType: 'fat_loss',
  startingWeightKg: 85.0,
  targetWeightKg: 74.0,
  startingBodyFatPercent: 25.5,
  targetBodyFatPercent: 15.0,
  heightCm: 178,
  startDate: getLocalDateString(new Date(Date.now() - 56 * 86400000)), // 8 weeks ago
  targetDate: getLocalDateString(new Date(Date.now() + 28 * 86400000)), // 4 weeks ahead
});

const getDefaultEntries = (): GoalProgressEntry[] => {
  const baseTime = Date.now();
  const daysAgo = (days: number) => getLocalDateString(new Date(baseTime - days * 86400000));

  return [
    {
      id: 'entry-1',
      date: daysAgo(56),
      weightKg: 85.0,
      bodyFatPercent: 25.5,
      notes: 'Starting assessment at Sky Fit 4th floor reception. InBody scan taken.',
      waistCm: 96,
      chestCm: 104,
      armsCm: 34,
    },
    {
      id: 'entry-2',
      date: daysAgo(42),
      weightKg: 83.2,
      bodyFatPercent: 24.3,
      notes: 'Completed 2 weeks of CrossFit + heavy dumbbell bench circuits.',
      waistCm: 94,
      chestCm: 104.5,
      armsCm: 34.5,
    },
    {
      id: 'entry-3',
      date: daysAgo(28),
      weightKg: 81.4,
      bodyFatPercent: 22.8,
      notes: 'Morning cardio & 100g+ daily protein habit established.',
      waistCm: 92,
      chestCm: 105,
      armsCm: 35,
    },
    {
      id: 'entry-4',
      date: daysAgo(14),
      weightKg: 79.6,
      bodyFatPercent: 21.0,
      notes: 'Passed the 80kg mark! Increased squat reps and core work.',
      waistCm: 89,
      chestCm: 105.5,
      armsCm: 35.5,
    },
    {
      id: 'entry-5',
      date: daysAgo(0),
      weightKg: 77.8,
      bodyFatPercent: 19.4,
      notes: 'Latest check-in. Total 7.2kg down and body fat below 20%!',
      waistCm: 87,
      chestCm: 106,
      armsCm: 36,
    },
  ];
};

interface MemberGoalTrackerProps {
  onOpenTrial?: () => void;
}

export const MemberGoalTracker: React.FC<MemberGoalTrackerProps> = ({ onOpenTrial }) => {
  // Goal Profile State
  const [profile, setProfile] = useState<MemberGoalProfile>(() => {
    try {
      const saved = localStorage.getItem(PROFILE_STORAGE_KEY);
      return saved ? JSON.parse(saved) : getDefaultProfile();
    } catch {
      return getDefaultProfile();
    }
  });

  // Progress Log Entries State
  const [entries, setEntries] = useState<GoalProgressEntry[]>(() => {
    try {
      const saved = localStorage.getItem(ENTRIES_STORAGE_KEY);
      return saved ? JSON.parse(saved) : getDefaultEntries();
    } catch {
      return getDefaultEntries();
    }
  });

  // Active Chart View Tab: 'weight' | 'body_fat' | 'composition'
  const [activeChartTab, setActiveChartTab] = useState<'weight' | 'body_fat' | 'composition'>('weight');

  // Modal / Form Toggles
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showAddEntryModal, setShowAddEntryModal] = useState(false);

  // Edit Goal Form Inputs
  const [profileForm, setProfileForm] = useState<MemberGoalProfile>(profile);

  // New Check-in Form Inputs
  const [newEntryForm, setNewEntryForm] = useState({
    date: getLocalDateString(),
    weightKg: '',
    bodyFatPercent: '',
    notes: '',
    waistCm: '',
    chestCm: '',
    armsCm: '',
  });

  // Sync to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch (e) {
      console.error('Failed to save profile', e);
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(ENTRIES_STORAGE_KEY, JSON.stringify(entries));
    } catch (e) {
      console.error('Failed to save entries', e);
    }
  }, [entries]);

  // Keep form in sync when profile updates
  useEffect(() => {
    setProfileForm(profile);
  }, [profile]);

  // Sort entries chronologically
  const sortedEntries = useMemo(() => {
    return [...entries].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [entries]);

  // Latest check-in data
  const latestEntry = sortedEntries[sortedEntries.length - 1] || null;
  const currentWeight = latestEntry ? latestEntry.weightKg : profile.startingWeightKg;
  const currentBodyFat = latestEntry ? latestEntry.bodyFatPercent : profile.startingBodyFatPercent;

  // Calculate Key Metrics (directed toward goal)
  const isWeightLoss = profile.startingWeightKg >= profile.targetWeightKg;
  const totalWeightGoalDelta = Math.abs(profile.startingWeightKg - profile.targetWeightKg);
  const netWeightChange = currentWeight - profile.startingWeightKg;
  const signedWeightProgress = isWeightLoss
    ? profile.startingWeightKg - currentWeight
    : currentWeight - profile.startingWeightKg;
  const weightRemaining = isWeightLoss
    ? Math.max(0, currentWeight - profile.targetWeightKg)
    : Math.max(0, profile.targetWeightKg - currentWeight);

  // Percentage of weight goal achieved (0% when moving away from target)
  const progressPercent = totalWeightGoalDelta > 0
    ? Math.min(100, Math.max(0, Math.round((signedWeightProgress / totalWeightGoalDelta) * 100)))
    : 100;

  // Body Fat % Delta
  const bodyFatDelta = currentBodyFat - profile.startingBodyFatPercent;
  const bodyFatRemaining = Math.max(0, currentBodyFat - profile.targetBodyFatPercent);

  // Lean Mass & Fat Mass Calculations for latest entry
  const currentFatMassKg = (currentWeight * (currentBodyFat / 100));
  const currentLeanMassKg = currentWeight - currentFatMassKg;

  // Starting Lean Mass & Fat Mass
  const startingFatMassKg = (profile.startingWeightKg * (profile.startingBodyFatPercent / 100));
  const startingLeanMassKg = profile.startingWeightKg - startingFatMassKg;

  // Lean Mass change
  const leanMassDelta = currentLeanMassKg - startingLeanMassKg;
  const fatMassDelta = currentFatMassKg - startingFatMassKg;

  // BMI Calculation
  const heightM = (profile.heightCm || 178) / 100;
  const currentBmi = Number((currentWeight / (heightM * heightM)).toFixed(1));

  // Chart Data Preparation
  const chartData = useMemo(() => {
    return sortedEntries.map((e, index) => {
      const fatMass = Number((e.weightKg * (e.bodyFatPercent / 100)).toFixed(1));
      const leanMass = Number((e.weightKg - fatMass).toFixed(1));
      const dateFormatted = new Date(e.date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      });

      return {
        id: e.id,
        rawDate: e.date,
        date: dateFormatted,
        weight: e.weightKg,
        bodyFat: e.bodyFatPercent,
        fatMass,
        leanMass,
        targetWeight: profile.targetWeightKg,
        targetBodyFat: profile.targetBodyFatPercent,
        startingWeight: profile.startingWeightKg,
        notes: e.notes || '',
        index: index + 1,
      };
    });
  }, [sortedEntries, profile]);

  // Handle saving profile changes
  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: MemberGoalProfile = {
      ...profileForm,
      startingWeightKg: Math.max(30, Number(profileForm.startingWeightKg) || 75),
      targetWeightKg: Math.max(30, Number(profileForm.targetWeightKg) || 70),
      startingBodyFatPercent: Math.max(3, Math.min(60, Number(profileForm.startingBodyFatPercent) || 20)),
      targetBodyFatPercent: Math.max(3, Math.min(60, Number(profileForm.targetBodyFatPercent) || 15)),
      heightCm: Math.max(100, Math.min(250, Number(profileForm.heightCm) || 175)),
    };
    setProfile(updated);
    setShowProfileModal(false);
  };

  // Handle adding new check-in entry
  const handleAddEntry = (e: React.FormEvent) => {
    e.preventDefault();
    const weight = parseFloat(newEntryForm.weightKg);
    const bodyFat = parseFloat(newEntryForm.bodyFatPercent);

    if (isNaN(weight) || weight <= 0) return;

    const newEntry: GoalProgressEntry = {
      id: `entry-${Date.now()}`,
      date: newEntryForm.date || getLocalDateString(),
      weightKg: Number(weight.toFixed(1)),
      bodyFatPercent: isNaN(bodyFat) ? currentBodyFat : Number(bodyFat.toFixed(1)),
      notes: newEntryForm.notes.trim() || undefined,
      waistCm: newEntryForm.waistCm ? parseFloat(newEntryForm.waistCm) : undefined,
      chestCm: newEntryForm.chestCm ? parseFloat(newEntryForm.chestCm) : undefined,
      armsCm: newEntryForm.armsCm ? parseFloat(newEntryForm.armsCm) : undefined,
    };

    setEntries((prev) => [...prev, newEntry]);
    setShowAddEntryModal(false);
    setNewEntryForm({
      date: getLocalDateString(),
      weightKg: '',
      bodyFatPercent: '',
      notes: '',
      waistCm: '',
      chestCm: '',
      armsCm: '',
    });
  };

  // Delete an entry
  const handleDeleteEntry = (id: string) => {
    if (entries.length <= 1) {
      alert('You must have at least one entry in your tracking journey.');
      return;
    }
    setEntries((prev) => prev.filter((item) => item.id !== id));
  };

  // Reset to default sample
  const handleResetSample = () => {
    if (window.confirm('Reset to standard 8-week Sky Fit transformation template?')) {
      setProfile(getDefaultProfile());
      setEntries(getDefaultEntries());
    }
  };

  // Clear all and start personal fresh journey
  const handleClearPersonal = () => {
    if (window.confirm('Clear sample history and start your own personal log from today?')) {
      const today = getLocalDateString();
      const singleInitial: GoalProgressEntry = {
        id: `entry-${Date.now()}`,
        date: today,
        weightKg: profile.startingWeightKg,
        bodyFatPercent: profile.startingBodyFatPercent,
        notes: 'Initial starting weigh-in.',
      };
      setEntries([singleInitial]);
    }
  };

  return (
    <div className="space-y-8">
      {/* 1. Top Control Bar & Member Badge */}
      <div className="bg-[#111111] border border-white/10 p-5 sm:p-6 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400 flex-shrink-0">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-white font-display">
                Member Goal Tracker
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] uppercase font-mono tracking-wider font-bold bg-orange-500/20 text-orange-400 border border-orange-500/40">
                {profile.goalType === 'fat_loss' && '🔥 Fat Loss & Definition'}
                {profile.goalType === 'muscle_gain' && '💪 Muscle Hypertrophy'}
                {profile.goalType === 'recomp' && '⚡ Body Recomposition'}
                {profile.goalType === 'fitness' && '🏆 General Fitness'}
              </span>
            </div>
            <p className="text-xs text-gray-400 font-light mt-0.5">
              Tracking personal weight trajectory & body fat % with Recharts interactive analytics.
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5 flex-wrap w-full md:w-auto">
          <button
            type="button"
            onClick={() => {
              setNewEntryForm({
                date: getLocalDateString(),
                weightKg: currentWeight.toString(),
                bodyFatPercent: currentBodyFat.toString(),
                notes: '',
                waistCm: '',
                chestCm: '',
                armsCm: '',
              });
              setShowAddEntryModal(true);
            }}
            className="flex-1 md:flex-initial flex items-center justify-center gap-2 px-4 py-2.5 bg-orange-500 hover:bg-orange-600 text-black font-bold text-xs uppercase tracking-wider rounded-lg transition-all shadow-lg hover:shadow-orange-500/20 cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Add Check-in</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setProfileForm(profile);
              setShowProfileModal(true);
            }}
            className="flex items-center justify-center gap-1.5 px-3.5 py-2.5 bg-white/5 hover:bg-white/10 text-white border border-white/15 text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer"
            title="Edit Starting Weight, Target Weight & Body Fat Goals"
          >
            <Edit3 className="w-3.5 h-3.5 text-orange-400" />
            <span className="hidden sm:inline">Edit Goals</span>
          </button>

          <button
            type="button"
            onClick={handleResetSample}
            className="p-2.5 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white border border-white/15 rounded-lg transition-colors cursor-pointer"
            title="Load 8-Week Skyfit Sample Transformation"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 2. Core KPI Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Card 1: Starting Weight vs Current */}
        <div className="bg-[#111111] border border-white/10 p-4 sm:p-5 rounded-xl flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-widest text-gray-400">
              Current Weight
            </span>
            <Scale className="w-4 h-4 text-orange-400" />
          </div>
          <div className="my-2">
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl sm:text-3xl font-black text-white font-mono">
                {currentWeight.toFixed(1)}
              </span>
              <span className="text-xs text-gray-400 font-mono">kg</span>
            </div>
            <div className="flex items-center gap-1.5 mt-1 text-[11px] font-mono">
              {netWeightChange <= 0 ? (
                <span className={`${isWeightLoss ? 'text-emerald-400' : 'text-amber-400'} flex items-center font-semibold`}>
                  <TrendingDown className="w-3 h-3 mr-0.5 inline" />
                  {netWeightChange.toFixed(1)} kg
                </span>
              ) : (
                <span className={`${!isWeightLoss ? 'text-emerald-400' : 'text-amber-400'} flex items-center font-semibold`}>
                  <TrendingUp className="w-3 h-3 mr-0.5 inline" />
                  +{netWeightChange.toFixed(1)} kg
                </span>
              )}
              <span className="text-gray-500">from start ({profile.startingWeightKg} kg)</span>
            </div>
          </div>
          <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px] text-gray-400 uppercase font-mono">
            <span>Target:</span>
            <span className="text-orange-400 font-bold">{profile.targetWeightKg} kg</span>
          </div>
        </div>

        {/* Card 2: Current Body Fat % */}
        <div className="bg-[#111111] border border-white/10 p-4 sm:p-5 rounded-xl flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-widest text-gray-400">
              Current Body Fat
            </span>
            <Percent className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="my-2">
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl sm:text-3xl font-black text-white font-mono">
                {currentBodyFat.toFixed(1)}
              </span>
              <span className="text-xs text-cyan-400 font-mono">%</span>
            </div>
            <div className="flex items-center gap-1.5 mt-1 text-[11px] font-mono">
              {bodyFatDelta <= 0 ? (
                <span className="text-emerald-400 flex items-center font-semibold">
                  <TrendingDown className="w-3 h-3 mr-0.5 inline" />
                  {bodyFatDelta.toFixed(1)}%
                </span>
              ) : (
                <span className="text-amber-400 flex items-center font-semibold">
                  <TrendingUp className="w-3 h-3 mr-0.5 inline" />
                  +{bodyFatDelta.toFixed(1)}%
                </span>
              )}
              <span className="text-gray-500">from {profile.startingBodyFatPercent}%</span>
            </div>
          </div>
          <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px] text-gray-400 uppercase font-mono">
            <span>Target BF:</span>
            <span className="text-cyan-400 font-bold">{profile.targetBodyFatPercent}%</span>
          </div>
        </div>

        {/* Card 3: Lean Muscle & Composition */}
        <div className="bg-[#111111] border border-white/10 p-4 sm:p-5 rounded-xl flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-widest text-gray-400">
              Lean Muscle Mass
            </span>
            <Award className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="my-2">
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl sm:text-3xl font-black text-white font-mono">
                {currentLeanMassKg.toFixed(1)}
              </span>
              <span className="text-xs text-emerald-400 font-mono">kg</span>
            </div>
            <div className="flex items-center gap-1.5 mt-1 text-[11px] font-mono">
              <span className={leanMassDelta >= 0 ? 'text-emerald-400 font-semibold' : 'text-gray-400 font-semibold'}>
                {leanMassDelta >= 0 ? `+${leanMassDelta.toFixed(1)}` : leanMassDelta.toFixed(1)} kg
              </span>
              <span className="text-gray-500">lean tissue gain</span>
            </div>
          </div>
          <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px] text-gray-400 uppercase font-mono">
            <span>Fat Mass:</span>
            <span className="text-gray-300 font-bold">{currentFatMassKg.toFixed(1)} kg</span>
          </div>
        </div>

        {/* Card 4: Overall Goal Completion Progress */}
        <div className="bg-[#111111] border border-white/10 p-4 sm:p-5 rounded-xl flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-widest text-gray-400">
              Goal Completion
            </span>
            <Activity className="w-4 h-4 text-orange-500" />
          </div>
          <div className="my-2">
            <div className="flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black text-orange-400 font-mono">
                {progressPercent}%
              </span>
              <span className="text-xs text-gray-400 font-light">achieved</span>
            </div>
            {/* Progress Bar */}
            <div className="w-full bg-white/10 rounded-full h-2 mt-2 overflow-hidden">
              <div
                className="bg-gradient-to-r from-orange-500 to-amber-400 h-full rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
          <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[10px] text-gray-400 uppercase font-mono">
            <span>Remaining:</span>
            <span className="text-white font-bold">{weightRemaining.toFixed(1)} kg to go</span>
          </div>
        </div>
      </div>

      {/* 3. D3/Recharts Visualization Dashboard */}
      <div className="bg-[#111111] border border-white/10 rounded-2xl p-5 sm:p-7 shadow-2xl space-y-6">
        {/* Header & Chart Mode Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
              <h3 className="text-lg sm:text-xl font-bold uppercase text-white font-display">
                Transformation Trajectory
              </h3>
            </div>
            <p className="text-xs text-gray-400 font-light mt-0.5">
              Interactive timeline visualizing weight shift, body fat decline, and lean tissue preservation over time.
            </p>
          </div>

          {/* Chart Tabs */}
          <div className="flex items-center p-1 bg-black/60 border border-white/15 rounded-lg self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setActiveChartTab('weight')}
              className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-md transition-all cursor-pointer ${
                activeChartTab === 'weight'
                  ? 'bg-orange-500 text-black shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Weight Progress
            </button>
            <button
              type="button"
              onClick={() => setActiveChartTab('body_fat')}
              className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-md transition-all cursor-pointer ${
                activeChartTab === 'body_fat'
                  ? 'bg-cyan-500 text-black shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Body Fat %
            </button>
            <button
              type="button"
              onClick={() => setActiveChartTab('composition')}
              className={`px-3 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-md transition-all cursor-pointer ${
                activeChartTab === 'composition'
                  ? 'bg-emerald-500 text-black shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Lean vs. Fat Mass
            </button>
          </div>
        </div>

        {/* Chart Viewport */}
        <div className="w-full h-[340px] sm:h-[380px] pt-2">
          {chartData.length === 0 ? (
            <div className="w-full h-full flex flex-col items-center justify-center text-gray-500 space-y-2">
              <Scale className="w-10 h-10 opacity-30" />
              <p className="text-sm">No check-in entries found.</p>
              <button
                type="button"
                onClick={handleResetSample}
                className="text-xs text-orange-400 underline cursor-pointer"
              >
                Load Sample Data
              </button>
            </div>
          ) : activeChartTab === 'weight' ? (
            /* TAB 1: Weight Chart */
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 15, right: 25, left: 0, bottom: 25 }}>
                <defs>
                  <linearGradient id="weightGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#262626" vertical={false} />
                <XAxis
                  dataKey="date"
                  stroke="#737373"
                  tick={{ fill: '#a3a3a3', fontSize: 11, fontFamily: 'monospace' }}
                  tickLine={{ stroke: '#404040' }}
                />
                <YAxis
                  stroke="#737373"
                  domain={[
                    (dataMin: number) => Math.floor(Math.min(dataMin, profile.targetWeightKg) - 2),
                    (dataMax: number) => Math.ceil(Math.max(dataMax, profile.startingWeightKg) + 2),
                  ]}
                  tick={{ fill: '#a3a3a3', fontSize: 11, fontFamily: 'monospace' }}
                  tickLine={{ stroke: '#404040' }}
                  unit=" kg"
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      const diffFromTarget = (data.weight - profile.targetWeightKg).toFixed(1);
                      return (
                        <div className="bg-[#0C0C0C]/95 border border-white/20 p-3 rounded-lg shadow-2xl backdrop-blur-md text-white min-w-[190px]">
                          <div className="flex items-center justify-between text-[10px] font-mono text-gray-400 uppercase mb-1">
                            <span>{data.rawDate}</span>
                            <span className="text-orange-400 font-bold">Check-in #{data.index}</span>
                          </div>
                          <div className="text-xl font-black font-mono text-white flex items-baseline gap-1">
                            {data.weight} <span className="text-xs text-orange-400 font-normal">kg</span>
                          </div>
                          <div className="text-[11px] text-gray-300 font-mono mt-1 flex items-center justify-between">
                            <span>Distance to goal:</span>
                            <span className="font-semibold text-orange-400">{diffFromTarget} kg</span>
                          </div>
                          <div className="text-[11px] text-gray-300 font-mono flex items-center justify-between">
                            <span>Body Fat:</span>
                            <span className="font-semibold text-cyan-400">{data.bodyFat}%</span>
                          </div>
                          {data.notes && (
                            <p className="text-[10px] text-gray-400 italic mt-2 pt-1.5 border-t border-white/10 line-clamp-2">
                              "{data.notes}"
                            </p>
                          )}
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                {/* Target Weight Reference Line */}
                <ReferenceLine
                  y={profile.targetWeightKg}
                  stroke="#ea580c"
                  strokeDasharray="4 4"
                  strokeWidth={2}
                  label={{
                    value: `GOAL: ${profile.targetWeightKg} KG`,
                    fill: '#f97316',
                    fontSize: 11,
                    fontWeight: 700,
                    position: 'insideTopRight',
                  }}
                />
                {/* Starting Weight Reference Line */}
                <ReferenceLine
                  y={profile.startingWeightKg}
                  stroke="#525252"
                  strokeDasharray="3 3"
                  label={{
                    value: `START: ${profile.startingWeightKg} KG`,
                    fill: '#737373',
                    fontSize: 10,
                    position: 'insideBottomRight',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="weight"
                  name="Weight (kg)"
                  stroke="#f97316"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#weightGradient)"
                  dot={{ r: 4, fill: '#f97316', stroke: '#ffffff', strokeWidth: 1.5 }}
                  activeDot={{ r: 6, fill: '#ffffff', stroke: '#f97316', strokeWidth: 3 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : activeChartTab === 'body_fat' ? (
            /* TAB 2: Body Fat % Chart */
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 15, right: 25, left: 0, bottom: 25 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#262626" vertical={false} />
                <XAxis
                  dataKey="date"
                  stroke="#737373"
                  tick={{ fill: '#a3a3a3', fontSize: 11, fontFamily: 'monospace' }}
                  tickLine={{ stroke: '#404040' }}
                />
                <YAxis
                  stroke="#737373"
                  domain={[
                    (dataMin: number) => Math.max(3, Math.floor(Math.min(dataMin, profile.targetBodyFatPercent) - 2)),
                    (dataMax: number) => Math.ceil(Math.max(dataMax, profile.startingBodyFatPercent) + 2),
                  ]}
                  tick={{ fill: '#a3a3a3', fontSize: 11, fontFamily: 'monospace' }}
                  tickLine={{ stroke: '#404040' }}
                  unit="%"
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-[#0C0C0C]/95 border border-white/20 p-3 rounded-lg shadow-2xl backdrop-blur-md text-white min-w-[190px]">
                          <div className="text-[10px] font-mono text-gray-400 uppercase mb-1">
                            {data.rawDate} • Check-in #{data.index}
                          </div>
                          <div className="text-xl font-black font-mono text-cyan-400 flex items-baseline gap-1">
                            {data.bodyFat} <span className="text-xs text-white font-normal">% Body Fat</span>
                          </div>
                          <div className="text-[11px] text-gray-300 font-mono mt-1 flex items-center justify-between">
                            <span>Weight at weigh-in:</span>
                            <span className="font-semibold text-white">{data.weight} kg</span>
                          </div>
                          <div className="text-[11px] text-gray-300 font-mono flex items-center justify-between">
                            <span>Target Goal:</span>
                            <span className="font-semibold text-cyan-400">{profile.targetBodyFatPercent}%</span>
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <ReferenceLine
                  y={profile.targetBodyFatPercent}
                  stroke="#06b6d4"
                  strokeDasharray="4 4"
                  strokeWidth={2}
                  label={{
                    value: `GOAL: ${profile.targetBodyFatPercent}%`,
                    fill: '#22d3ee',
                    fontSize: 11,
                    fontWeight: 700,
                    position: 'insideTopRight',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="bodyFat"
                  name="Body Fat %"
                  stroke="#06b6d4"
                  strokeWidth={3}
                  dot={{ r: 5, fill: '#06b6d4', stroke: '#ffffff', strokeWidth: 2 }}
                  activeDot={{ r: 7, fill: '#ffffff', stroke: '#06b6d4', strokeWidth: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            /* TAB 3: Lean vs Fat Mass Stacked Composition */
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 15, right: 25, left: 0, bottom: 25 }}>
                <defs>
                  <linearGradient id="leanMassGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                  </linearGradient>
                  <linearGradient id="fatMassGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#262626" vertical={false} />
                <XAxis
                  dataKey="date"
                  stroke="#737373"
                  tick={{ fill: '#a3a3a3', fontSize: 11, fontFamily: 'monospace' }}
                  tickLine={{ stroke: '#404040' }}
                />
                <YAxis
                  stroke="#737373"
                  tick={{ fill: '#a3a3a3', fontSize: 11, fontFamily: 'monospace' }}
                  tickLine={{ stroke: '#404040' }}
                  unit=" kg"
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="bg-[#0C0C0C]/95 border border-white/20 p-3 rounded-lg shadow-2xl backdrop-blur-md text-white min-w-[200px]">
                          <div className="text-[10px] font-mono text-gray-400 uppercase mb-1">
                            {data.rawDate} • Composition
                          </div>
                          <div className="space-y-1 font-mono text-xs">
                            <div className="flex items-center justify-between text-emerald-400">
                              <span>Lean Muscle Mass:</span>
                              <span className="font-bold">{data.leanMass} kg</span>
                            </div>
                            <div className="flex items-center justify-between text-red-400">
                              <span>Body Fat Mass:</span>
                              <span className="font-bold">{data.fatMass} kg</span>
                            </div>
                            <div className="flex items-center justify-between text-white pt-1 border-t border-white/10">
                              <span>Total Body Weight:</span>
                              <span className="font-bold">{data.weight} kg</span>
                            </div>
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Legend
                  wrapperStyle={{ paddingTop: 10, fontSize: 11, fontFamily: 'monospace' }}
                />
                <Area
                  type="monotone"
                  dataKey="leanMass"
                  name="Lean Muscle Mass (kg)"
                  stroke="#10b981"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#leanMassGrad)"
                />
                <Area
                  type="monotone"
                  dataKey="fatMass"
                  name="Fat Mass (kg)"
                  stroke="#ef4444"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#fatMassGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Visual Legend / Annotation */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-white/10 text-xs font-mono text-gray-400">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-orange-500" />
            <span>Target Weight: <strong className="text-white">{profile.targetWeightKg} kg</strong></span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
            <span>Target Body Fat: <strong className="text-white">{profile.targetBodyFatPercent}%</strong></span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            <span>Current BMI: <strong className="text-white">{currentBmi}</strong></span>
          </div>
        </div>
      </div>

      {/* 4. Check-in History Table & Management */}
      <div className="bg-[#111111] border border-white/10 rounded-2xl p-5 sm:p-7 shadow-xl space-y-5">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h3 className="text-lg font-bold uppercase text-white font-display">
              Weigh-in & Scan History
            </h3>
            <p className="text-xs text-gray-400 font-light">
              Chronological log of verified check-ins and body composition notes.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleClearPersonal}
              className="text-xs text-gray-400 hover:text-red-400 underline font-mono transition-colors cursor-pointer"
            >
              Clear & Start Fresh
            </button>
          </div>
        </div>

        {/* Table / List */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs font-mono">
            <thead>
              <tr className="border-b border-white/15 text-gray-400 uppercase text-[10px] tracking-wider">
                <th className="py-3 px-3">Date</th>
                <th className="py-3 px-3">Weight (kg)</th>
                <th className="py-3 px-3">Body Fat %</th>
                <th className="py-3 px-3 hidden md:table-cell">Lean Mass</th>
                <th className="py-3 px-3 hidden md:table-cell">Fat Mass</th>
                <th className="py-3 px-3 hidden lg:table-cell">Measurements</th>
                <th className="py-3 px-3">Milestone Notes</th>
                <th className="py-3 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-gray-300">
              {sortedEntries.slice().reverse().map((entry, idx) => {
                const fatKg = (entry.weightKg * (entry.bodyFatPercent / 100)).toFixed(1);
                const leanKg = (entry.weightKg - parseFloat(fatKg)).toFixed(1);

                return (
                  <tr key={entry.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3.5 px-3 font-semibold text-white whitespace-nowrap">
                      {entry.date}
                      {idx === 0 && (
                        <span className="ml-2 px-1.5 py-0.5 rounded text-[9px] bg-orange-500/20 text-orange-400 border border-orange-500/30">
                          Latest
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-3 whitespace-nowrap">
                      <span className="font-bold text-white text-sm">{entry.weightKg}</span> kg
                    </td>
                    <td className="py-3.5 px-3 whitespace-nowrap text-cyan-300 font-semibold">
                      {entry.bodyFatPercent}%
                    </td>
                    <td className="py-3.5 px-3 hidden md:table-cell whitespace-nowrap text-emerald-400">
                      {leanKg} kg
                    </td>
                    <td className="py-3.5 px-3 hidden md:table-cell whitespace-nowrap text-red-400">
                      {fatKg} kg
                    </td>
                    <td className="py-3.5 px-3 hidden lg:table-cell whitespace-nowrap text-gray-400 text-[11px]">
                      {entry.waistCm || entry.chestCm || entry.armsCm ? (
                        <span>
                          {entry.waistCm ? `W: ${entry.waistCm}cm ` : ''}
                          {entry.chestCm ? `C: ${entry.chestCm}cm ` : ''}
                          {entry.armsCm ? `A: ${entry.armsCm}cm` : ''}
                        </span>
                      ) : (
                        <span className="text-gray-600">—</span>
                      )}
                    </td>
                    <td className="py-3.5 px-3 text-gray-400 max-w-xs truncate">
                      {entry.notes || <span className="text-gray-600 italic">No notes</span>}
                    </td>
                    <td className="py-3.5 px-3 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleDeleteEntry(entry.id)}
                        className="p-1 text-gray-500 hover:text-red-400 transition-colors cursor-pointer"
                        title="Delete this entry"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 5. Sky Fit Coach Recommendation Callout */}
      <div className="bg-gradient-to-r from-orange-500/15 via-[#141414] to-orange-500/10 border border-orange-500/30 p-6 rounded-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-5 goal-callout-card">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Flame className="w-4 h-4 text-orange-400" />
            <h4 className="text-sm font-bold uppercase text-white font-display">
              Accelerate Your Goal with a Sky Fit Trainer
            </h4>
          </div>
          <p className="text-xs text-gray-300 font-light max-w-2xl leading-relaxed">
            Need guidance on progressive overload or tailored macro breakdowns? Our certified coaches on the 4th floor at Gagan Regency provide structured InBody body composition analysis and customized nutrition advice.
          </p>
        </div>

        {onOpenTrial && (
          <button
            type="button"
            onClick={onOpenTrial}
            className="flex items-center gap-2 px-5 py-2.5 bg-orange-500 hover:bg-orange-600 text-black font-bold text-xs uppercase tracking-wider rounded-lg transition-all flex-shrink-0 cursor-pointer shadow-lg"
          >
            <span>Book Free 1-Day Pass</span>
            <ChevronRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        )}
      </div>

      {/* MODAL 1: Edit Profile & Goals */}
      {showProfileModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#111111] border border-white/20 rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="text-lg font-bold uppercase text-white font-display">
                  Set Your Transformation Goals
                </h3>
                <p className="text-xs text-gray-400 font-light">
                  Define your starting baseline and target milestones.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowProfileModal(false)}
                className="text-gray-400 hover:text-white text-lg p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              {/* Goal Focus */}
              <div>
                <label className="block text-xs uppercase font-mono tracking-wider text-gray-400 mb-1.5">
                  Primary Fitness Focus
                </label>
                <select
                  value={profileForm.goalType}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, goalType: e.target.value as FitnessGoalType })
                  }
                  className="w-full bg-[#181818] border border-white/20 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-orange-500 font-mono"
                >
                  <option value="fat_loss">Fat Loss & Leaning Out (Deficit focus)</option>
                  <option value="muscle_gain">Muscle Hypertrophy & Bulking (Surplus focus)</option>
                  <option value="recomp">Body Recomposition (Fat down, Muscle up)</option>
                  <option value="fitness">General Fitness & Cardiovascular Conditioning</option>
                </select>
              </div>

              {/* Starting vs Target Weight */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs uppercase font-mono tracking-wider text-gray-400 mb-1.5">
                    Starting Weight (kg) *
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={profileForm.startingWeightKg}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, startingWeightKg: parseFloat(e.target.value) || 0 })
                    }
                    className="w-full bg-[#181818] border border-white/20 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-orange-500 font-mono"
                    placeholder="e.g. 85.0"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase font-mono tracking-wider text-orange-400 mb-1.5">
                    Target Weight (kg) *
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={profileForm.targetWeightKg}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, targetWeightKg: parseFloat(e.target.value) || 0 })
                    }
                    className="w-full bg-[#181818] border border-orange-500/50 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-orange-500 font-mono"
                    placeholder="e.g. 74.0"
                  />
                </div>
              </div>

              {/* Starting vs Target Body Fat */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs uppercase font-mono tracking-wider text-gray-400 mb-1.5">
                    Starting Body Fat % *
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={profileForm.startingBodyFatPercent}
                    onChange={(e) =>
                      setProfileForm({
                        ...profileForm,
                        startingBodyFatPercent: parseFloat(e.target.value) || 0,
                      })
                    }
                    className="w-full bg-[#181818] border border-white/20 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-orange-500 font-mono"
                    placeholder="e.g. 25.0"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase font-mono tracking-wider text-cyan-400 mb-1.5">
                    Target Body Fat % *
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={profileForm.targetBodyFatPercent}
                    onChange={(e) =>
                      setProfileForm({
                        ...profileForm,
                        targetBodyFatPercent: parseFloat(e.target.value) || 0,
                      })
                    }
                    className="w-full bg-[#181818] border border-cyan-500/50 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500 font-mono"
                    placeholder="e.g. 15.0"
                  />
                </div>
              </div>

              {/* Member Height & Timeline */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs uppercase font-mono tracking-wider text-gray-400 mb-1.5">
                    Height (cm)
                  </label>
                  <input
                    type="number"
                    value={profileForm.heightCm}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, heightCm: parseInt(e.target.value) || 175 })
                    }
                    className="w-full bg-[#181818] border border-white/20 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-orange-500 font-mono"
                    placeholder="178"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase font-mono tracking-wider text-gray-400 mb-1.5">
                    Target Goal Date
                  </label>
                  <input
                    type="date"
                    value={profileForm.targetDate}
                    onChange={(e) => setProfileForm({ ...profileForm, targetDate: e.target.value })}
                    className="w-full bg-[#181818] border border-white/20 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-orange-500 font-mono"
                  />
                </div>
              </div>

              {/* Form Actions */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setShowProfileModal(false)}
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 text-gray-300 text-xs uppercase font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-orange-500 hover:bg-orange-600 text-black text-xs uppercase font-bold tracking-wider rounded-lg transition-colors cursor-pointer shadow-lg"
                >
                  Save Goals
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: Add New Check-in Entry */}
      {showAddEntryModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#111111] border border-white/20 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-5 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="text-lg font-bold uppercase text-white font-display">
                  Record Progress Check-in
                </h3>
                <p className="text-xs text-gray-400 font-light">
                  Input today's scale weight and body fat percentage.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddEntryModal(false)}
                className="text-gray-400 hover:text-white text-lg p-1 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddEntry} className="space-y-4">
              {/* Date */}
              <div>
                <label className="block text-xs uppercase font-mono tracking-wider text-gray-400 mb-1.5">
                  Check-in Date *
                </label>
                <input
                  type="date"
                  required
                  value={newEntryForm.date}
                  onChange={(e) => setNewEntryForm({ ...newEntryForm, date: e.target.value })}
                  className="w-full bg-[#181818] border border-white/20 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-orange-500 font-mono"
                />
              </div>

              {/* Weight & Body Fat */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs uppercase font-mono tracking-wider text-orange-400 mb-1.5">
                    Weight (kg) *
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={newEntryForm.weightKg}
                    onChange={(e) => setNewEntryForm({ ...newEntryForm, weightKg: e.target.value })}
                    className="w-full bg-[#181818] border border-orange-500/50 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-orange-500 font-mono"
                    placeholder="e.g. 77.5"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase font-mono tracking-wider text-cyan-400 mb-1.5">
                    Body Fat %
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={newEntryForm.bodyFatPercent}
                    onChange={(e) => setNewEntryForm({ ...newEntryForm, bodyFatPercent: e.target.value })}
                    className="w-full bg-[#181818] border border-white/20 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500 font-mono"
                    placeholder="e.g. 19.5"
                  />
                </div>
              </div>

              {/* Optional Measurements */}
              <div>
                <label className="block text-xs uppercase font-mono tracking-wider text-gray-400 mb-1.5">
                  Optional Body Measurements (cm)
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="number"
                    step="0.5"
                    value={newEntryForm.waistCm}
                    onChange={(e) => setNewEntryForm({ ...newEntryForm, waistCm: e.target.value })}
                    className="bg-[#181818] border border-white/15 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder-gray-500 font-mono"
                    placeholder="Waist"
                  />
                  <input
                    type="number"
                    step="0.5"
                    value={newEntryForm.chestCm}
                    onChange={(e) => setNewEntryForm({ ...newEntryForm, chestCm: e.target.value })}
                    className="bg-[#181818] border border-white/15 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder-gray-500 font-mono"
                    placeholder="Chest"
                  />
                  <input
                    type="number"
                    step="0.5"
                    value={newEntryForm.armsCm}
                    onChange={(e) => setNewEntryForm({ ...newEntryForm, armsCm: e.target.value })}
                    className="bg-[#181818] border border-white/15 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder-gray-500 font-mono"
                    placeholder="Arms"
                  />
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs uppercase font-mono tracking-wider text-gray-400 mb-1.5">
                  Workout / Diet Notes
                </label>
                <textarea
                  rows={2}
                  value={newEntryForm.notes}
                  onChange={(e) => setNewEntryForm({ ...newEntryForm, notes: e.target.value })}
                  className="w-full bg-[#181818] border border-white/20 rounded-lg px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-orange-500 font-mono resize-none"
                  placeholder="e.g. Trained legs on 4th floor squat rack, hit personal best!"
                />
              </div>

              {/* Form Actions */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setShowAddEntryModal(false)}
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 text-gray-300 text-xs uppercase font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-orange-500 hover:bg-orange-600 text-black text-xs uppercase font-bold tracking-wider rounded-lg transition-colors cursor-pointer shadow-lg"
                >
                  Save Check-in
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
