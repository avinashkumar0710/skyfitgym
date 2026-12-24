import React, { useState } from 'react';
import { Star, MapPin, Clock, Copy, Check, Navigation, Phone, ExternalLink } from 'lucide-react';
import { GYM_DETAILS } from '../data/gymData';

interface LiveStatusBannerProps {
  isOpenNow: boolean;
  statusText: string;
  onOpenTrial: () => void;
}

export const LiveStatusBanner: React.FC<LiveStatusBannerProps> = ({ isOpenNow, statusText, onOpenTrial }) => {
  const [copiedPlusCode, setCopiedPlusCode] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);

  const copyToClipboard = (text: string, type: 'plus' | 'address') => {
    navigator.clipboard.writeText(text);
    if (type === 'plus') {
      setCopiedPlusCode(true);
      setTimeout(() => setCopiedPlusCode(false), 2000);
    } else {
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2000);
    }
  };

  return (
    <div className="relative z-20 -mt-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-[#0A0A0A] border border-white/10 shadow-2xl text-white">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          
          {/* 1. Google Rating & Category */}
          <div className="p-6 flex flex-col justify-between space-y-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-orange-500 font-bold mb-2">
                Google Rating
              </p>
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-light tracking-tighter">4.6</span>
                <div className="flex text-orange-500">
                  {[...Array(4)].map((_, i) => (
                    <span key={i} className="text-lg">★</span>
                  ))}
                  <span className="text-lg text-orange-400">★</span>
                </div>
              </div>
              <p className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold mt-1">
                21+ Verified Reviews
              </p>
            </div>
            <a
              href={GYM_DETAILS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest font-bold text-orange-400 hover:text-white transition-colors"
            >
              <span>View On Maps</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* 2. Live Timings & Schedule */}
          <div className="p-6 flex flex-col justify-between space-y-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-orange-500 font-bold mb-2">
                Operating Hours
              </p>
              <div className="flex items-center gap-2 mb-2">
                <span className={`w-2 h-2 rounded-full ${isOpenNow ? 'bg-orange-500 animate-pulse' : 'bg-red-500'}`} />
                <span className="text-xs uppercase tracking-widest font-bold text-white">
                  {statusText}
                </span>
              </div>
              <p className="text-xs text-gray-300 font-medium uppercase tracking-wide">
                Mon – Sat: 06:00 AM – 10:00 PM
              </p>
              <p className="text-[11px] text-gray-500 uppercase tracking-wider mt-0.5">
                Sunday: 05:30 AM – 12:00 PM
              </p>
            </div>
            <div className="text-[10px] uppercase tracking-widest text-gray-500">
              Shift Batches Available
            </div>
          </div>

          {/* 3. Address & AIIMS Landmark */}
          <div className="p-6 flex flex-col justify-between space-y-3">
            <div>
              <div className="flex items-center justify-between mb-2">
                <p className="text-[10px] uppercase tracking-[0.3em] text-orange-500 font-bold">
                  Location
                </p>
                <button
                  onClick={() => copyToClipboard(GYM_DETAILS.address, 'address')}
                  className="text-gray-500 hover:text-white transition-colors"
                  title="Copy full address"
                >
                  {copiedAddress ? <Check className="w-3.5 h-3.5 text-orange-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
              <p className="text-xs text-gray-200 font-semibold uppercase leading-snug">
                4th Floor, Gagan Regency,<br />
                Opp. AIIMS Raipur Gate 1,<br />
                Tatibandh, Raipur
              </p>
            </div>
            <button
              onClick={() => copyToClipboard(GYM_DETAILS.plusCode, 'plus')}
              className="text-left text-[11px] uppercase tracking-wider text-gray-400 hover:text-orange-400 transition-colors flex items-center gap-1"
            >
              {copiedPlusCode ? <Check className="w-3 h-3 text-orange-400" /> : <Copy className="w-3 h-3" />}
              <span>Plus Code: <strong className="text-white">{GYM_DETAILS.plusCode.split(' ')[0]}</strong></span>
            </button>
          </div>

          {/* 4. Contact Specialist / Fast Action */}
          <div className="p-6 bg-orange-600 flex flex-col justify-between text-black">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-black font-black mb-2">
                Direct Contact
              </p>
              <a
                href={`tel:${GYM_DETAILS.phoneRaw}`}
                className="text-2xl sm:text-3xl font-black tracking-tighter leading-none block hover:opacity-80 transition-opacity"
              >
                {GYM_DETAILS.phone}
              </a>
              <p className="text-[11px] uppercase tracking-wider font-bold text-black/80 mt-1">
                Reception & Inquiry Line
              </p>
            </div>
            
            <div className="flex items-center gap-2 pt-3">
              <a
                href={GYM_DETAILS.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2 px-3 bg-black text-white text-[11px] font-bold uppercase tracking-widest text-center hover:bg-neutral-800 transition-colors flex items-center justify-center gap-1.5"
              >
                <Navigation className="w-3 h-3 text-orange-500" />
                <span>Directions</span>
              </a>
              <button
                onClick={onOpenTrial}
                className="py-2 px-3 border border-black text-black font-black text-[11px] uppercase tracking-widest hover:bg-black hover:text-white transition-colors"
              >
                Pass
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
