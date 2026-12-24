import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { TrialModal } from './components/TrialModal';
import { AIChatBot } from './components/AIChatBot';
import { PageId, MembershipPlan } from './types';
import { GYM_DETAILS } from './data/gymData';
import { Phone, MessageSquare, Calendar, Navigation as NavIcon, Clock } from 'lucide-react';

// Pages
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ProgramsPage } from './pages/ProgramsPage';
import { SchedulePage } from './pages/SchedulePage';
import { MembershipsPage } from './pages/MembershipsPage';
import { CalculatorPage } from './pages/CalculatorPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { GalleryPage } from './pages/GalleryPage';
import { LocationPage } from './pages/LocationPage';
import { TrackerPage } from './pages/TrackerPage';
import { FAQsPage } from './pages/FAQsPage';
import { BlogPage } from './pages/BlogPage';
import { updateDocumentMetadata } from './utils/seo';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [trialModalOpen, setTrialModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<MembershipPlan | null>(null);
  const [defaultProgram, setDefaultProgram] = useState<string>('');
  const [isOpenNow, setIsOpenNow] = useState(true);
  const [statusText, setStatusText] = useState('Open Now · Closes 10:00 PM');

  // Helper to parse page from URL hash
  const getPageFromHash = (): PageId => {
    const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
    const validPages: PageId[] = [
      'home',
      'about',
      'programs',
      'schedule',
      'memberships',
      'calculator',
      'tracker',
      'reviews',
      'gallery',
      'location',
      'faqs',
      'blog',
    ];
    if (validPages.includes(hash as PageId)) {
      return hash as PageId;
    }
    return 'home';
  };

  // Sync state with URL hash for proper multi-page navigation and browser history
  useEffect(() => {
    const handleHashChange = () => {
      const page = getPageFromHash();
      setCurrentPage(page);
    };

    // Initial check on mount
    handleHashChange();

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Dynamically update document title and meta description based on active PageId for SEO
  useEffect(() => {
    updateDocumentMetadata(currentPage);
  }, [currentPage]);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    if (page === 'home') {
      if (window.location.hash) {
        history.pushState(null, '', window.location.pathname);
      }
    } else {
      window.location.hash = page;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Live gym opening status calculation
  useEffect(() => {
    const checkGymOpen = () => {
      const now = new Date();
      const day = now.getDay();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const currentTimeDecimal = hours + minutes / 60;

      if (day === 0) {
        // Sunday: 5:30 AM to 12:00 PM
        if (currentTimeDecimal >= 5.5 && currentTimeDecimal < 12) {
          setIsOpenNow(true);
          setStatusText('Open Now · Closes 12:00 PM');
        } else {
          setIsOpenNow(false);
          setStatusText('Closed · Opens Mon 6:00 AM');
        }
      } else {
        // Mon - Sat: 6:00 AM to 10:00 PM (22:00)
        if (currentTimeDecimal >= 6 && currentTimeDecimal < 22) {
          setIsOpenNow(true);
          setStatusText('Open Now · Closes 10:00 PM');
        } else {
          setIsOpenNow(false);
          setStatusText('Closed · Opens at 6:00 AM');
        }
      }
    };

    checkGymOpen();
    const interval = setInterval(checkGymOpen, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleOpenTrial = () => {
    setSelectedPlan(null);
    setDefaultProgram('');
    setTrialModalOpen(true);
  };

  const handleSelectProgram = (programName: string) => {
    setDefaultProgram(programName);
    setSelectedPlan(null);
    setTrialModalOpen(true);
  };

  const handleSelectPlan = (plan: MembershipPlan) => {
    setSelectedPlan(plan);
    setDefaultProgram('');
    setTrialModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex flex-col font-sans selection:bg-orange-500 selection:text-black">
      {/* Top Header & Multi-Page Navigation */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenTrial={handleOpenTrial}
        isOpenNow={isOpenNow}
        statusText={statusText}
      />

      {/* Main Page Body with Transitions */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {currentPage === 'home' && (
              <HomePage
                onOpenTrial={handleOpenTrial}
                onNavigate={handleNavigate}
                isOpenNow={isOpenNow}
                statusText={statusText}
                onSelectPlan={handleSelectPlan}
                onSelectProgram={handleSelectProgram}
              />
            )}

            {currentPage === 'about' && (
              <AboutPage
                onNavigate={handleNavigate}
                onOpenTrial={handleOpenTrial}
              />
            )}

            {currentPage === 'programs' && (
              <ProgramsPage
                onNavigate={handleNavigate}
                onSelectProgram={handleSelectProgram}
                onOpenTrial={handleOpenTrial}
              />
            )}

            {currentPage === 'schedule' && (
              <SchedulePage
                onNavigate={handleNavigate}
                onOpenTrial={handleOpenTrial}
              />
            )}

            {currentPage === 'memberships' && (
              <MembershipsPage
                onNavigate={handleNavigate}
                onSelectPlan={handleSelectPlan}
              />
            )}

            {currentPage === 'calculator' && (
              <CalculatorPage
                onNavigate={handleNavigate}
                onOpenTrial={handleOpenTrial}
              />
            )}

            {currentPage === 'reviews' && (
              <ReviewsPage
                onNavigate={handleNavigate}
                onOpenTrial={handleOpenTrial}
              />
            )}

            {currentPage === 'gallery' && (
              <GalleryPage
                onNavigate={handleNavigate}
                onOpenTrial={handleOpenTrial}
              />
            )}

            {currentPage === 'tracker' && (
              <TrackerPage
                onNavigate={handleNavigate}
                onOpenTrial={handleOpenTrial}
              />
            )}

            {currentPage === 'location' && (
              <LocationPage
                onNavigate={handleNavigate}
                onOpenTrial={handleOpenTrial}
              />
            )}

            {currentPage === 'faqs' && (
              <FAQsPage
                onNavigate={handleNavigate}
                onOpenTrial={handleOpenTrial}
              />
            )}

            {currentPage === 'blog' && (
              <BlogPage
                onNavigate={handleNavigate}
                onOpenTrial={handleOpenTrial}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Global Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Floating Interactive Live Hours Widget (Tucked/hidden at edge, smoothly opens on hover) */}
      <div
        id="sticky-center-status"
        className="fixed right-0 top-1/2 -translate-y-1/2 z-40 select-none group"
      >
        <div
          onClick={() => handleNavigate('schedule')}
          className="flex items-stretch cursor-pointer transform translate-x-[calc(100%-38px)] sm:translate-x-[calc(100%-42px)] group-hover:translate-x-0 transition-transform duration-300 ease-out shadow-2xl rounded-l-lg overflow-hidden"
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              handleNavigate('schedule');
            }
          }}
          title="Hover to view live gym hours · Click for schedule"
        >
          {/* Peeking Handle Tab (Always visible on edge) */}
          <div className="flex flex-col items-center justify-center gap-1.5 bg-[#0C0C0C]/95 group-hover:bg-black text-white backdrop-blur-md border-l-2 border-y border-l-orange-500 border-y-white/20 py-3 px-2 sm:px-2.5 flex-shrink-0 transition-colors">
            <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
              <span
                className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                  isOpenNow ? 'bg-orange-400' : 'bg-red-400'
                }`}
              />
              <span
                className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                  isOpenNow ? 'bg-orange-500' : 'bg-red-500'
                }`}
              />
            </span>
            <Clock className="w-3.5 h-3.5 text-gray-400 group-hover:text-orange-400 transition-colors" />
          </div>

          {/* Hidden Content (Reveals smoothly on hover) */}
          <div className="bg-[#0C0C0C]/95 group-hover:bg-black text-white backdrop-blur-md border-y border-y-white/20 border-l border-l-white/10 px-3.5 py-2.5 flex flex-col justify-center min-w-[200px] transition-colors">
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full flex-shrink-0 ${isOpenNow ? 'bg-orange-500 animate-pulse' : 'bg-red-500'}`} />
              <span className="text-[11px] sm:text-xs font-mono uppercase tracking-wider text-white whitespace-nowrap font-semibold">
                {statusText}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2 mt-1">
              <span className="text-[9px] text-orange-400 font-light uppercase tracking-widest">
                Gym Schedule &rarr;
              </span>
              <span className="text-[9px] text-gray-500 uppercase tracking-widest font-mono">
                Click to view
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Right Floating WhatsApp & Phone Buttons */}
      <div className="fixed bottom-20 right-4 sm:bottom-8 sm:right-8 z-40 select-none flex flex-col items-end gap-3">
        {/* Floating WhatsApp Button */}
        <div id="floating-whatsapp-icon">
          <a
            href={GYM_DETAILS.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center gap-2.5 sm:gap-3 bg-[#0e0e0e]/95 hover:bg-black backdrop-blur-md border border-emerald-500/50 hover:border-emerald-500 py-2 sm:py-2.5 px-3.5 sm:px-4 rounded-full shadow-[0_10px_28px_rgba(16,185,129,0.28)] hover:shadow-[0_14px_36px_rgba(16,185,129,0.45)] transition-all duration-300"
            title="Chat on WhatsApp with Sky Fit Gym"
            aria-label="Chat on WhatsApp with Sky Fit Gym"
          >
            {/* WhatsApp Icon */}
            <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-emerald-500 flex items-center justify-center text-black shadow-md flex-shrink-0">
              <MessageSquare className="w-4 h-4 stroke-[2.5]" />
            </div>

            {/* Label */}
            <div className="flex flex-col text-left pr-1">
              <span className="text-[9px] uppercase tracking-widest text-emerald-400 font-light leading-none mb-0.5">
                Quick Chat
              </span>
              <span className="text-xs sm:text-sm font-semibold tracking-wider text-white font-mono leading-none group-hover:text-emerald-400 transition-colors">
                WhatsApp
              </span>
            </div>
          </a>
        </div>

        {/* Floating Animated Phone Button */}
        <div id="floating-phone-icon">
          <a
            href={`tel:${GYM_DETAILS.phone}`}
            className="group relative flex items-center gap-2.5 sm:gap-3 bg-[#0e0e0e]/95 hover:bg-black backdrop-blur-md border border-orange-500/50 hover:border-orange-500 py-2 sm:py-2.5 px-3.5 sm:px-4 rounded-full shadow-[0_10px_30px_rgba(249,115,22,0.3)] hover:shadow-[0_14px_40px_rgba(249,115,22,0.45)] transition-all duration-300"
            title="Call Sky Fit Gym: 092446 71318"
          >
            {/* Animated Radial Pulse Rings */}
            <span className="absolute -inset-1 rounded-full bg-orange-500/25 animate-pulse-ring pointer-events-none" />
            <span className="absolute -inset-2.5 rounded-full bg-orange-500/15 animate-pulse-ring [animation-delay:0.8s] pointer-events-none" />

            {/* Animated Ringing Phone Icon */}
            <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-orange-500 flex items-center justify-center text-black shadow-md flex-shrink-0">
              <Phone className="w-4 h-4 animate-phone-ring stroke-[2.5]" />
            </div>

            {/* Phone Number Display */}
            <div className="flex flex-col text-left pr-1">
              <span className="text-[9px] uppercase tracking-widest text-orange-400 font-light leading-none mb-0.5">
                Call Direct
              </span>
              <span className="text-xs sm:text-sm font-semibold tracking-wider text-white font-mono leading-none group-hover:text-orange-400 transition-colors">
                092446 71318
              </span>
            </div>
          </a>
        </div>
      </div>

      {/* Interactive AI Chatbot & Booking System */}
      <AIChatBot onOpenBookingModal={() => handleOpenTrial()} />

      {/* Free Trial / Booking Modal */}
      <TrialModal
        isOpen={trialModalOpen}
        onClose={() => setTrialModalOpen(false)}
        selectedPlan={selectedPlan}
        defaultProgram={defaultProgram}
      />

      {/* Mobile Sticky Bottom Floating Action Bar */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-black/95 backdrop-blur-md border-t border-white/15 p-2 px-3 flex items-center justify-between gap-2 shadow-2xl">
        <a
          href={`tel:${GYM_DETAILS.phone}`}
          className="flex-1 flex items-center justify-center gap-1.5 py-3 bg-[#111] border border-white/15 text-[11px] font-normal uppercase tracking-wider text-white hover:border-orange-500 font-mono"
        >
          <Phone className="w-3.5 h-3.5 text-orange-500" />
          <span>Call</span>
        </a>

        <a
          href={GYM_DETAILS.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-1.5 py-3 bg-orange-600 text-[11px] font-medium uppercase tracking-wider text-black font-mono"
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </a>

        <button
          onClick={handleOpenTrial}
          className="flex-1 flex items-center justify-center gap-1.5 py-3 bg-white text-black font-semibold text-[11px] uppercase tracking-wider hover:bg-orange-500 hover:text-white transition-colors"
        >
          <Calendar className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>Free Pass</span>
        </button>
      </div>
    </div>
  );
}
