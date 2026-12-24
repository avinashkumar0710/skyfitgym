import React, { useState, useEffect } from 'react';
import { ShieldCheck, Cookie, X } from 'lucide-react';
import { PageId } from '../types';
import { getStoredConsent, setStoredConsent, initAnalytics } from '../utils/analytics';

interface CookieConsentBannerProps {
  onNavigate: (page: PageId) => void;
}

export const CookieConsentBanner: React.FC<CookieConsentBannerProps> = ({ onNavigate }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const existing = getStoredConsent();
    if (existing === 'accepted') {
      initAnalytics();
    } else if (!existing) {
      setVisible(true);
    }

    const handleOpenPreferences = () => setVisible(true);
    window.addEventListener('skyfit:open-cookie-preferences', handleOpenPreferences);
    return () => window.removeEventListener('skyfit:open-cookie-preferences', handleOpenPreferences);
  }, []);

  if (!visible) return null;

  const handleChoice = (choice: 'accepted' | 'essential') => {
    setStoredConsent(choice);
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Cookie and Privacy Preferences"
      className="fixed bottom-16 sm:bottom-5 left-3 right-3 sm:left-1/2 sm:-translate-x-1/2 sm:right-auto sm:w-full sm:max-w-lg z-50 bg-[#0A0A0A]/95 backdrop-blur-xl border border-white/20 shadow-2xl p-4 sm:p-5 text-white animate-in fade-in slide-in-from-bottom-5 duration-200"
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-orange-500/15 border border-orange-500/40 text-orange-400 flex items-center justify-center flex-shrink-0">
            <Cookie className="w-4 h-4" />
          </div>
          <h3 className="text-xs font-black uppercase tracking-wider text-white font-display">
            Privacy & Storage Notice
          </h3>
        </div>
        <button
          type="button"
          onClick={() => handleChoice('essential')}
          aria-label="Dismiss with essential storage only"
          className="text-gray-400 hover:text-white p-1 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <p className="text-[11px] text-gray-300 leading-relaxed font-sans mb-3.5">
        We use essential browser storage for theme preferences and workout logs, plus optional analytics cookies to improve our services. See our{' '}
        <button
          type="button"
          onClick={() => onNavigate('privacy')}
          className="text-orange-400 hover:text-orange-300 underline font-semibold cursor-pointer"
        >
          Privacy Policy
        </button>{' '}
        for details.
      </p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => handleChoice('essential')}
          className="flex-1 py-2 px-3 border border-white/20 hover:border-orange-500 text-gray-200 hover:text-white text-[11px] font-bold uppercase tracking-wider transition-colors cursor-pointer"
        >
          Essential Only
        </button>
        <button
          type="button"
          onClick={() => handleChoice('accepted')}
          className="flex-1 py-2 px-3 bg-orange-500 hover:bg-orange-400 text-black text-[11px] font-black uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Accept All</span>
        </button>
      </div>
    </div>
  );
};
