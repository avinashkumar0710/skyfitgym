import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  Phone, 
  Calendar, 
  ArrowRight, 
  ChevronLeft, 
  ChevronRight
} from 'lucide-react';
import { GYM_DETAILS } from '../data/gymData';
import { PageId } from '../types';

interface HeroProps {
  onOpenTrial: () => void;
  onNavigate?: (page: PageId) => void;
}

interface HeroSlide {
  id: number;
  title: string;
  category: string;
  motto: string;
  image: string;
  tag: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 1,
    title: 'LIMITLESS STRENGTH',
    category: 'MAIN GYM FLOOR',
    motto: '4th Floor Gagan Regency • Tatibandh, Raipur',
    image: '/images/gym/skyfit-google-map-main.webp',
    tag: 'Official Google Maps View',
  },
  {
    id: 2,
    title: 'HIGH-RISE IRON DECK',
    category: 'PANORAMIC FACILITY',
    motto: 'Floor-To-Ceiling Ventilation & 100% Air Conditioned',
    image: '/images/gym/skyfit-interior-wide.webp',
    tag: 'Sky High Perspective',
  },
  {
    id: 3,
    title: 'HEAVY FREE WEIGHTS',
    category: 'DUMBBELLS TO 50KG',
    motto: 'Solid Rubberized Flooring & Full-Length Mirrors',
    image: '/images/gym/skyfit-weights-zone.webp',
    tag: 'Free Weights Deck',
  },
  {
    id: 4,
    title: 'FUNCTIONAL CROSSFIT',
    category: 'METABOLIC CONDITIONING',
    motto: 'Battle Ropes, Plyo Boxes, Kettlebells & Slam Balls',
    image: '/images/gym/skyfit-training-zone.webp',
    tag: 'Functional Turf',
  },
  {
    id: 5,
    title: 'OLYMPIC SQUAT & BENCH',
    category: 'HEAVY IRON AREA',
    motto: 'Power Cages, Barbells & High-Density Bumper Plates',
    image: '/images/gym/skyfit-strength-area.webp',
    tag: 'Strength Zone',
  },
  {
    id: 6,
    title: 'ELEVATION CARDIO ROW',
    category: 'FAT BURN INCLINE',
    motto: 'Commercial Incline Treadmills & Cross Trainers',
    image: '/images/gym/skyfit-cardio-row.webp',
    tag: 'Cardio Deck',
  },
  {
    id: 7,
    title: 'HIGH-ENERGY ZUMBA',
    category: 'AEROBIC DANCE STUDIO',
    motto: 'Weekend & Weekday High-Octane Beats with ZIN Trainers',
    image: '/images/gym/skyfit-cover-entry.webp',
    tag: 'Zumba & Reception',
  },
];

const SLIDE_INTERVAL_SECONDS = 7;

