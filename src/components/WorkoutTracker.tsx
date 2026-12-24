import React, { useState, useEffect, useMemo } from 'react';
import { 
  Dumbbell, 
  Plus, 
  Trash2, 
  CheckCircle2, 
  TrendingUp, 
  Calendar, 
  Flame, 
  Award, 
  History, 
  BarChart3, 
  ChevronRight, 
  RotateCcw,
  Sparkles,
  Layers,
  ArrowUpRight,
  Filter
} from 'lucide-react';
import { WorkoutExerciseLog, WorkoutSet, MuscleGroup } from '../types';

const STORAGE_KEY = 'skyfit_workout_logs_v1';

const MUSCLE_EXERCISES: Record<MuscleGroup, string[]> = {
  Chest: ['Barbell Bench Press', 'Incline Dumbbell Press', 'Cable Crossover', 'Dips', 'Push-ups'],
  Back: ['Deadlift', 'Lat Pulldown', 'Barbell Bent-Over Row', 'Seated Cable Row', 'Pull-ups'],
  Legs: ['Barbell Back Squat', 'Leg Press', 'Romanian Deadlift', 'Leg Extension', 'Hamstring Curl'],
  Shoulders: ['Overhead Barbell Press', 'Dumbbell Lateral Raise', 'Face Pulls', 'Arnold Press'],
  Arms: ['Barbell Bicep Curl', 'Hammer Curl', 'Tricep Rope Pushdown', 'Skull Crushers'],
  Core: ['Hanging Leg Raise', 'Cable Woodchopper', 'Plank Hold (sec)', 'Ab Wheel Rollout'],
  'Full Body': ['Clean and Press', 'Kettlebell Swings', 'Thrusters', 'Burpees'],
};

const getLocalDateString = (date: Date = new Date()): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

// Seed sample data for immediate visual feedback
const getInitialSampleLogs = (): WorkoutExerciseLog[] => {
  const today = getLocalDateString();
  const twoDaysAgo = getLocalDateString(new Date(Date.now() - 2 * 86400000));
  const fourDaysAgo = getLocalDateString(new Date(Date.now() - 4 * 86400000));

  return [
    {
      id: 'sample-1',
      exerciseName: 'Barbell Bench Press',
      muscleGroup: 'Chest',
      date: today,
      createdAt: Date.now() - 1000 * 60 * 30,
      notes: 'Felt explosive on 3rd set. Spotter helped on last rep.',
      sets: [
        { id: 's1-1', setNumber: 1, weightKg: 60, reps: 12, completed: true },
        { id: 's1-2', setNumber: 2, weightKg: 70, reps: 10, completed: true },
        { id: 's1-3', setNumber: 3, weightKg: 80, reps: 8, completed: true },
        { id: 's1-4', setNumber: 4, weightKg: 85, reps: 5, completed: true },
      ],
    },
    {
      id: 'sample-2',
      exerciseName: 'Incline Dumbbell Press',
      muscleGroup: 'Chest',
      date: today,
      createdAt: Date.now() - 1000 * 60 * 15,
      notes: 'Upper chest focus, slow eccentric.',
      sets: [
        { id: 's2-1', setNumber: 1, weightKg: 24, reps: 12, completed: true },
        { id: 's2-2', setNumber: 2, weightKg: 28, reps: 8, completed: true },
        { id: 's2-3', setNumber: 3, weightKg: 30, reps: 6, completed: true },
      ],
    },
    {
      id: 'sample-3',
      exerciseName: 'Barbell Back Squat',
      muscleGroup: 'Legs',
      date: twoDaysAgo,
      createdAt: Date.now() - 2 * 86400000,
      notes: 'Sky Fit 4th floor squat rack. Hit parallel depth.',
      sets: [
        { id: 's3-1', setNumber: 1, weightKg: 70, reps: 12, completed: true },
        { id: 's3-2', setNumber: 2, weightKg: 90, reps: 10, completed: true },
        { id: 's3-3', setNumber: 3, weightKg: 105, reps: 8, completed: true },
        { id: 's3-4', setNumber: 4, weightKg: 115, reps: 5, completed: true },
      ],
    },
    {
      id: 'sample-4',
      exerciseName: 'Lat Pulldown',
      muscleGroup: 'Back',
      date: fourDaysAgo,
      createdAt: Date.now() - 4 * 86400000,
      notes: 'Wide grip pulldowns, full stretch at top.',
      sets: [
        { id: 's4-1', setNumber: 1, weightKg: 50, reps: 12, completed: true },
        { id: 's4-2', setNumber: 2, weightKg: 60, reps: 10, completed: true },
        { id: 's4-3', setNumber: 3, weightKg: 70, reps: 8, completed: true },
      ],
    },
  ];
};

