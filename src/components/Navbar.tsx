import React, { useState, useEffect } from 'react';
import { Calendar, Menu, X } from 'lucide-react';
import { PageId } from '../types';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenTrial: () => void;
  isOpenNow?: boolean;
  statusText?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenTrial,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // All navigation links shown cleanly on one line (desktop) and in mobile drawer
  const allLinks: { id: PageId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'programs', label: 'Programs' },
    { id: 'memberships', label: 'Pricing' },
    { id: 'schedule', label: 'Schedule' },
    { id: 'blog', label: 'Blog' },
    { id: 'tracker', label: 'Tracker' },
    { id: 'about', label: 'About' },
    { id: 'calculator', label: 'Calculator' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'location', label: 'Location' },
    { id: 'faqs', label: 'FAQs' },
  ];

  const handleLinkClick = (id: PageId) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white/95 backdrop-blur-md border-b border-gray-200 ${
      isScrolled ? 'shadow-lg py-2.5 sm:py-3' : 'shadow-sm py-3.5 sm:py-4'
    }`}>
      {/* Full-width container so logo sits in the left corner and Free Pass in the right corner */}
      <div className="w-full px-2 sm:px-3 lg:px-4">
        <div className="flex items-center justify-between gap-2 xl:gap-4">
          
          {/* Brand Logo with Official Skyfit Gym Logo - Left Corner */}
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center group cursor-pointer focus:outline-none flex-shrink-0 select-none"
            aria-label="Skyfit Gym Home"
            title="Skyfit Gym - Return to Home"
          >
            <div className="relative h-10 sm:h-12 px-2 sm:px-2.5 py-1 bg-white rounded-md border border-gray-200 group-hover:border-orange-500 overflow-hidden flex items-center justify-center transition-all duration-200 group-hover:scale-105 shadow-sm flex-shrink-0">
              <img
                src="/images/gym/skyfit-official-logo.png"
                alt="Sky Fit Gym Raipur Official Logo"
                width={280}
                height={116}
                decoding="async"
                className="h-full w-auto max-h-8 sm:max-h-9 object-contain"
              />
            </div>
          </button>

          {/* All Navigation Links in One Single Line (Desktop, Borderless) */}
          <nav className="hidden lg:flex items-center justify-center flex-nowrap gap-0.5 xl:gap-1 2xl:gap-2 px-1 py-1 min-w-0">
            {allLinks.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`whitespace-nowrap flex-shrink-0 px-1.5 xl:px-2 2xl:px-2.5 py-1 text-[10px] xl:text-[11px] 2xl:text-xs uppercase tracking-wide xl:tracking-wider font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'text-orange-600 bg-white border-b-2 border-orange-500'
                      : 'text-slate-700 hover:text-orange-600'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action button - Right Corner (Desktop) */}
          <div className="hidden lg:flex items-center flex-shrink-0">
            <button
              onClick={onOpenTrial}
              className="whitespace-nowrap flex items-center gap-1.5 px-4 xl:px-5 py-2 bg-slate-900 text-white font-semibold uppercase tracking-widest text-[11px] xl:text-xs hover:bg-orange-500 hover:text-black transition-colors cursor-pointer shadow btn-keep-white"
            >
              <Calendar className="w-3.5 h-3.5 stroke-[2.5] flex-shrink-0" />
              <span>Free Pass</span>
            </button>
          </div>

          {/* Mobile & Tablet actions + hamburger button (< lg) */}
          <div className="flex lg:hidden items-center gap-2 flex-shrink-0">
            <button
              onClick={onOpenTrial}
              className="px-3 sm:px-4 py-2 bg-orange-500 text-black font-bold uppercase tracking-wider text-xs cursor-pointer shadow"
            >
              Trial Pass
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 bg-gray-50 text-slate-800 hover:text-orange-600 border border-gray-200 cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet dropdown menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-gray-200 px-4 pt-4 pb-6 space-y-3 mt-2 shadow-xl">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
            {allLinks.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`px-2 py-2.5 text-[11px] uppercase tracking-wider text-center font-bold transition-colors ${
                    isActive
                      ? 'bg-orange-50 border border-orange-500 text-orange-700'
                      : 'bg-gray-50 border border-gray-200 text-slate-800 hover:text-orange-600 hover:border-orange-400'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-gray-200 space-y-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTrial();
              }}
              className="w-full py-2.5 bg-slate-900 hover:bg-orange-500 text-white hover:text-black font-semibold text-xs uppercase tracking-widest transition-colors flex items-center justify-center gap-2 btn-keep-white"
            >
              <Calendar className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Book 1-Day Free Pass</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

