import React, { useState } from 'react';
import { Calculator, Flame, Activity, Dumbbell, ArrowRight, Sparkles } from 'lucide-react';

interface FitnessCalculatorProps {
  onOpenTrial: () => void;
}

export const FitnessCalculator: React.FC<FitnessCalculatorProps> = ({ onOpenTrial }) => {
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [age, setAge] = useState<number>(25);
  const [height, setHeight] = useState<number>(172); // cm
  const [weight, setWeight] = useState<number>(70); // kg
  const [activityLevel, setActivityLevel] = useState<number>(1.375); // moderate
  const [goal, setGoal] = useState<'fatloss' | 'maintain' | 'muscle'>('fatloss');

  // Calculations
  const heightInMeters = height / 100;
  const bmi = heightInMeters > 0 ? (weight / (heightInMeters * heightInMeters)).toFixed(1) : '0';
  const bmiNumber = parseFloat(bmi);

  let bmiCategory = '';
  let bmiColor = '';
  if (bmiNumber < 18.5) {
    bmiCategory = 'Underweight';
    bmiColor = 'text-blue-400';
  } else if (bmiNumber < 24.9) {
    bmiCategory = 'Normal Healthy Weight';
    bmiColor = 'text-emerald-400';
  } else if (bmiNumber < 29.9) {
    bmiCategory = 'Overweight';
    bmiColor = 'text-amber-400';
  } else {
    bmiCategory = 'Obese';
    bmiColor = 'text-rose-400';
  }

  // BMR (Mifflin-St Jeor)
  const bmr = gender === 'male'
    ? 10 * weight + 6.25 * height - 5 * age + 5
    : 10 * weight + 6.25 * height - 5 * age - 161;

  const tdee = Math.round(bmr * activityLevel);

  let targetCalories = tdee;
  if (goal === 'fatloss') targetCalories = Math.round(tdee - 450);
  if (goal === 'muscle') targetCalories = Math.round(tdee + 350);

  // Protein calculation (1.6 - 2.0g per kg of bodyweight)
  const proteinTarget = Math.round(weight * (goal === 'muscle' ? 2.0 : 1.8));

  return (
    <section id="calculator" className="py-24 bg-[#0A0A0A] relative border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 border border-white/10 px-4 py-1.5 bg-black">
            <Calculator className="w-3.5 h-3.5 text-orange-500" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-orange-500 font-bold">
              Fitness Diagnostics
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white font-display uppercase tracking-tight">
            CALCULATE YOUR BMI & <span className="text-orange-500 italic">CALORIE BENCHMARKS</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-sans max-w-2xl mx-auto">
            Get personalized nutrition targets and daily macro recommendations calibrated for your workouts at Sky Fit Gym Raipur.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Inputs Column */}
          <div className="lg:col-span-6 p-6 sm:p-8 bg-black border border-white/10 shadow-xl space-y-5">
            <h3 className="text-base font-black text-white uppercase font-display border-b border-white/10 pb-4 flex items-center justify-between">
              <span>Your Body Metrics</span>
              <span className="text-[10px] uppercase tracking-widest text-orange-500 font-bold">Instant Computation</span>
            </h3>

            {/* Gender switch */}
            <div>
              <label className="text-[10px] uppercase font-bold tracking-widest text-gray-400 block mb-2">Gender</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setGender('male')}
                  className={`py-2.5 text-xs font-bold uppercase tracking-wider transition-all ${
                    gender === 'male'
                      ? 'bg-orange-500 text-black font-black'
                      : 'border border-white/15 text-gray-300 hover:border-orange-500'
                  }`}
                >
                  Male
                </button>
                <button
                  type="button"
                  onClick={() => setGender('female')}
                  className={`py-2.5 text-xs font-bold uppercase tracking-wider transition-all ${
                    gender === 'female'
                      ? 'bg-orange-500 text-black font-black'
                      : 'border border-white/15 text-gray-300 hover:border-orange-500'
                  }`}
                >
                  Female
                </button>
              </div>
            </div>

            {/* Sliders / Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 flex justify-between">
                  <span>Age</span>
                  <span className="text-orange-500">{age} yrs</span>
                </label>
                <input
                  type="range"
                  min="14"
                  max="70"
                  value={age}
                  onChange={(e) => setAge(parseInt(e.target.value))}
                  className="w-full mt-2 accent-orange-500"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 flex justify-between">
                  <span>Height</span>
                  <span className="text-orange-500">{height} cm</span>
                </label>
                <input
                  type="range"
                  min="130"
                  max="210"
                  value={height}
                  onChange={(e) => setHeight(parseInt(e.target.value))}
                  className="w-full mt-2 accent-orange-500"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-wider font-bold text-gray-400 flex justify-between">
                  <span>Weight</span>
                  <span className="text-orange-500">{weight} kg</span>
                </label>
                <input
                  type="range"
                  min="35"
                  max="150"
                  value={weight}
                  onChange={(e) => setWeight(parseInt(e.target.value))}
                  className="w-full mt-2 accent-orange-500"
                />
              </div>
            </div>

            {/* Goal Switch */}
            <div>
              <label className="text-[10px] uppercase font-bold tracking-widest text-gray-400 block mb-2">Primary Goal</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'fatloss', label: 'Fat Loss' },
                  { id: 'maintain', label: 'Maintain' },
                  { id: 'muscle', label: 'Hypertrophy' },
                ].map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setGoal(g.id as any)}
                    className={`py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                      goal === g.id
                        ? 'bg-white text-black font-black'
                        : 'border border-white/15 text-gray-400 hover:border-orange-500 hover:text-orange-500'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Activity Level */}
            <div>
              <label className="text-[10px] uppercase font-bold tracking-widest text-gray-400 block mb-2">Weekly Activity Level</label>
              <select
                value={activityLevel}
                onChange={(e) => setActivityLevel(parseFloat(e.target.value))}
                className="w-full bg-[#111] text-gray-200 border border-white/15 px-3 py-2.5 text-xs uppercase tracking-wider focus:outline-none focus:border-orange-500"
              >
                <option value={1.2}>Sedentary (Little or no exercise)</option>
                <option value={1.375}>Light Exercise (1-3 days/week at gym)</option>
                <option value={1.55}>Moderate Training (3-5 days/week at Sky Fit)</option>
                <option value={1.725}>Heavy Training (6-7 days/week, CrossFit/Iron)</option>
              </select>
            </div>

          </div>

          {/* Results Column */}
          <div className="lg:col-span-6 p-6 sm:p-8 bg-black border border-white/10 shadow-2xl space-y-6">
            <h3 className="text-base font-black text-white uppercase font-display border-b border-white/10 pb-4 flex items-center justify-between">
              <span>Personalized Recommendations</span>
              <span className="px-2 py-0.5 text-[9px] uppercase tracking-wider bg-orange-500/20 text-orange-400 font-bold border border-orange-500/40">
                Scientifically Calibrated
              </span>
            </h3>

            {/* BMI Result Card */}
            <div className="p-5 bg-[#0e0e0e] border border-white/10 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold">Body Mass Index (BMI)</span>
                <div className="text-4xl font-black text-white font-display mt-1">{bmi}</div>
                <div className={`text-xs font-bold uppercase tracking-wider mt-1.5 ${bmiColor}`}>
                  Category: {bmiCategory}
                </div>
              </div>
              <div className="text-right">
                <span className="text-[10px] uppercase tracking-widest text-gray-400 block font-bold">Healthy Range</span>
                <span className="text-xs font-bold text-emerald-400 font-mono">18.5 – 24.9</span>
              </div>
            </div>

            {/* Nutrition Targets Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-5 bg-[#0e0e0e] border border-white/10">
                <div className="flex items-center gap-1.5 text-orange-500 text-xs font-bold uppercase tracking-wider">
                  <Flame className="w-4 h-4" />
                  <span>Target Calories</span>
                </div>
                <div className="text-3xl font-black text-white font-display mt-2">
                  {targetCalories} <span className="text-xs font-mono font-normal text-gray-400">kcal/day</span>
                </div>
                <p className="text-[10px] uppercase tracking-wider text-gray-500 mt-1">
                  Maintenance: {tdee} kcal
                </p>
              </div>

              <div className="p-5 bg-[#0e0e0e] border border-white/10">
                <div className="flex items-center gap-1.5 text-orange-400 text-xs font-bold uppercase tracking-wider">
                  <Dumbbell className="w-4 h-4" />
                  <span>Daily Protein Target</span>
                </div>
                <div className="text-3xl font-black text-white font-display mt-2">
                  {proteinTarget} <span className="text-xs font-mono font-normal text-gray-400">grams/day</span>
                </div>
                <p className="text-[10px] uppercase tracking-wider text-gray-500 mt-1">
                  Muscle repair & satiety
                </p>
              </div>
            </div>

            {/* Recommended Sky Fit Gym Routine */}
            <div className="p-5 bg-[#0e0e0e] border-l-2 border-orange-500 text-xs text-gray-300 space-y-2">
              <div className="flex items-center gap-2 text-orange-400 font-bold uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                <span>Suggested Sky Fit Gym Regimen:</span>
              </div>
              <p className="leading-relaxed font-sans text-gray-400">
                {goal === 'fatloss' && 'Combine 45 minutes of heavy compound strength training with 20 minutes of CrossFit intervals or weekend Zumba sessions to maximize metabolic calorie expenditure.'}
                {goal === 'muscle' && 'Follow a structured 4 to 5-day Push/Pull/Legs split utilizing Sky Fit Gym’s Olympic barbells, power racks, and dumbbell collections with progressive overload.'}
                {goal === 'maintain' && 'Balance 3 days of resistance training with 2 days of cardio conditioning and active flexibility on the 4th-floor open turf.'}
              </p>
            </div>

            {/* Action CTA */}
            <button
              onClick={onOpenTrial}
              className="w-full py-3.5 bg-orange-500 hover:bg-orange-400 text-black font-black text-xs tracking-widest uppercase transition-all flex items-center justify-center gap-2"
            >
              <span>Get Free Assessment With Our Trainers</span>
              <ArrowRight className="w-4 h-4" />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
};
