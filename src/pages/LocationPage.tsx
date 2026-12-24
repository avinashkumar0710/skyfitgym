import React, { useState } from 'react';
import { PageHeader } from '../components/PageHeader';
import { LocationSection } from '../components/LocationSection';
import { PageId } from '../types';
import { GYM_DETAILS } from '../data/gymData';
import { MapPin, Phone, MessageSquare, Compass, Car, Building2, Maximize2, Footprints, ArrowRight, ShieldCheck } from 'lucide-react';

interface LocationPageProps {
  onNavigate: (page: PageId) => void;
  onOpenTrial: () => void;
}

export const LocationPage: React.FC<LocationPageProps> = ({
  onNavigate,
  onOpenTrial,
}) => {
  const [isFullScreenMap, setIsFullScreenMap] = useState(false);

  return (
    <div className="bg-[#0A0A0A] min-h-screen">
      <PageHeader
        pageId="location"
        title="LOCATION &"
        italicWord="DIRECTIONS"
        subtitle="Conveniently situated in Tatibandh on Great Eastern Road, directly opposite AIIMS Raipur Gate No. 1. 4th Floor of Gagan Regency with high-speed elevator access."
        onNavigate={onNavigate}
      />

      {/* AIIMS Gate 1 Quick Navigation Transit Banner */}
      <div className="bg-[#0e0e0e] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-4 sm:p-5 bg-gradient-to-r from-orange-500/10 via-black to-[#111111] border border-orange-500/30 rounded-xl location-transit-banner">
            <div className="flex items-center gap-3.5 text-center md:text-left">
              <div className="w-10 h-10 rounded-lg bg-orange-500 text-black flex items-center justify-center flex-shrink-0 font-bold shadow-lg shadow-orange-500/20">
                <Footprints className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center justify-center md:justify-start gap-2 flex-wrap">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-orange-400 font-bold bg-orange-500/10 border border-orange-500/30 px-2 py-0.5 rounded">
                    Direct AIIMS Transit
                  </span>
                  <span className="text-[11px] text-gray-300 font-mono">
                    ~45m / 1-Min Walk Across GE Road
                  </span>
                </div>
                <h3 className="text-sm sm:text-base font-black uppercase tracking-wide text-white mt-1">
                  Walking from AIIMS Raipur Gate No. 1?
                </h3>
                <p className="text-xs text-gray-400 font-light mt-0.5">
                  Launch the full-screen interactive navigation HUD with step-by-step crosswalk instructions and satellite views.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsFullScreenMap(true)}
              className="w-full md:w-auto px-5 py-3 bg-orange-500 hover:bg-orange-400 text-black text-xs font-black uppercase tracking-wider rounded-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20 cursor-pointer group flex-shrink-0"
            >
              <Maximize2 className="w-4 h-4 group-hover:scale-110 transition-transform" />
              <span>Launch Full-Screen Interactive Map</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Location Section with Interactive Map */}
      <LocationSection
        onOpenTrial={onOpenTrial}
        isFullScreenOpen={isFullScreenMap}
        onToggleFullScreen={setIsFullScreenMap}
      />

      {/* Step by Step Directions Guide */}
      <section className="py-16 bg-black border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-orange-500 font-bold uppercase tracking-[0.3em] text-[10px] block">
              TRANSIT GUIDE
            </span>
            <h2 className="text-3xl sm:text-4xl font-black uppercase text-white font-display mt-2">
              HOW TO REACH <span className="text-orange-500 italic">GAGAN REGENCY</span>
            </h2>
            <p className="text-xs sm:text-sm text-gray-400 font-light mt-3">
              Clear directions whether you are walking from AIIMS campus or driving from central Raipur or Bhilai.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-[#0e0e0e] border border-white/10 space-y-3 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-10 h-10 bg-orange-500 text-black flex items-center justify-center font-bold">
                  <Building2 className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-black uppercase text-white font-display">
                  From AIIMS Raipur
                </h3>
                <p className="text-xs text-gray-400 font-light leading-relaxed">
                  Step out of AIIMS Gate No. 1 on Great Eastern Road. Look directly across the street at Gagan Regency commercial building. Take the main elevator up to the 4th Floor.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsFullScreenMap(true)}
                className="mt-4 pt-3 border-t border-white/10 text-xs text-orange-400 hover:text-orange-300 font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>View Full-Screen Interactive Map</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="p-6 bg-[#0e0e0e] border border-white/10 space-y-3">
              <div className="w-10 h-10 bg-orange-500 text-black flex items-center justify-center font-bold">
                <Car className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-black uppercase text-white font-display">
                From Raipur City / Jaistambh
              </h3>
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                Drive west along GE Road toward Tatibandh Chowk. Just before the AIIMS overpass, Gagan Regency will be on your left hand side. Dedicated ground & street parking available.
              </p>
            </div>

            <div className="p-6 bg-[#0e0e0e] border border-white/10 space-y-3">
              <div className="w-10 h-10 bg-orange-500 text-black flex items-center justify-center font-bold">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-black uppercase text-white font-display">
                From Bhilai / Durg
              </h3>
              <p className="text-xs text-gray-400 font-light leading-relaxed">
                Enter Raipur via Tatibandh Chowk along GE Road. Continue straight toward AIIMS. Gagan Regency is located on your right opposite AIIMS Gate No. 1.
              </p>
            </div>
          </div>

          <div className="mt-12 p-8 bg-[#0E0E0E] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center md:text-left">
              <h4 className="text-lg font-black uppercase text-white font-display">
                Need Help Finding Us?
              </h4>
              <p className="text-xs text-gray-400 font-light">
                Call our front desk while on your way and our staff will guide you immediately.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href={`tel:${GYM_DETAILS.phoneRaw}`}
                className="px-6 py-3 bg-orange-500 hover:bg-orange-400 text-black text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>Call {GYM_DETAILS.phone}</span>
              </a>
              <a
                href={GYM_DETAILS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border border-white/20 hover:border-orange-500 text-white text-xs font-light uppercase tracking-wider transition-colors flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4 text-orange-500" />
                <span>WhatsApp Live Location</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