export const Hero: React.FC<HeroProps> = ({ onOpenTrial }) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [progressPercent, setProgressPercent] = useState(0);

  const activeSlide = HERO_SLIDES[currentSlideIndex];
  const timerRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(Date.now());

  const handleNext = useCallback(() => {
    setCurrentSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    setProgressPercent(0);
    startTimeRef.current = Date.now();
  }, []);

  const handlePrev = useCallback(() => {
    setCurrentSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
    setProgressPercent(0);
    startTimeRef.current = Date.now();
  }, []);

  const selectSlide = (index: number) => {
    setCurrentSlideIndex(index);
    setProgressPercent(0);
    startTimeRef.current = Date.now();
  };

  useEffect(() => {
    startTimeRef.current = Date.now();

    const interval = window.setInterval(() => {
      const elapsedMs = Date.now() - startTimeRef.current;
      const totalMs = SLIDE_INTERVAL_SECONDS * 1000;
      const pct = Math.min(100, (elapsedMs / totalMs) * 100);
      setProgressPercent(pct);

      if (elapsedMs >= totalMs) {
        handleNext();
      }
    }, 100);

    timerRef.current = interval;

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [handleNext]);

  const nextSlideIndex = (currentSlideIndex + 1) % HERO_SLIDES.length;

  return (
    <section className="relative min-h-[88vh] flex items-center justify-center pt-24 pb-24 sm:pb-28 overflow-hidden bg-[#0A0A0A] text-white">
      {/* Architectural Watermark Typography */}
      <div className="absolute top-[-5%] left-[-2%] text-[18rem] sm:text-[26rem] xl:text-[32rem] font-black text-white/[0.02] leading-none pointer-events-none select-none font-display z-[1]">
        SKY
      </div>

      {/* Full-Bleed Crisp Auto-Changing Hero Background (render active + next slide only for fast LCP) */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === currentSlideIndex;
          const isNext = idx === nextSlideIndex;
          if (!isActive && !isNext) return null;
          return (
            <img
              key={slide.id}
              src={slide.image}
              alt={`Sky Fit Gym Raipur — ${slide.title.toLowerCase()} (${slide.motto})`}
              width={1156}
              height={867}
              fetchPriority={idx === 0 ? 'high' : 'low'}
              loading={isActive ? 'eager' : 'lazy'}
              decoding={idx === 0 ? 'sync' : 'async'}
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-1000 ease-out ${
                isActive ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
              }`}
            />
          );
        })}
        {/* Directional vignette gradients to keep text readable while showcasing the gym photography clearly */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/92 via-[#0A0A0A]/65 to-[#0A0A0A]/25 hero-bg-overlay-r" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A]/60 hero-bg-overlay-t" />
      </div>

      {/* Subtle athletic orange glow */}
      <div className="absolute inset-0 z-[1] pointer-events-none">
        <div className="absolute top-1/4 left-1/3 -translate-x-1/2 w-[600px] h-[500px] bg-orange-500/10 blur-[150px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-4">
        <div className="max-w-3xl space-y-5">
          {/* Header Badge */}
          <div className="inline-flex flex-wrap items-center gap-3 border border-white/10 px-4 py-1.5 bg-[#0A0A0A]/85 backdrop-blur-sm">
            <span className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
            <span className="text-[10px] uppercase tracking-[0.28em] text-orange-400 font-bold">
              ESTABLISHED FITNESS EXCELLENCE • TATIBANDH, RAIPUR
            </span>
          </div>

          {/* Main Title - Artistic Flair Italic / Bold Contrast */}
          <div className="space-y-1">
            <h1 className="text-5xl sm:text-7xl lg:text-8xl xl:text-9xl font-black leading-[0.88] uppercase tracking-tighter mb-4 italic font-display">
              LIMITLESS <br />
              <span className="text-orange-500 not-italic">STRENGTH</span>
            </h1>
            <p className="text-lg sm:text-xl font-bold text-gray-200 tracking-wide font-display uppercase">
              Sky Fit Gym • 4th Floor, Gagan Regency
            </p>
          </div>

          {/* Subheading with signature orange vertical line */}
          <p className="max-w-xl text-gray-300 text-base sm:text-lg leading-relaxed border-l-2 border-orange-500 pl-6 font-sans">
            Experience the peak of fitness at Gagan Regency. Sky Fit Gym is your premier high-rise destination in Tatibandh, Raipur for heavy strength, functional CrossFit, Zumba, and body transformation.
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            {/* Free Trial Pass */}
            <button
              onClick={onOpenTrial}
              className="bg-white text-black px-8 py-4 font-bold uppercase tracking-widest text-xs hover:bg-orange-500 hover:text-white transition-colors flex items-center gap-2 shadow-lg cursor-pointer"
            >
              <Calendar className="w-4 h-4 stroke-[2.5]" />
              <span>Join The Elite (Free Pass)</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>

            {/* Direct Call */}
            <a
              href={`tel:${GYM_DETAILS.phoneRaw}`}
              className="border border-white/25 bg-[#0A0A0A]/60 backdrop-blur-sm text-white px-7 py-4 font-bold uppercase tracking-widest text-xs hover:border-orange-500 hover:text-orange-500 transition-colors flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-orange-500" />
              <span>Call {GYM_DETAILS.phone}</span>
            </a>
          </div>

          {/* Key feature row with sharp dividers */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-5 border-t border-white/15 text-xs text-gray-300 uppercase tracking-wider font-semibold max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
              <span>Certified Trainers</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
              <span>CrossFit & Zumba</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
              <span>AIIMS Medical Perks</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
              <span>06:00 AM – 10:00 PM</span>
            </div>
          </div>
        </div>
      </div>

      {/* Minimal Background Slide Navigation Bar */}
      <div className="absolute bottom-5 left-0 right-0 z-10 pointer-events-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-end justify-between sm:justify-start gap-6">
          <div className="hidden sm:block pointer-events-auto">
            <div className="text-[10px] font-mono uppercase tracking-[0.22em] text-orange-400 font-bold">
              {activeSlide.category}
            </div>
            <div className="text-sm font-black uppercase text-white font-display tracking-wide">
              {activeSlide.title}
            </div>
          </div>

          <div className="flex items-center gap-3 ml-auto sm:ml-0 pointer-events-auto">
            <div className="flex items-center gap-1.5">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => selectSlide(idx)}
                  aria-label={`Jump to background slide ${idx + 1}: ${slide.title}`}
                  className={`h-1.5 transition-all cursor-pointer ${
                    currentSlideIndex === idx
                      ? 'w-7 bg-orange-500'
                      : 'w-2 bg-white/35 hover:bg-white/70'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous background slide"
                className="p-2 bg-black/60 hover:bg-orange-500 hover:text-black text-white border border-white/20 backdrop-blur-sm transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next background slide"
                className="p-2 bg-black/60 hover:bg-orange-500 hover:text-black text-white border border-white/20 backdrop-blur-sm transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Edge Slide Progress Line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10 z-10 pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-orange-500 to-amber-400 transition-all duration-100 ease-linear"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </section>
  );
};