export const WorkoutTracker: React.FC = () => {
  // Load initial logs
  const [logs, setLogs] = useState<WorkoutExerciseLog[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Failed to load workout logs from localStorage', e);
    }
    return getInitialSampleLogs();
  });

  // Form State
  const [selectedDate, setSelectedDate] = useState<string>(() => getLocalDateString());
  const [selectedMuscle, setSelectedMuscle] = useState<MuscleGroup>('Chest');
  const [exerciseName, setExerciseName] = useState<string>('Barbell Bench Press');
  const [notes, setNotes] = useState<string>('');
  const [sets, setSets] = useState<WorkoutSet[]>([
    { id: 'init-1', setNumber: 1, weightKg: 60, reps: 10, completed: true },
    { id: 'init-2', setNumber: 2, weightKg: 70, reps: 8, completed: true },
    { id: 'init-3', setNumber: 3, weightKg: 80, reps: 6, completed: true },
  ]);
  const [activeTab, setActiveTab] = useState<'log' | 'history' | 'analytics'>('log');
  const [filterExercise, setFilterExercise] = useState<string>('All');
  const [showSavedToast, setShowSavedToast] = useState(false);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
    } catch (e) {
      console.error('Failed to persist workout logs', e);
    }
  }, [logs]);

  // Set management
  const handleAddSet = () => {
    const lastSet = sets[sets.length - 1];
    const newSet: WorkoutSet = {
      id: `set-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
      setNumber: sets.length + 1,
      weightKg: lastSet ? lastSet.weightKg : 50,
      reps: lastSet ? lastSet.reps : 10,
      completed: true,
    };
    setSets([...sets, newSet]);
  };

  const handleUpdateSet = (index: number, field: keyof WorkoutSet, value: any) => {
    setSets((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  };

  const handleRemoveSet = (index: number) => {
    if (sets.length <= 1) return;
    setSets((prev) => {
      const filtered = prev.filter((_, i) => i !== index);
      return filtered.map((s, idx) => ({ ...s, setNumber: idx + 1 }));
    });
  };

  const handleSaveExercise = (e: React.FormEvent) => {
    e.preventDefault();
    if (!exerciseName.trim() || sets.length === 0) return;

    const newLog: WorkoutExerciseLog = {
      id: `log-${Date.now()}`,
      exerciseName: exerciseName.trim(),
      muscleGroup: selectedMuscle,
      date: selectedDate,
      sets: sets.map((s, i) => ({ ...s, setNumber: i + 1 })),
      notes: notes.trim() || undefined,
      createdAt: Date.now(),
    };

    setLogs([newLog, ...logs]);
    setNotes('');
    setShowSavedToast(true);
    setTimeout(() => setShowSavedToast(false), 3000);
  };

  const handleDeleteLog = (logId: string) => {
    setLogs((prev) => prev.filter((l) => l.id !== logId));
  };

  const handleResetToSample = () => {
    const samples = getInitialSampleLogs();
    setLogs(samples);
  };

  // Metrics calculation
  const stats = useMemo(() => {
    let totalVolume = 0;
    let totalSets = 0;
    const uniqueDates = new Set<string>();
    const exercisesCount = new Set<string>();

    logs.forEach((log) => {
      uniqueDates.add(log.date);
      exercisesCount.add(log.exerciseName);
      log.sets.forEach((set) => {
        if (set.completed) {
          totalVolume += (set.weightKg || 0) * (set.reps || 0);
          totalSets += 1;
        }
      });
    });

    return {
      totalVolume,
      totalSets,
      totalWorkouts: uniqueDates.size,
      distinctExercises: exercisesCount.size,
    };
  }, [logs]);

  // Volume grouped by date for progression chart
  const dateVolumeData = useMemo(() => {
    const map = new Map<string, number>();
    logs.forEach((log) => {
      let logVol = 0;
      log.sets.forEach((s) => {
        if (s.completed) logVol += (s.weightKg || 0) * (s.reps || 0);
      });
      map.set(log.date, (map.get(log.date) || 0) + logVol);
    });

    // Sort chronologically
    const sorted = Array.from(map.entries())
      .map(([date, volume]) => ({ date, volume }))
      .sort((a, b) => a.date.localeCompare(b.date));

    // Limit to latest 7 days
    return sorted.slice(-7);
  }, [logs]);

  const maxVolumeInChart = useMemo(() => {
    if (dateVolumeData.length === 0) return 1000;
    return Math.max(...dateVolumeData.map((d) => d.volume), 1000);
  }, [dateVolumeData]);

  // Unique exercises for filtering
  const allUniqueExercises = useMemo(() => {
    const set = new Set<string>();
    logs.forEach((l) => set.add(l.exerciseName));
    return ['All', ...Array.from(set)];
  }, [logs]);

  // Filtered logs
  const filteredLogs = useMemo(() => {
    if (filterExercise === 'All') return logs;
    return logs.filter((l) => l.exerciseName === filterExercise);
  }, [logs, filterExercise]);

  // Exercise selected for 1RM Estimator (defaults to first logged exercise when filter is 'All')
  const selected1RMExercise = useMemo(() => {
    const unique = allUniqueExercises.filter((e) => e !== 'All');
    if (filterExercise !== 'All' && unique.includes(filterExercise)) {
      return filterExercise;
    }
    return unique[0] || '';
  }, [allUniqueExercises, filterExercise]);

  // Estimated 1RM calculation for the selected exercise
  const exercise1RM = useMemo(() => {
    if (!selected1RMExercise) return null;
    let maxEstimated1RM = 0;
    let heaviestWeight = 0;

    logs
      .filter((l) => l.exerciseName === selected1RMExercise)
      .forEach((log) => {
        log.sets.forEach((s) => {
          if (s.completed && s.reps > 0) {
            // Epley 1RM formula: weight * (1 + reps / 30)
            const est1RM = s.weightKg * (1 + s.reps / 30);
            if (est1RM > maxEstimated1RM) maxEstimated1RM = est1RM;
            if (s.weightKg > heaviestWeight) heaviestWeight = s.weightKg;
          }
        });
      });

    return {
      estimated1RM: Math.round(maxEstimated1RM),
      heaviestWeight,
    };
  }, [logs, selected1RMExercise]);

  return (
    <div className="bg-[#0C0C0C] border border-white/10 rounded-2xl p-4 sm:p-8 shadow-2xl space-y-8">
      {/* Tracker Top Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
            <span className="text-orange-500 font-bold uppercase tracking-[0.25em] text-[10px] font-mono">
              Sky Fit Training Hub
            </span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black uppercase text-white font-display flex items-center gap-3">
            <span>WORKOUT</span>
            <span className="text-orange-500 italic">PROGRESS TRACKER</span>
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm font-light mt-1">
            Log exercises, sets, weights, and reps to monitor progressive overload on the 4th-floor training deck.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center bg-[#141414] p-1 border border-white/10 rounded-lg self-start">
          <button
            type="button"
            onClick={() => setActiveTab('log')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-md transition-all ${
              activeTab === 'log'
                ? 'bg-orange-500 text-black shadow-md'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Log Exercise</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('history')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-md transition-all ${
              activeTab === 'history'
                ? 'bg-orange-500 text-black shadow-md'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <History className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Session Logs ({logs.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('analytics')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-md transition-all ${
              activeTab === 'analytics'
                ? 'bg-orange-500 text-black shadow-md'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Volume & 1RM</span>
          </button>
        </div>
      </div>

      {/* Metrics Summary Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-[#111111] border border-white/10 p-4 rounded-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400 block">Total Volume</span>
            <span className="text-xl sm:text-2xl font-black text-white font-display">
              {stats.totalVolume.toLocaleString()} <span className="text-xs text-orange-500 font-normal">kg</span>
            </span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
            <Flame className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-[#111111] border border-white/10 p-4 rounded-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400 block">Completed Sets</span>
            <span className="text-xl sm:text-2xl font-black text-white font-display">
              {stats.totalSets} <span className="text-xs text-orange-500 font-normal">sets</span>
            </span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
            <Layers className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-[#111111] border border-white/10 p-4 rounded-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400 block">Sessions Logged</span>
            <span className="text-xl sm:text-2xl font-black text-white font-display">
              {stats.totalWorkouts} <span className="text-xs text-orange-500 font-normal">days</span>
            </span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
            <Calendar className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-[#111111] border border-white/10 p-4 rounded-xl flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400 block">Exercises Hit</span>
            <span className="text-xl sm:text-2xl font-black text-white font-display">
              {stats.distinctExercises} <span className="text-xs text-orange-500 font-normal">moves</span>
            </span>
          </div>
          <div className="w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
            <Dumbbell className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* TAB 1: LOG EXERCISE FORM */}
      {activeTab === 'log' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Log Form */}
          <div className="lg:col-span-8 bg-[#121212] border border-white/10 p-5 sm:p-6 rounded-xl space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h3 className="text-base sm:text-lg font-bold uppercase text-white font-display">
                  Record Exercise & Sets
                </h3>
                <p className="text-xs text-gray-400 font-light">
                  Input target weight in kg and completed repetitions.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-orange-500" />
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="bg-[#0A0A0A] border border-white/20 text-white text-xs px-2.5 py-1.5 rounded focus:outline-none focus:border-orange-500 font-mono"
                />
              </div>
            </div>

            <form onSubmit={handleSaveExercise} className="space-y-6">
              {/* Muscle Group Pill Selector */}
              <div>
                <label className="text-xs uppercase font-mono text-gray-400 tracking-wider mb-2 block">
                  1. Select Target Muscle Group:
                </label>
                <div className="flex flex-wrap gap-2">
                  {(['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core', 'Full Body'] as MuscleGroup[]).map(
                    (group) => {
                      const isSelected = selectedMuscle === group;
                      return (
                        <button
                          key={group}
                          type="button"
                          onClick={() => {
                            setSelectedMuscle(group);
                            setExerciseName(MUSCLE_EXERCISES[group][0] || '');
                          }}
                          className={`px-3 py-1.5 rounded text-xs font-semibold uppercase tracking-wider transition-all ${
                            isSelected
                              ? 'bg-orange-500 text-black'
                              : 'bg-[#1a1a1a] text-gray-300 hover:text-white hover:bg-[#252525] border border-white/10'
                          }`}
                        >
                          {group}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              {/* Exercise Name & Quick Suggestions */}
              <div className="space-y-2">
                <label className="text-xs uppercase font-mono text-gray-400 tracking-wider flex items-center justify-between">
                  <span>2. Exercise Name:</span>
                  <span className="text-[10px] text-orange-400 font-light lowercase">click suggestions below</span>
                </label>
                <input
                  type="text"
                  required
                  value={exerciseName}
                  onChange={(e) => setExerciseName(e.target.value)}
                  placeholder="e.g. Barbell Bench Press"
                  className="w-full px-4 py-2.5 bg-[#0C0C0C] border border-white/20 text-white text-sm rounded-lg focus:outline-none focus:border-orange-500 font-medium"
                />

                {/* Quick Suggestion Chips for Selected Muscle Group */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {MUSCLE_EXERCISES[selectedMuscle].map((ex) => (
                    <button
                      key={ex}
                      type="button"
                      onClick={() => setExerciseName(ex)}
                      className={`text-[11px] px-2.5 py-1 rounded transition-colors ${
                        exerciseName === ex
                          ? 'bg-orange-500/20 text-orange-400 border border-orange-500/50 font-medium'
                          : 'bg-[#181818] text-gray-400 hover:text-white hover:bg-[#222] border border-white/5'
                      }`}
                    >
                      {ex}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dynamic Sets Table */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs uppercase font-mono text-gray-400 tracking-wider">
                    3. Sets, Weights (kg) & Repetitions:
                  </label>
                  <button
                    type="button"
                    onClick={handleAddSet}
                    className="text-xs font-semibold text-orange-400 hover:text-orange-300 uppercase tracking-wider flex items-center gap-1 bg-orange-500/10 px-2.5 py-1 rounded border border-orange-500/30 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Set</span>
                  </button>
                </div>

                <div className="bg-[#0A0A0A] border border-white/10 rounded-lg overflow-hidden">
                  <div className="grid grid-cols-12 gap-2 bg-[#161616] px-3 py-2 text-[10px] uppercase font-mono text-gray-400 tracking-wider border-b border-white/10">
                    <div className="col-span-2 text-center">Set</div>
                    <div className="col-span-4">Weight (kg)</div>
                    <div className="col-span-4">Reps</div>
                    <div className="col-span-2 text-center">Done</div>
                  </div>

                  <div className="divide-y divide-white/5">
                    {sets.map((set, index) => (
                      <div key={set.id} className="grid grid-cols-12 gap-2 px-3 py-2.5 items-center hover:bg-white/[0.02]">
                        {/* Set Number */}
                        <div className="col-span-2 text-center font-mono text-xs font-bold text-orange-500">
                          #{index + 1}
                        </div>

                        {/* Weight in kg */}
                        <div className="col-span-4 flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              handleUpdateSet(index, 'weightKg', Math.max(0, (Number(set.weightKg) || 0) - 2.5))
                            }
                            className="w-6 h-6 rounded bg-[#202020] hover:bg-[#303030] text-gray-300 flex items-center justify-center text-xs font-mono"
                          >
                            -
                          </button>
                          <input
                            type="number"
                            step="0.5"
                            min="0"
                            required
                            value={set.weightKg}
                            onChange={(e) => handleUpdateSet(index, 'weightKg', parseFloat(e.target.value) || 0)}
                            className="w-full bg-[#181818] border border-white/10 px-2 py-1 text-center font-mono text-xs text-white rounded focus:outline-none focus:border-orange-500"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              handleUpdateSet(index, 'weightKg', (Number(set.weightKg) || 0) + 2.5)
                            }
                            className="w-6 h-6 rounded bg-[#202020] hover:bg-[#303030] text-gray-300 flex items-center justify-center text-xs font-mono"
                          >
                            +
                          </button>
                        </div>

                        {/* Reps */}
                        <div className="col-span-4 flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              handleUpdateSet(index, 'reps', Math.max(1, (Number(set.reps) || 0) - 1))
                            }
                            className="w-6 h-6 rounded bg-[#202020] hover:bg-[#303030] text-gray-300 flex items-center justify-center text-xs font-mono"
                          >
                            -
                          </button>
                          <input
                            type="number"
                            min="1"
                            required
                            value={set.reps}
                            onChange={(e) => handleUpdateSet(index, 'reps', parseInt(e.target.value) || 0)}
                            className="w-full bg-[#181818] border border-white/10 px-2 py-1 text-center font-mono text-xs text-white rounded focus:outline-none focus:border-orange-500"
                          />
                          <button
                            type="button"
                            onClick={() => handleUpdateSet(index, 'reps', (Number(set.reps) || 0) + 1)}
                            className="w-6 h-6 rounded bg-[#202020] hover:bg-[#303030] text-gray-300 flex items-center justify-center text-xs font-mono"
                          >
                            +
                          </button>
                        </div>

                        {/* Complete & Delete actions */}
                        <div className="col-span-2 flex items-center justify-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleUpdateSet(index, 'completed', !set.completed)}
                            className={`p-1 rounded transition-colors ${
                              set.completed ? 'text-green-400 bg-green-500/10' : 'text-gray-500 bg-white/5'
                            }`}
                            title="Mark completed"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                          </button>
                          {sets.length > 1 && (
                            <button
                              type="button"
                              onClick={() => handleRemoveSet(index)}
                              className="text-gray-500 hover:text-red-400 p-1"
                              title="Delete set"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Optional Notes */}
              <div>
                <label className="text-xs uppercase font-mono text-gray-400 tracking-wider mb-1.5 block">
                  Session Notes (Optional):
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. New Personal Record, RPE 8, smooth eccentric tempo..."
                  className="w-full px-3.5 py-2 bg-[#0C0C0C] border border-white/15 text-white text-xs rounded-lg focus:outline-none focus:border-orange-500"
                />
              </div>

              {/* Submit Button */}
              <div className="flex items-center gap-4">
                <button
                  type="submit"
                  className="flex-1 py-3 bg-orange-500 hover:bg-orange-600 text-black font-bold uppercase tracking-wider text-xs rounded-lg transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4 stroke-[2.5]" />
                  <span>Log Workout to History</span>
                </button>

                {showSavedToast && (
                  <span className="text-xs text-green-400 font-mono animate-in fade-in duration-200 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" /> Logged!
                  </span>
                )}
              </div>
            </form>
          </div>

          {/* Side Panel: Quick Presets & Tips */}
          <div className="lg:col-span-4 space-y-6">
            {/* Quick Templates Card */}
            <div className="bg-[#121212] border border-white/10 p-5 rounded-xl space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-orange-500" />
                <h4 className="text-xs font-bold uppercase text-white tracking-wider">
                  Sky Fit Routine Templates
                </h4>
              </div>
              <p className="text-[11px] text-gray-400 font-light">
                One-click templates configured for standard gym workouts:
              </p>

              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedMuscle('Chest');
                    setExerciseName('Barbell Bench Press');
                    setSets([
                      { id: '1', setNumber: 1, weightKg: 60, reps: 12, completed: true },
                      { id: '2', setNumber: 2, weightKg: 75, reps: 10, completed: true },
                      { id: '3', setNumber: 3, weightKg: 85, reps: 6, completed: true },
                      { id: '4', setNumber: 4, weightKg: 90, reps: 4, completed: true },
                    ]);
                  }}
                  className="w-full text-left p-2.5 bg-[#181818] hover:bg-[#202020] border border-white/5 hover:border-orange-500/40 rounded text-xs transition-colors flex items-center justify-between group"
                >
                  <div>
                    <span className="font-semibold text-white group-hover:text-orange-400 block">
                      Heavy Chest Push Split
                    </span>
                    <span className="text-[10px] text-gray-500">Bench Press · 4 Sets (60-90 kg)</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-orange-400" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedMuscle('Legs');
                    setExerciseName('Barbell Back Squat');
                    setSets([
                      { id: '1', setNumber: 1, weightKg: 70, reps: 12, completed: true },
                      { id: '2', setNumber: 2, weightKg: 90, reps: 10, completed: true },
                      { id: '3', setNumber: 3, weightKg: 110, reps: 8, completed: true },
                    ]);
                  }}
                  className="w-full text-left p-2.5 bg-[#181818] hover:bg-[#202020] border border-white/5 hover:border-orange-500/40 rounded text-xs transition-colors flex items-center justify-between group"
                >
                  <div>
                    <span className="font-semibold text-white group-hover:text-orange-400 block">
                      Leg Hypertrophy
                    </span>
                    <span className="text-[10px] text-gray-500">Back Squats · 3 Sets (70-110 kg)</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-orange-400" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedMuscle('Back');
                    setExerciseName('Lat Pulldown');
                    setSets([
                      { id: '1', setNumber: 1, weightKg: 50, reps: 12, completed: true },
                      { id: '2', setNumber: 2, weightKg: 65, reps: 10, completed: true },
                      { id: '3', setNumber: 3, weightKg: 75, reps: 8, completed: true },
                    ]);
                  }}
                  className="w-full text-left p-2.5 bg-[#181818] hover:bg-[#202020] border border-white/5 hover:border-orange-500/40 rounded text-xs transition-colors flex items-center justify-between group"
                >
                  <div>
                    <span className="font-semibold text-white group-hover:text-orange-400 block">
                      V-Taper Back Pull
                    </span>
                    <span className="text-[10px] text-gray-500">Lat Pulldown · 3 Sets (50-75 kg)</span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-orange-400" />
                </button>
              </div>
            </div>

            {/* AIIMS Doctor / Student 30-min quick note */}
            <div className="bg-gradient-to-br from-[#121212] to-[#1a1208] border border-orange-500/30 p-5 rounded-xl space-y-2 workout-tip-card">
              <span className="text-[10px] uppercase font-mono text-orange-400 tracking-wider block">
                AIIMS Resident Tip
              </span>
              <h4 className="text-xs font-bold uppercase text-white">Short On Time?</h4>
              <p className="text-[11px] text-gray-300 font-light leading-relaxed">
                Log compound lifts (Squat, Bench, Deadlift, Overhead Press) for 3-4 working sets each. 30 minutes on our 4th-floor equipment produces maximum strength adaptations with minimum time.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: SESSION LOGS / HISTORY */}
      {activeTab === 'history' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#121212] p-4 rounded-xl border border-white/10">
            <div className="flex items-center gap-3">
              <Filter className="w-4 h-4 text-orange-500" />
              <span className="text-xs font-mono uppercase tracking-wider text-gray-400">Filter Exercise:</span>
              <select
                value={filterExercise}
                onChange={(e) => setFilterExercise(e.target.value)}
                className="bg-[#0A0A0A] border border-white/20 text-white text-xs px-3 py-1.5 rounded focus:outline-none focus:border-orange-500 font-medium"
              >
                {allUniqueExercises.map((ex) => (
                  <option key={ex} value={ex}>
                    {ex}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleResetToSample}
                className="text-[11px] text-gray-400 hover:text-white px-3 py-1.5 rounded border border-white/10 hover:border-white/30 transition-colors flex items-center gap-1.5"
                title="Reset sample test logs"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset Demo Logs</span>
              </button>
            </div>
          </div>

          {filteredLogs.length === 0 ? (
            <div className="text-center py-16 bg-[#121212] border border-white/10 rounded-xl space-y-3">
              <Dumbbell className="w-8 h-8 text-gray-600 mx-auto" />
              <h3 className="text-sm font-bold uppercase text-white">No Workout Logs Found</h3>
              <p className="text-xs text-gray-400 font-light">
                Start recording your sets using the "Log Exercise" tab above!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredLogs.map((log) => {
                const totalLogVol = log.sets.reduce(
                  (acc, s) => acc + (s.completed ? (s.weightKg || 0) * (s.reps || 0) : 0),
                  0
                );
                return (
                  <div
                    key={log.id}
                    className="bg-[#121212] border border-white/10 hover:border-orange-500/40 transition-all p-5 rounded-xl space-y-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-3">
                      <div className="flex items-center gap-3">
                        <span className="px-2.5 py-1 bg-orange-500/10 border border-orange-500/30 text-orange-400 text-[10px] uppercase font-mono tracking-wider rounded">
                          {log.muscleGroup}
                        </span>
                        <h4 className="text-sm sm:text-base font-bold text-white uppercase tracking-wide">
                          {log.exerciseName}
                        </h4>
                      </div>

                      <div className="flex items-center gap-4 text-xs font-mono text-gray-400">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-gray-500" />
                          <span>{log.date}</span>
                        </span>
                        <span className="text-orange-400 font-semibold">{totalLogVol.toLocaleString()} kg</span>
                        <button
                          type="button"
                          onClick={() => handleDeleteLog(log.id)}
                          className="text-gray-500 hover:text-red-400 p-1 transition-colors"
                          title="Delete entry"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Sets Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-2">
                      {log.sets.map((s) => (
                        <div
                          key={s.id}
                          className="bg-[#0A0A0A] border border-white/5 p-2.5 rounded text-center space-y-0.5"
                        >
                          <span className="text-[9px] uppercase font-mono text-gray-500 block">
                            Set #{s.setNumber}
                          </span>
                          <span className="text-xs font-bold text-white font-mono block">
                            {s.weightKg} kg × {s.reps}
                          </span>
                          <span className="text-[9px] text-orange-500/90 font-mono">
                            {(s.weightKg * s.reps).toLocaleString()} kg vol
                          </span>
                        </div>
                      ))}
                    </div>

                    {log.notes && (
                      <p className="text-[11px] text-gray-400 italic bg-[#0A0A0A] px-3 py-1.5 rounded border-l-2 border-orange-500">
                        "{log.notes}"
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: VOLUME & 1RM ANALYTICS */}
      {activeTab === 'analytics' && (
        <div className="space-y-8">
          {/* Progression Chart */}
          <div className="bg-[#121212] border border-white/10 p-6 rounded-xl space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="text-[10px] uppercase font-mono text-orange-400 tracking-wider block">
                  Progressive Overload
                </span>
                <h3 className="text-base sm:text-lg font-bold uppercase text-white font-display">
                  Daily Volume Progression (kg)
                </h3>
              </div>
              <span className="text-xs text-gray-400 font-mono">Last 7 Active Dates</span>
            </div>

            {dateVolumeData.length === 0 ? (
              <p className="text-xs text-gray-500 text-center py-8">No volume records logged yet.</p>
            ) : (
              <div className="space-y-3">
                <div className="h-44 flex items-end gap-3 sm:gap-6 pt-4 px-2">
                  {dateVolumeData.map((item) => {
                    const heightPercent = Math.max(12, Math.round((item.volume / maxVolumeInChart) * 100));
                    return (
                      <div key={item.date} className="flex-1 flex flex-col items-center gap-2 group">
                        <span className="text-[10px] font-mono text-orange-400 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                          {item.volume.toLocaleString()} kg
                        </span>
                        <div className="w-full bg-[#1A1A1A] rounded-t flex items-end justify-center h-32 relative overflow-hidden">
                          <div
                            style={{ height: `${heightPercent}%` }}
                            className="w-full bg-gradient-to-t from-orange-600 to-orange-400 transition-all duration-500 rounded-t group-hover:brightness-110"
                          />
                        </div>
                        <span className="text-[10px] font-mono text-gray-400 whitespace-nowrap">
                          {item.date.slice(5)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* 1RM Strength Calculator for Logged Exercises */}
          <div className="bg-[#121212] border border-white/10 p-6 rounded-xl space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="text-[10px] uppercase font-mono text-orange-400 tracking-wider block">
                  Estimated Peak Performance
                </span>
                <h3 className="text-base sm:text-lg font-bold uppercase text-white font-display">
                  One-Rep Maximum (1RM) Estimator
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400 font-mono">Exercise:</span>
                <select
                  value={selected1RMExercise}
                  onChange={(e) => setFilterExercise(e.target.value)}
                  className="bg-[#0A0A0A] border border-white/20 text-white text-xs px-3 py-1 rounded font-medium focus:outline-none focus:border-orange-500"
                >
                  {allUniqueExercises
                    .filter((e) => e !== 'All')
                    .map((ex) => (
                      <option key={ex} value={ex}>
                        {ex}
                      </option>
                    ))}
                </select>
              </div>
            </div>

            {exercise1RM && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#0C0C0C] border border-white/10 p-5 rounded-lg">
                  <span className="text-xs text-gray-400 uppercase font-mono tracking-wider block mb-1">
                    Calculated 1-Rep Max (Epley)
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-black text-orange-500 font-display">
                      {exercise1RM.estimated1RM}
                    </span>
                    <span className="text-sm font-mono text-gray-400">kg (Estimated 1RM)</span>
                  </div>
                  <p className="text-[11px] text-gray-500 mt-2">
                    Theoretical maximum weight liftable for one clean repetition based on your logged volume.
                  </p>
                </div>

                <div className="bg-[#0C0C0C] border border-white/10 p-5 rounded-lg">
                  <span className="text-xs text-gray-400 uppercase font-mono tracking-wider block mb-1">
                    Heaviest Weight Logged
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-black text-white font-display">
                      {exercise1RM.heaviestWeight}
                    </span>
                    <span className="text-sm font-mono text-gray-400">kg (Sky Fit Record)</span>
                  </div>
                  <p className="text-[11px] text-gray-500 mt-2">
                    Highest single weight moved with complete form in our strength area.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
