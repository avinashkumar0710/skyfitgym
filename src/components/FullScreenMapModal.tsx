import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MapPin,
  Navigation,
  Phone,
  MessageSquare,
  Copy,
  Check,
  ExternalLink,
  Minimize2,
  Layers,
  Footprints,
  Car,
  Building2,
  Compass,
  ArrowRight,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Info
} from 'lucide-react';
import { GYM_DETAILS } from '../data/gymData';

interface FullScreenMapModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenTrial?: () => void;
}

export const FullScreenMapModal: React.FC<FullScreenMapModalProps> = ({
  isOpen,
  onClose,
  onOpenTrial,
}) => {
  const [copiedPlus, setCopiedPlus] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [mapStyle, setMapStyle] = useState<'dark' | 'standard' | 'satellite'>('dark');
  const [transitMode, setTransitMode] = useState<'walking' | 'driving'>('walking');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeStep, setActiveStep] = useState(0);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  const copyToClipboard = (text: string, type: 'plus' | 'address') => {
    navigator.clipboard.writeText(text);
    if (type === 'plus') {
      setCopiedPlus(true);
      setTimeout(() => setCopiedPlus(false), 2000);
    } else {
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2000);
    }
  };

  const walkingSteps = [
    {
      title: 'Exit AIIMS Raipur Gate No. 1',
      desc: 'Walk out through Gate 1 on Great Eastern Road (Tatibandh). Facing the road, you are directly opposite our building.',
      distance: '0m',
      time: 'Start',
      icon: Footprints,
    },
    {
      title: 'Spot Gagan Regency Building',
      desc: 'Look directly across Great Eastern Road. You will see Gagan Regency, a prominent commercial building with elevator tower.',
      distance: '20m',
      time: '30 sec',
      icon: Building2,
    },
    {
      title: 'Cross GE Road Safely',
      desc: 'Use the pedestrian crossing signal directly opposite the gate to cross the service road and main highway.',
      distance: '35m',
      time: '45 sec',
      icon: ShieldCheck,
    },
    {
      title: 'Take Elevator to 4th Floor',
      desc: 'Enter through Gagan Regency main glass entrance. The high-speed elevator takes you straight to Sky Fit Gym on the 4th Floor.',
      distance: '45m',
      time: '1 min',
      icon: Navigation,
    },
  ];

  const drivingSteps = [
    {
      title: 'Great Eastern Road Approach',
      desc: 'From Tatibandh Chowk, head east along GE Road toward AIIMS Raipur for ~400 meters.',
      distance: '400m',
      time: '1 min',
      icon: Car,
    },
    {
      title: 'Opposite AIIMS Gate 1 Service Lane',
      desc: 'Slow down as you see AIIMS Gate 1 on your right; Gagan Regency is on your left.',
      distance: '50m',
      time: '30 sec',
      icon: MapPin,
    },
    {
      title: 'Ground & Basement Parking',
      desc: 'Dedicated 2-wheeler and 4-wheeler parking bays directly in front of and underneath Gagan Regency.',
      distance: 'On-site',
      time: 'Immediate',
      icon: Building2,
    },
    {
      title: 'Elevator to 4th Floor',
      desc: 'Take the main building elevator up to the 4th floor for Sky Fit Gym reception.',
      distance: '4th Floor',
      time: '30 sec',
      icon: Navigation,
    },
  ];

  const activeSteps = transitMode === 'walking' ? walkingSteps : drivingSteps;

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-[#070707] flex flex-col font-sans overflow-hidden text-white"
      >
        {/* Top Fullscreen Control Bar */}
        <header className="h-16 px-4 sm:px-6 bg-[#0E0E0E] border-b border-white/10 flex items-center justify-between gap-4 z-20 flex-shrink-0">
          {/* Left: Branding & Status */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-ping" />
              <div className="flex items-center gap-1.5 font-display font-black text-sm sm:text-base uppercase tracking-wider text-white truncate">
                <span>AIIMS GATE 1</span>
                <span className="text-orange-500">↔</span>
                <span>SKY FIT GYM</span>
              </div>
            </div>

            <span className="hidden md:inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-wider text-orange-400 bg-orange-500/10 border border-orange-500/20 px-2.5 py-0.5 rounded-full">
              <Footprints className="w-3 h-3" />
              ~45m (1 Min Walk)
            </span>
          </div>

          {/* Center: Map Style Switcher */}
          <div className="hidden lg:flex items-center gap-1 bg-black p-1 border border-white/15 rounded-lg text-xs">
            <button
              type="button"
              onClick={() => setMapStyle('dark')}
              className={`px-3 py-1 font-semibold uppercase tracking-wider text-[11px] rounded transition-all cursor-pointer ${
                mapStyle === 'dark'
                  ? 'bg-orange-500 text-black shadow'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Dark HUD
            </button>
            <button
              type="button"
              onClick={() => setMapStyle('standard')}
              className={`px-3 py-1 font-semibold uppercase tracking-wider text-[11px] rounded transition-all cursor-pointer ${
                mapStyle === 'standard'
                  ? 'bg-orange-500 text-black shadow'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Standard
            </button>
            <button
              type="button"
              onClick={() => setMapStyle('satellite')}
              className={`px-3 py-1 font-semibold uppercase tracking-wider text-[11px] rounded transition-all cursor-pointer ${
                mapStyle === 'satellite'
                  ? 'bg-orange-500 text-black shadow'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Satellite
            </button>
          </div>

          {/* Right: Actions & Exit */}
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <button
              type="button"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="px-3 py-1.5 bg-[#1a1a1a] hover:bg-[#252525] border border-white/10 text-xs font-semibold uppercase tracking-wider text-gray-200 rounded transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5 text-orange-400" />
              <span className="hidden sm:inline">
                {isSidebarOpen ? 'Hide Navigation HUD' : 'Show Navigation HUD'}
              </span>
            </button>

            <a
              href={GYM_DETAILS.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 bg-orange-500 hover:bg-orange-400 text-black text-xs font-black uppercase tracking-wider rounded transition-colors flex items-center gap-1.5 shadow-lg shadow-orange-500/20"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Live Turn-by-Turn</span>
              <span className="sm:hidden">Navigate</span>
            </a>

            <button
              type="button"
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded transition-colors cursor-pointer"
              title="Exit Full-Screen (Esc)"
            >
              <Minimize2 className="w-5 h-5 text-gray-300" />
            </button>
          </div>
        </header>

        {/* Main Full-Screen Body */}
        <div className="flex-1 relative flex overflow-hidden">
          {/* Interactive Google Map Embed */}
          <div className="flex-1 h-full w-full relative bg-black">
            <iframe
              title="Interactive Full Screen Map - Sky Fit Gym opposite AIIMS Raipur Gate 1"
              src={
                mapStyle === 'satellite'
                  ? `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1859.2638163061992!2d${GYM_DETAILS.coordinates.lng}!3d${GYM_DETAILS.coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28dfa00b1aabf5%3A0x184a0f79b9062c0c!2sSky%20Fit%20Gym!5e1!3m2!1sen!2sin!4v1716000000000!5m2!1sen!2sin`
                  : `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3718.5276326123984!2d${GYM_DETAILS.coordinates.lng}!3d${GYM_DETAILS.coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28dfa00b1aabf5%3A0x184a0f79b9062c0c!2sSky%20Fit%20Gym!5e0!3m2!1sen!2sin!4v1716000000000!5m2!1sen!2sin`
              }
              className={`w-full h-full border-0 transition-all duration-300 ${
                mapStyle === 'dark'
                  ? 'filter invert-[90%] hue-rotate-180 contrast-125'
                  : ''
              }`}
              allowFullScreen={true}
              loading="eager"
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Floating Quick Reference Badge over Map */}
            <div className="absolute top-4 left-4 z-10 p-3 bg-black/90 backdrop-blur-md border border-white/20 rounded-lg shadow-2xl max-w-xs text-xs">
              <div className="flex items-center gap-2">
                <div className="p-1 bg-orange-500/20 text-orange-400 rounded">
                  <Building2 className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-[13px] uppercase tracking-wide">
                    Sky Fit Gym • 4th Floor
                  </h4>
                  <p className="text-[11px] text-gray-400 font-mono">
                    Gagan Regency, Opp. AIIMS Gate 1
                  </p>
                </div>
              </div>
              <div className="mt-2.5 pt-2 border-t border-white/10 flex items-center justify-between text-[10px] text-gray-300">
                <span className="text-orange-400 font-semibold uppercase">
                  Elevator In Lobby
                </span>
                <span>6:00 AM – 10:00 PM</span>
              </div>
            </div>

            {/* Map Style Mobile Selector */}
            <div className="lg:hidden absolute bottom-4 left-4 z-10 flex items-center gap-1 bg-black/90 backdrop-blur-md p-1 border border-white/20 rounded-lg text-xs">
              <button
                type="button"
                onClick={() => setMapStyle('dark')}
                className={`px-2 py-1 text-[10px] font-bold uppercase rounded ${
                  mapStyle === 'dark' ? 'bg-orange-500 text-black' : 'text-gray-400'
                }`}
              >
                Dark
              </button>
              <button
                type="button"
                onClick={() => setMapStyle('standard')}
                className={`px-2 py-1 text-[10px] font-bold uppercase rounded ${
                  mapStyle === 'standard' ? 'bg-orange-500 text-black' : 'text-gray-400'
                }`}
              >
                Normal
              </button>
              <button
                type="button"
                onClick={() => setMapStyle('satellite')}
                className={`px-2 py-1 text-[10px] font-bold uppercase rounded ${
                  mapStyle === 'satellite' ? 'bg-orange-500 text-black' : 'text-gray-400'
                }`}
              >
                Satellite
              </button>
            </div>
          </div>

          {/* Navigation HUD Sidebar / Overlay */}
          <AnimatePresence>
            {isSidebarOpen && (
              <motion.aside
                initial={{ x: 380, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 380, opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                className="w-full sm:w-[400px] h-full bg-[#0d0d0d] border-l border-white/15 flex flex-col z-20 shadow-2xl flex-shrink-0"
              >
                {/* HUD Header */}
                <div className="p-4 sm:p-5 border-b border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Compass className="w-4 h-4 text-orange-500" />
                      <span className="text-xs font-black uppercase tracking-widest text-white font-display">
                        AIIMS Raipur Transit HUD
                      </span>
                    </div>
                    <span className="text-[10px] uppercase font-mono px-2 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded">
                      Direct Route
                    </span>
                  </div>

                  {/* Mode Switcher: Walking vs Driving */}
                  <div className="grid grid-cols-2 gap-1.5 p-1 bg-black border border-white/10 rounded-lg text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        setTransitMode('walking');
                        setActiveStep(0);
                      }}
                      className={`flex items-center justify-center gap-1.5 py-2 font-bold uppercase tracking-wider text-[11px] rounded transition-all cursor-pointer ${
                        transitMode === 'walking'
                          ? 'bg-orange-500 text-black shadow'
                          : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      <Footprints className="w-3.5 h-3.5" />
                      <span>Walking (1 Min)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTransitMode('driving');
                        setActiveStep(0);
                      }}
                      className={`flex items-center justify-center gap-1.5 py-2 font-bold uppercase tracking-wider text-[11px] rounded transition-all cursor-pointer ${
                        transitMode === 'driving'
                          ? 'bg-orange-500 text-black shadow'
                          : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      <Car className="w-3.5 h-3.5" />
                      <span>Driving / Cab</span>
                    </button>
                  </div>
                </div>

                {/* Step-by-Step Directions List */}
                <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
                  <div className="p-3 bg-orange-500/10 border border-orange-500/30 rounded-lg flex items-start gap-2.5">
                    <Info className="w-4 h-4 text-orange-500 flex-shrink-0 mt-0.5" />
                    <p className="text-[11px] text-orange-200/90 leading-relaxed">
                      {transitMode === 'walking'
                        ? 'Doctors, medical students, and staff: Simply step out of Gate 1. Gagan Regency is straight across the road!'
                        : 'Free visitor parking available on the ground floor outside the building and in the dedicated basement.'}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <div className="text-[10px] font-mono uppercase tracking-widest text-gray-500">
                      Step-by-Step Navigation Guide
                    </div>

                    <div className="space-y-2.5">
                      {activeSteps.map((step, idx) => {
                        const Icon = step.icon;
                        const isSelected = activeStep === idx;
                        return (
                          <div
                            key={idx}
                            onClick={() => setActiveStep(idx)}
                            className={`p-3 border rounded-xl transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-[#181818] border-orange-500/80 shadow-md'
                                : 'bg-[#111111] border-white/10 hover:border-white/20'
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <div
                                className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black flex-shrink-0 ${
                                  isSelected
                                    ? 'bg-orange-500 text-black'
                                    : 'bg-white/10 text-gray-300'
                                }`}
                              >
                                {idx + 1}
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between gap-1">
                                  <h5
                                    className={`text-xs font-bold uppercase tracking-wide truncate ${
                                      isSelected ? 'text-white' : 'text-gray-300'
                                    }`}
                                  >
                                    {step.title}
                                  </h5>
                                  <span className="text-[10px] font-mono text-orange-400 flex-shrink-0">
                                    {step.time}
                                  </span>
                                </div>
                                <p className="text-[11px] text-gray-400 font-light mt-1 leading-relaxed">
                                  {step.desc}
                                </p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Destination Details Box */}
                  <div className="p-4 bg-black border border-white/10 rounded-xl space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-400 uppercase font-mono text-[10px] tracking-wider">
                        Building Landmark
                      </span>
                      <span className="text-orange-400 font-bold text-[11px]">
                        Gagan Regency 4th Floor
                      </span>
                    </div>

                    <div className="text-xs text-gray-300 font-sans leading-relaxed">
                      {GYM_DETAILS.address}
                    </div>

                    <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-2">
                      <div className="text-[11px] font-mono text-gray-400">
                        Plus Code:{' '}
                        <span className="text-white font-bold">
                          {GYM_DETAILS.plusCode}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => copyToClipboard(GYM_DETAILS.plusCode, 'plus')}
                        className="px-2 py-1 text-[10px] uppercase font-bold tracking-wider text-orange-400 hover:text-orange-300 transition-colors flex items-center gap-1 cursor-pointer"
                      >
                        {copiedPlus ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-400" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* HUD Footer Quick Action Controls */}
                <div className="p-4 bg-[#0a0a0a] border-t border-white/10 space-y-2 flex-shrink-0">
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={`tel:${GYM_DETAILS.phoneRaw}`}
                      className="py-2.5 px-3 bg-[#181818] hover:bg-[#222222] border border-white/10 text-white text-[11px] font-bold uppercase tracking-wider rounded flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5 text-orange-500" />
                      <span>Call Front Desk</span>
                    </a>
                    <a
                      href={GYM_DETAILS.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2.5 px-3 bg-[#181818] hover:bg-[#222222] border border-white/10 text-white text-[11px] font-bold uppercase tracking-wider rounded flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                      <span>WhatsApp Pin</span>
                    </a>
                  </div>

                  <a
                    href={GYM_DETAILS.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 bg-orange-500 hover:bg-orange-400 text-black text-xs font-black uppercase tracking-widest rounded flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20 transition-all"
                  >
                    <Navigation className="w-4 h-4" />
                    <span>Open in Google Maps App</span>
                    <ExternalLink className="w-3.5 h-3.5 ml-1" />
                  </a>

                  {onOpenTrial && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onOpenTrial();
                      }}
                      className="w-full py-2 text-center text-[10px] text-gray-400 hover:text-orange-400 uppercase tracking-widest font-mono transition-colors cursor-pointer"
                    >
                      Claim Free 1-Day Trial Pass & Visit Today →
                    </button>
                  )}
                </div>
              </motion.aside>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
