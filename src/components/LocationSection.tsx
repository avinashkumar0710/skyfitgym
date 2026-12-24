import React, { useState } from 'react';
import { MapPin, Phone, Clock, Navigation, Copy, Check, ExternalLink, ShieldCheck, HelpCircle, ChevronDown, ChevronUp, MessageSquare, Maximize2, Compass, Footprints } from 'lucide-react';
import { GYM_DETAILS, FAQS } from '../data/gymData';
import { FullScreenMapModal } from './FullScreenMapModal';

interface LocationSectionProps {
  onOpenTrial: () => void;
  isFullScreenOpen?: boolean;
  onToggleFullScreen?: (open: boolean) => void;
}

export const LocationSection: React.FC<LocationSectionProps> = ({
  onOpenTrial,
  isFullScreenOpen: externalFullScreenOpen,
  onToggleFullScreen: externalToggleFullScreen,
}) => {
  const [internalFullScreen, setInternalFullScreen] = useState(false);
  const isFullScreen = externalFullScreenOpen !== undefined ? externalFullScreenOpen : internalFullScreen;
  const setFullScreen = externalToggleFullScreen || setInternalFullScreen;

  const [copiedAddress, setCopiedAddress] = useState(false);
  const [copiedPlusCode, setCopiedPlusCode] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const copyToClipboard = (text: string, type: 'address' | 'plus') => {
    navigator.clipboard.writeText(text);
    if (type === 'address') {
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2000);
    } else {
      setCopiedPlusCode(true);
      setTimeout(() => setCopiedPlusCode(false), 2000);
    }
  };

  return (
    <section id="location" className="py-24 bg-[#0A0A0A] relative border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 border border-white/10 px-4 py-1.5 bg-black">
            <MapPin className="w-3.5 h-3.5 text-orange-500" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-orange-500 font-bold">
              Find & Contact Us
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white font-display uppercase tracking-tight">
            TATIBANDH FACILITY <span className="text-orange-500 italic">OPP. AIIMS GATE 1</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-sans max-w-2xl mx-auto">
            Easily accessible along Great Eastern (G.E.) Road. Located on the 4th Floor of Gagan Regency with high-speed elevator service and dedicated vehicle parking.
          </p>
        </div>

        {/* Location & Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mb-20">
          
          {/* Details Card */}
          <div className="lg:col-span-5 p-6 sm:p-8 bg-black border border-white/10 shadow-xl flex flex-col justify-between space-y-6">
            <div className="space-y-6">
              
              {/* Gym Name & Category */}
              <div>
                <span className="text-[10px] font-bold text-orange-500 uppercase tracking-widest block">
                  Verified Google Business Profile
                </span>
                <h3 className="text-2xl font-black text-white font-display uppercase mt-1">
                  Sky Fit Gym
                </h3>
                <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider font-mono">
                  Fitness Center • 4.6★ (21 Google Reviews)
                </p>
              </div>

              {/* Exact Address */}
              <div className="p-4 bg-[#0e0e0e] border border-white/10 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-orange-500 uppercase tracking-wider">
                    <MapPin className="w-4 h-4" />
                    <span>Exact Location:</span>
                  </div>
                  <button
                    onClick={() => copyToClipboard(GYM_DETAILS.address, 'address')}
                    className="flex items-center gap-1 text-[10px] uppercase font-bold tracking-wider text-gray-400 hover:text-orange-400 transition-colors"
                  >
                    {copiedAddress ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedAddress ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed font-sans">
                  {GYM_DETAILS.address}
                </p>
                <div className="text-[10px] uppercase tracking-wider text-orange-400 font-bold pt-2 border-t border-white/10">
                  Landmark: Directly opposite AIIMS Raipur Gate No. 1, 4th Floor
                </div>
              </div>

              {/* Contact Information */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 bg-[#0e0e0e] border border-white/10 space-y-1">
                  <div className="text-gray-400 flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-wider">
                    <Phone className="w-3.5 h-3.5 text-orange-500" />
                    <span>Direct Helpline:</span>
                  </div>
                  <a
                    href={`tel:${GYM_DETAILS.phoneRaw}`}
                    className="text-sm font-black text-white hover:text-orange-400 block font-mono tracking-wider"
                  >
                    {GYM_DETAILS.phone}
                  </a>
                </div>

                <div className="p-3.5 bg-[#0e0e0e] border border-white/10 space-y-1">
                  <div className="text-gray-400 flex items-center justify-between text-[10px] uppercase font-bold tracking-wider">
                    <span>Google Plus Code:</span>
                    <button
                      onClick={() => copyToClipboard(GYM_DETAILS.plusCode, 'plus')}
                      className="text-gray-400 hover:text-orange-400 transition-colors"
                      title="Copy Plus Code"
                    >
                      {copiedPlusCode ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    </button>
                  </div>
                  <div className="text-sm font-black text-orange-500 font-mono tracking-wider">
                    {GYM_DETAILS.plusCode}
                  </div>
                </div>
              </div>

              {/* Operating Hours */}
              <div className="p-4 bg-[#0e0e0e] border border-white/10 space-y-2 text-xs">
                <div className="flex items-center gap-2 text-gray-300 font-bold uppercase tracking-wider text-[11px]">
                  <Clock className="w-4 h-4 text-orange-500" />
                  <span>Working Hours Schedule:</span>
                </div>
                <div className="space-y-1.5 text-xs font-mono">
                  <div className="flex justify-between border-b border-white/5 pb-1">
                    <span className="text-gray-400">Monday – Saturday:</span>
                    <span className="font-bold text-white">6:00 AM – 10:00 PM</span>
                  </div>
                  <div className="flex justify-between pt-0.5">
                    <span className="text-gray-400">Sunday:</span>
                    <span className="font-bold text-orange-400">5:30 AM – 12:00 PM</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Quick Action Buttons */}
            <div className="space-y-2.5 pt-4 border-t border-white/10">
              <button
                type="button"
                onClick={() => setFullScreen(true)}
                className="w-full py-3.5 bg-[#161616] hover:bg-orange-500 hover:text-black border border-orange-500/50 hover:border-orange-500 text-orange-400 text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer group shadow-lg shadow-orange-500/10"
              >
                <Maximize2 className="w-4 h-4 text-orange-500 group-hover:text-black group-hover:scale-110 transition-transform" />
                <span>Toggle Full-Screen Interactive Map (Opp. AIIMS Gate 1)</span>
              </button>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={GYM_DETAILS.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-orange-500 hover:bg-orange-400 text-black text-xs font-black uppercase tracking-widest transition-all"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Get Driving Directions</span>
                </a>
                <a
                  href={GYM_DETAILS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-5 py-3 border border-white/20 hover:border-orange-500 hover:text-orange-400 text-white text-xs font-bold uppercase tracking-widest transition-all"
                >
                  <ExternalLink className="w-4 h-4 text-orange-500" />
                  <span>Google Profile</span>
                </a>
              </div>
            </div>

          </div>

          {/* Interactive Google Map Embed */}
          <div className="lg:col-span-7 overflow-hidden border border-white/10 shadow-2xl relative min-h-[420px] bg-black group/map">
            <iframe
              title="Sky Fit Gym Google Maps Location"
              src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3718.5276326123984!2d${GYM_DETAILS.coordinates.lng}!3d${GYM_DETAILS.coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28dfa00b1aabf5%3A0x184a0f79b9062c0c!2sSky%20Fit%20Gym!5e0!3m2!1sen!2sin!4v1716000000000!5m2!1sen!2sin`}
              className="w-full h-full min-h-[440px] border-0 filter invert-[90%] hue-rotate-180 contrast-125"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            
            {/* Prominent Fullscreen Expand Button on Map */}
            <button
              type="button"
              onClick={() => setFullScreen(true)}
              className="absolute top-4 right-4 z-10 px-3.5 py-2 bg-black/90 hover:bg-orange-500 text-white hover:text-black border border-white/20 hover:border-orange-500 text-xs font-black uppercase tracking-wider rounded shadow-xl flex items-center gap-2 transition-all cursor-pointer group/btn"
              title="Toggle Full-Screen Interactive Map View"
            >
              <Maximize2 className="w-3.5 h-3.5 text-orange-400 group-hover/btn:text-black transition-colors" />
              <span>Full-Screen Map</span>
            </button>

            {/* Overlay card for map navigation */}
            <div className="absolute top-4 left-4 p-4 bg-black/90 backdrop-blur-md border border-white/20 shadow-xl max-w-xs text-xs text-white">
              <div className="font-black text-white uppercase font-display flex items-center gap-2">
                <span className="w-2 h-2 bg-orange-500 animate-ping" />
                <span>Sky Fit Gym</span>
              </div>
              <p className="text-[11px] text-gray-400 mt-1 font-sans">
                Opp. AIIMS Raipur Gate No. 1, Tatibandh
              </p>
              <div className="mt-3 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setFullScreen(true)}
                  className="px-3 py-1 bg-orange-500 text-black text-[10px] font-black uppercase tracking-wider hover:bg-orange-400 transition-colors cursor-pointer"
                >
                  Expand Full-Screen
                </button>
                <span className="text-[10px] uppercase tracking-wider text-gray-400">4th Floor Gagan Regency</span>
              </div>
            </div>
          </div>

        </div>

        {/* FAQs Accordion */}
        <div className="max-w-4xl mx-auto pt-10 border-t border-white/10">
          <div className="text-center mb-10">
            <h3 className="text-2xl sm:text-3xl font-black text-white font-display uppercase tracking-tight">
              FREQUENTLY ASKED <span className="text-orange-500 italic">QUESTIONS</span>
            </h3>
            <p className="text-xs uppercase tracking-widest text-gray-400 mt-1">
              Common questions about memberships, parking, trials, and timings
            </p>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-black border border-white/10 overflow-hidden transition-colors hover:border-orange-500/40"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 hover:text-orange-400 transition-colors"
                  >
                    <span className="text-sm font-bold text-white uppercase tracking-wider">
                      {faq.q}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-orange-500 flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-gray-500 flex-shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs text-gray-400 leading-relaxed border-t border-white/10 font-sans">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Full-Screen Interactive Navigation Map Modal */}
      <FullScreenMapModal
        isOpen={isFullScreen}
        onClose={() => setFullScreen(false)}
        onOpenTrial={onOpenTrial}
      />
    </section>
  );
};
