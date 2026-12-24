import React from 'react';
import { Hero } from '../components/Hero';
import { LiveStatusBanner } from '../components/LiveStatusBanner';
import { PageId, MembershipPlan } from '../types';
import { GYM_DETAILS, PROGRAMS, MEMBERSHIP_PLANS, REVIEWS } from '../data/gymData';
import { 
  Dumbbell, 
  Clock, 
  CreditCard, 
  Calculator, 
  Star, 
  MapPin, 
  ArrowRight, 
  ShieldCheck, 
  Flame, 
  Sparkles,
  Phone,
  Image as ImageIcon,
  Camera
} from 'lucide-react';

interface HomePageProps {
  onOpenTrial: () => void;
  onNavigate: (page: PageId) => void;
  isOpenNow: boolean;
  statusText: string;
  onSelectProgram: (programName: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onOpenTrial,
  onNavigate,
  isOpenNow,
  statusText,
  onSelectProgram,
}) => {
  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <Hero onOpenTrial={onOpenTrial} onNavigate={onNavigate} />

      {/* Floating Status & Direct Contact */}
      <LiveStatusBanner
        isOpenNow={isOpenNow}
        statusText={statusText}
        onOpenTrial={onOpenTrial}
      />

      {/* Explore Menu Quick Grid (Multi-Page Portal) */}
      <section className="relative z-10 py-20 bg-[#0A0A0A] border-y-2 border-red-600 explore-facility-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-orange-500 font-bold uppercase tracking-[0.3em] text-[10px] block">
                COMPLETE GYM DIRECTORY
              </span>
              <h2 className="text-3xl sm:text-5xl font-black uppercase text-white font-display mt-1">
                EXPLORE <span className="text-orange-500 italic">OUR FACILITY</span>
              </h2>
            </div>
            <p className="text-gray-400 text-xs sm:text-sm max-w-md font-light">
              Discover everything Sky Fit Gym offers on the 4th Floor of Gagan Regency, opposite AIIMS Raipur Gate No. 1.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            
            {/* About Page Card */}
            <div 
              onClick={() => onNavigate('about')}
              className="group p-6 bg-[#0e0e0e] border border-red-500 hover:border-red-600 transition-all cursor-pointer flex flex-col justify-between explore-facility-card"
            >
              <div>
                <div className="w-10 h-10 bg-white/5 border border-red-500/60 flex items-center justify-center text-orange-400 group-hover:bg-orange-500 group-hover:text-black transition-colors mb-4">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-black uppercase font-display text-white group-hover:text-orange-400 transition-colors">
                  About Facility
                </h3>
                <p className="text-xs text-gray-400 font-light mt-2 leading-relaxed">
                  4th-Floor panoramic training deck, certified coaches, and dedicated hygiene standards.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-orange-500 group-hover:translate-x-1 transition-transform">
                <span>View About</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Programs Page Card */}
            <div 
              onClick={() => onNavigate('programs')}
              className="group p-6 bg-[#0e0e0e] border border-red-500 hover:border-red-600 transition-all cursor-pointer flex flex-col justify-between explore-facility-card"
            >
              <div>
                <div className="w-10 h-10 bg-white/5 border border-red-500/60 flex items-center justify-center text-orange-400 group-hover:bg-orange-500 group-hover:text-black transition-colors mb-4">
                  <Dumbbell className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-black uppercase font-display text-white group-hover:text-orange-400 transition-colors">
                  Programs
                </h3>
                <p className="text-xs text-gray-400 font-light mt-2 leading-relaxed">
                  Heavy strength, CrossFit, Zumba, fat-loss cardio, and 1-on-1 personalized guidance.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-orange-500 group-hover:translate-x-1 transition-transform">
                <span>All 6 Programs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Schedule Page Card */}
            <div 
              onClick={() => onNavigate('schedule')}
              className="group p-6 bg-[#0e0e0e] border border-red-500 hover:border-red-600 transition-all cursor-pointer flex flex-col justify-between explore-facility-card"
            >
              <div>
                <div className="w-10 h-10 bg-white/5 border border-red-500/60 flex items-center justify-center text-orange-400 group-hover:bg-orange-500 group-hover:text-black transition-colors mb-4">
                  <Clock className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-black uppercase font-display text-white group-hover:text-orange-400 transition-colors">
                  Batch Schedule
                </h3>
                <p className="text-xs text-gray-400 font-light mt-2 leading-relaxed">
                  Morning 6 AM to 10 PM slots, specialized Zumba and CrossFit workout batches.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-orange-500 group-hover:translate-x-1 transition-transform">
                <span>View Timings</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Memberships Page Card */}
            <div 
              onClick={() => onNavigate('memberships')}
              className="group p-6 bg-[#0e0e0e] border border-red-500 hover:border-red-600 transition-all cursor-pointer flex flex-col justify-between explore-facility-card"
            >
              <div>
                <div className="w-10 h-10 bg-white/5 border border-red-500/60 flex items-center justify-center text-orange-400 group-hover:bg-orange-500 group-hover:text-black transition-colors mb-4">
                  <CreditCard className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-black uppercase font-display text-white group-hover:text-orange-400 transition-colors">
                  Memberships
                </h3>
                <p className="text-xs text-gray-400 font-light mt-2 leading-relaxed">
                  Monthly, quarterly, half-yearly and annual packages with special discounts for AIIMS doctors and students.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-orange-500 group-hover:translate-x-1 transition-transform">
                <span>See Pricing</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Calculator Page Card */}
            <div 
              onClick={() => onNavigate('calculator')}
              className="group p-6 bg-[#0e0e0e] border border-red-500 hover:border-red-600 transition-all cursor-pointer flex flex-col justify-between explore-facility-card"
            >
              <div>
                <div className="w-10 h-10 bg-white/5 border border-red-500/60 flex items-center justify-center text-orange-400 group-hover:bg-orange-500 group-hover:text-black transition-colors mb-4">
                  <Calculator className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-black uppercase font-display text-white group-hover:text-orange-400 transition-colors">
                  BMI Diagnostics
                </h3>
                <p className="text-xs text-gray-400 font-light mt-2 leading-relaxed">
                  Calculate Body Mass Index, target calorie requirements, and customized transformation roadmap.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-orange-500 group-hover:translate-x-1 transition-transform">
                <span>Calculate Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Reviews Page Card */}
            <div 
              onClick={() => onNavigate('reviews')}
              className="group p-6 bg-[#0e0e0e] border border-red-500 hover:border-red-600 transition-all cursor-pointer flex flex-col justify-between explore-facility-card"
            >
              <div>
                <div className="w-10 h-10 bg-white/5 border border-red-500/60 flex items-center justify-center text-orange-400 group-hover:bg-orange-500 group-hover:text-black transition-colors mb-4">
                  <Star className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-black uppercase font-display text-white group-hover:text-orange-400 transition-colors">
                  Google Reviews
                </h3>
                <p className="text-xs text-gray-400 font-light mt-2 leading-relaxed">
                  Rated 4.6★ by 21+ members praising our motivating environment and modern machines.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-orange-500 group-hover:translate-x-1 transition-transform">
                <span>Read Testimonials</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Gallery Page Card */}
            <div 
              onClick={() => onNavigate('gallery')}
              className="group p-6 bg-[#0e0e0e] border border-red-500 hover:border-red-600 transition-all cursor-pointer flex flex-col justify-between explore-facility-card"
            >
              <div>
                <div className="w-10 h-10 bg-white/5 border border-red-500/60 flex items-center justify-center text-orange-400 group-hover:bg-orange-500 group-hover:text-black transition-colors mb-4">
                  <ImageIcon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-black uppercase font-display text-white group-hover:text-orange-400 transition-colors">
                  Gym Gallery
                </h3>
                <p className="text-xs text-gray-400 font-light mt-2 leading-relaxed">
                  High-definition gallery showcasing our strength floor, dumbbells up to 50kg, and cardio zone.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-orange-500 group-hover:translate-x-1 transition-transform">
                <span>View Photos</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Location Page Card */}
            <div 
              onClick={() => onNavigate('location')}
              className="group p-6 bg-[#0e0e0e] border border-red-500 hover:border-red-600 transition-all cursor-pointer flex flex-col justify-between explore-facility-card"
            >
              <div>
                <div className="w-10 h-10 bg-white/5 border border-red-500/60 flex items-center justify-center text-orange-400 group-hover:bg-orange-500 group-hover:text-black transition-colors mb-4">
                  <MapPin className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-black uppercase font-display text-white group-hover:text-orange-400 transition-colors">
                  Location & Map
                </h3>
                <p className="text-xs text-gray-400 font-light mt-2 leading-relaxed">
                  Opp. AIIMS Raipur Gate No. 1, Great Eastern Road, Tatibandh. Exact map and directions.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-orange-500 group-hover:translate-x-1 transition-transform">
                <span>Interactive Map</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Workout Tracker Card */}
            <div 
              onClick={() => onNavigate('tracker')}
              className="group p-6 bg-[#0e0e0e] border border-red-500 hover:border-red-600 transition-all cursor-pointer flex flex-col justify-between relative overflow-hidden explore-facility-card"
            >
              <div className="absolute top-0 right-0 bg-orange-500 text-black text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 font-mono">
                Active Tool
              </div>
              <div>
                <div className="w-10 h-10 bg-orange-500/10 border border-red-500/60 flex items-center justify-center text-orange-400 group-hover:bg-orange-500 group-hover:text-black transition-colors mb-4">
                  <Flame className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-black uppercase font-display text-white group-hover:text-orange-400 transition-colors">
                  Member Goal Tracker
                </h3>
                <p className="text-xs text-gray-400 font-light mt-2 leading-relaxed">
                  Input starting & target weight, body fat %, and visualize transformation trajectory over time with interactive charts.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-orange-500 group-hover:translate-x-1 transition-transform">
                <span>Open Tracker</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Featured Programs Snapshot */}
      <section className="relative z-10 py-20 bg-black border-b border-white/10 featured-workouts-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-orange-500 font-bold uppercase tracking-[0.3em] text-[10px] block">
                TRAINING MODULES
              </span>
              <h2 className="text-3xl sm:text-5xl font-black uppercase text-white font-display mt-1">
                FEATURED <span className="text-orange-500 italic">WORKOUTS</span>
              </h2>
            </div>
            <button
              onClick={() => onNavigate('programs')}
              className="text-xs uppercase font-bold tracking-widest text-orange-400 hover:text-white flex items-center gap-1.5 transition-colors"
            >
              <span>Explore All Programs</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROGRAMS.slice(0, 3).map((prog) => (
              <div
                key={prog.id}
                className="bg-[#0e0e0e] border border-white/10 hover:border-orange-500/50 transition-all p-6 flex flex-col justify-between space-y-4 featured-workouts-card"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest border border-orange-500/30 bg-orange-500/10 text-orange-400">
                      {prog.tag}
                    </span>
                    <span className="text-xs text-gray-500 font-mono">0{prog.id === 'strength' ? 1 : prog.id === 'crossfit' ? 2 : 3}</span>
                  </div>
                  <h3 className="text-xl font-black uppercase text-white font-display">
                    {prog.title}
                  </h3>
                  <p className="text-xs text-gray-400 font-light mt-2 leading-relaxed">
                    {prog.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <button
                    onClick={() => onSelectProgram(prog.title)}
                    className="text-xs uppercase font-bold tracking-wider text-orange-500 hover:text-white transition-colors"
                  >
                    Claim Free Pass
                  </button>
                  <button
                    onClick={() => onNavigate('programs')}
                    className="text-[11px] uppercase tracking-wider text-gray-400 hover:text-orange-400 transition-colors flex items-center gap-1"
                  >
                    <span>Details</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real Facility Photos from Google Maps & 4th Floor Tour */}
      <section className="py-20 bg-[#070707] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 border border-orange-500/30 bg-orange-500/10 px-3 py-1 mb-2">
                <Camera className="w-3.5 h-3.5 text-orange-400" />
                <span className="text-orange-400 font-bold uppercase tracking-[0.25em] text-[10px]">
                  VERIFIED REAL PHOTOS
                </span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black uppercase text-white font-display mt-1">
                SEE OUR REAL <span className="text-orange-500 italic">4TH FLOOR FACILITY</span>
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-400 font-mono hidden sm:inline-block">
                11 High-Definition Photos
              </span>
              <button
                onClick={() => onNavigate('gallery')}
                className="text-xs uppercase font-bold tracking-widest px-5 py-2.5 bg-white text-black hover:bg-orange-500 hover:text-white flex items-center gap-2 transition-colors"
              >
                <span>Open Full Gallery</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* 4 Featured Real Photos Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Photo 1: Google Maps Main */}
            <div 
              onClick={() => onNavigate('gallery')}
              className="group relative h-64 overflow-hidden border border-white/10 hover:border-orange-500/80 cursor-pointer bg-black"
            >
              <img
                src="/images/gym/skyfit-google-map-main.webp"
                alt="Sky Fit Gym Raipur Google Maps Official Photo"
                width={1156}
                height={867}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
              <div className="absolute top-3 left-3 px-2 py-0.5 bg-black/80 border border-white/20 text-[9px] uppercase font-bold text-orange-400">
                Google Maps Photo
              </div>
              <div className="absolute bottom-3 left-3 right-3">
                <div className="text-xs font-black uppercase text-white font-display group-hover:text-orange-400 transition-colors">
                  Main Workout Floor
                </div>
                <div className="text-[11px] text-gray-400 line-clamp-1 mt-0.5">
                  Real Google Maps upload of machines and weights
                </div>
              </div>
            </div>

            {/* Photo 2: Wide Interior */}
            <div 
              onClick={() => onNavigate('gallery')}
              className="group relative h-64 overflow-hidden border border-white/10 hover:border-orange-500/80 cursor-pointer bg-black"
            >
              <img
                src="/images/gym/skyfit-interior-wide.webp"
                alt="Sky Fit Gym Raipur Panoramic Interior"
                width={1280}
                height={698}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
              <div className="absolute top-3 left-3 px-2 py-0.5 bg-black/80 border border-white/20 text-[9px] uppercase font-bold text-orange-400">
                Facility Overview
              </div>
              <div className="absolute bottom-3 left-3 right-3">
                <div className="text-xs font-black uppercase text-white font-display group-hover:text-orange-400 transition-colors">
                  4th Floor Sky View
                </div>
                <div className="text-[11px] text-gray-400 line-clamp-1 mt-0.5">
                  High-rise workout arena facing Great Eastern Road
                </div>
              </div>
            </div>

            {/* Photo 3: Strength & Barbells */}
            <div 
              onClick={() => onNavigate('gallery')}
              className="group relative h-64 overflow-hidden border border-white/10 hover:border-orange-500/80 cursor-pointer bg-black"
            >
              <img
                src="/images/gym/skyfit-strength-area.webp"
                alt="Sky Fit Gym Olympic Strength Area"
                width={853}
                height={853}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
              <div className="absolute top-3 left-3 px-2 py-0.5 bg-black/80 border border-white/20 text-[9px] uppercase font-bold text-orange-400">
                Heavy Iron
              </div>
              <div className="absolute bottom-3 left-3 right-3">
                <div className="text-xs font-black uppercase text-white font-display group-hover:text-orange-400 transition-colors">
                  Barbells & Squat Racks
                </div>
                <div className="text-[11px] text-gray-400 line-clamp-1 mt-0.5">
                  Olympic plates & power cages for heavy lifting
                </div>
              </div>
            </div>

            {/* Photo 4: Dumbbells Rack */}
            <div 
              onClick={() => onNavigate('gallery')}
              className="group relative h-64 overflow-hidden border border-white/10 hover:border-orange-500/80 cursor-pointer bg-black"
            >
              <img
                src="/images/gym/skyfit-dumbbells-rack.webp"
                alt="Sky Fit Gym Dumbbells Rack"
                width={800}
                height={600}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
              <div className="absolute top-3 left-3 px-2 py-0.5 bg-black/80 border border-white/20 text-[9px] uppercase font-bold text-orange-400">
                Free Weights
              </div>
              <div className="absolute bottom-3 left-3 right-3">
                <div className="text-xs font-black uppercase text-white font-display group-hover:text-orange-400 transition-colors">
                  Dumbbell Tiers
                </div>
                <div className="text-[11px] text-gray-400 line-clamp-1 mt-0.5">
                  Dumbbells up to 50kg pairs with full mirrors
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
      <section className="py-20 bg-[#0A0A0A] border-y-2 border-red-600 real-voices-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-orange-500 font-bold uppercase tracking-[0.3em] text-[10px] block">
                GOOGLE BUSINESS RATING
              </span>
              <h2 className="text-3xl sm:text-5xl font-black uppercase text-white font-display">
                REAL VOICES OF <span className="text-orange-500 italic">RAIPUR</span>
              </h2>
              <div className="flex items-center gap-3 pt-2">
                <div className="text-5xl font-black text-white font-display">4.6</div>
                <div>
                  <div className="flex text-orange-500 text-sm">★★★★★</div>
                  <div className="text-xs uppercase font-bold tracking-widest text-gray-400">
                    21+ Verified Reviews
                  </div>
                </div>
              </div>
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                Fitness enthusiasts, college students, and healthcare professionals from AIIMS Raipur train with us daily.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => onNavigate('reviews')}
                  className="px-6 py-3 border border-orange-500 text-orange-400 hover:bg-orange-500 hover:text-black transition-all text-xs uppercase font-bold tracking-widest flex items-center gap-2"
                >
                  <span>Read All Reviews</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {REVIEWS.slice(0, 2).map((rev) => (
                <div
                  key={rev.id}
                  className="p-5 bg-[#0e0e0e] border border-red-500 hover:border-red-600 transition-colors space-y-3 real-voices-card"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-white">{rev.author}</span>
                    <span className="text-orange-400 text-xs">★★★★★</span>
                  </div>
                  <p className="text-xs text-white font-bold italic leading-relaxed">
                    "{rev.text}"
                  </p>
                  <div className="text-[10px] uppercase font-mono text-gray-500 pt-2 border-t border-red-500/40">
                    {rev.date} • Verified Member
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trial CTA Footer Card */}
      <section className="py-16 bg-gradient-to-r from-black via-[#111] to-black border-b border-white/10 home-cta-banner">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 border border-orange-500/30 bg-orange-500/10 px-3.5 py-1 text-[10px] uppercase font-bold tracking-[0.25em] text-orange-400">
            <Sparkles className="w-3.5 h-3.5 text-orange-400" />
            <span>CLAIM YOUR FREE 1-DAY PASS</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black uppercase text-white font-display">
            STEP ONTO THE <span className="text-orange-500 italic">4TH FLOOR</span> TODAY
          </h2>

          <p className="text-gray-400 text-xs sm:text-base font-light max-w-xl mx-auto leading-relaxed">
            Experience our iron machines, cardio deck, and personalized attention firsthand. No obligation, no pushy sales tactics.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              onClick={onOpenTrial}
              className="px-8 py-4 bg-white text-black hover:bg-orange-500 hover:text-white font-bold uppercase tracking-widest text-xs transition-colors shadow-lg"
            >
              Book Free Trial Now
            </button>
            <a
              href={`tel:${GYM_DETAILS.phoneRaw}`}
              className="px-7 py-4 border border-white/20 hover:border-orange-500 text-white font-light uppercase tracking-widest text-xs transition-colors flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-orange-500" />
              <span>Call: {GYM_DETAILS.phone}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
