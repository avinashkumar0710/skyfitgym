import React, { useState, useEffect, Suspense, lazy } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { TrialModal } from './components/TrialModal';
import { AIChatBot } from './components/AIChatBot';
import { CookieConsentBanner } from './components/CookieConsentBanner';
import { PageId, MembershipPlan } from './types';
import { GYM_DETAILS } from './data/gymData';
import { Phone, MessageSquare, Calendar, Clock } from 'lucide-react';
import { HomePage } from './pages/HomePage';
import { updateDocumentMetadata, PAGE_SEO_METADATA } from './utils/seo';
import { trackPageView, trackEvent } from './utils/analytics';

// Lazy-load secondary pages to keep initial bundle lean and LCP fast
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ProgramsPage = lazy(() => import('./pages/ProgramsPage').then((m) => ({ default: m.ProgramsPage })));
const SchedulePage = lazy(() => import('./pages/SchedulePage').then((m) => ({ default: m.SchedulePage })));
const MembershipsPage = lazy(() => import('./pages/MembershipsPage').then((m) => ({ default: m.MembershipsPage })));
const CalculatorPage = lazy(() => import('./pages/CalculatorPage').then((m) => ({ default: m.CalculatorPage })));
const ReviewsPage = lazy(() => import('./pages/ReviewsPage').then((m) => ({ default: m.ReviewsPage })));
const GalleryPage = lazy(() => import('./pages/GalleryPage').then((m) => ({ default: m.GalleryPage })));
const LocationPage = lazy(() => import('./pages/LocationPage').then((m) => ({ default: m.LocationPage })));
const TrackerPage = lazy(() => import('./pages/TrackerPage').then((m) => ({ default: m.TrackerPage })));
const FAQsPage = lazy(() => import('./pages/FAQsPage').then((m) => ({ default: m.FAQsPage })));
const BlogPage = lazy(() => import('./pages/BlogPage').then((m) => ({ default: m.BlogPage })));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage })));
const TermsPage = lazy(() => import('./pages/TermsPage').then((m) => ({ default: m.TermsPage })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));

const VALID_PAGES: PageId[] = [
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
  'privacy',
  'terms',
];

function parseLocation(): { page: PageId; articleSlug: string | null; path: string } {
  const rawHash = window.location.hash.replace(/^#\/?/, '');
  if (rawHash) {
    const [hashPagePart, hashQueryPart] = rawHash.split('?');
    const normalizedHash = (hashPagePart || '').toLowerCase();
    if (VALID_PAGES.includes(normalizedHash as PageId)) {
      const articleSlug =
        normalizedHash === 'blog' && hashQueryPart
          ? new URLSearchParams(hashQueryPart).get('article')
          : null;
      const targetUrl =
        normalizedHash === 'home'
          ? '/'
          : `/${normalizedHash}${articleSlug ? `?article=${encodeURIComponent(articleSlug)}` : ''}`;
      history.replaceState(null, '', targetUrl);
      return { page: normalizedHash as PageId, articleSlug, path: targetUrl };
    }
    return { page: 'not-found', articleSlug: null, path: `/#${rawHash}` };
  }

  const cleanPath = window.location.pathname.replace(/\/+$/, '') || '/';
  if (cleanPath === '/' || cleanPath === '/home') {
    return { page: 'home', articleSlug: null, path: '/' };
  }

  const segment = cleanPath.slice(1).toLowerCase();
  if (VALID_PAGES.includes(segment as PageId)) {
    const articleSlug =
      segment === 'blog' ? new URLSearchParams(window.location.search).get('article') : null;
    return { page: segment as PageId, articleSlug, path: `${cleanPath}${window.location.search}` };
  }

  return { page: 'not-found', articleSlug: null, path: cleanPath };
}

function getISTDayAndTime(): { day: number; timeDecimal: number } {
  const now = new Date();
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(now);

  const weekdayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  const weekdayPart = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hourVal = Number(parts.find((p) => p.type === 'hour')?.value ?? '0') % 24;
  const minuteVal = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');

  return {
    day: weekdayMap[weekdayPart] ?? 1,
    timeDecimal: hourVal + minuteVal / 60,
  };
}

export default function App() {
  const initialRoute = parseLocation();
  const [currentPage, setCurrentPage] = useState<PageId>(initialRoute.page);
  const [selectedBlogSlug, setSelectedBlogSlug] = useState<string | null>(initialRoute.articleSlug);
  const [attemptedPath, setAttemptedPath] = useState<string>(initialRoute.path);
  const [trialModalOpen, setTrialModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<MembershipPlan | null>(null);
  const [defaultProgram, setDefaultProgram] = useState<string>('');
  const [isOpenNow, setIsOpenNow] = useState(true);
  const [statusText, setStatusText] = useState('Open Now · Closes 10:00 PM');

  // Sync state with browser history (popstate) and hashchange
  useEffect(() => {
    const syncFromLocation = () => {
      const { page, articleSlug, path } = parseLocation();
      setCurrentPage(page);
      setSelectedBlogSlug(articleSlug);
      setAttemptedPath(path);
    };

    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  // Update SEO metadata and record consent-gated page view on navigation
  useEffect(() => {
    const currentPath =
      currentPage === 'home'
        ? '/'
        : currentPage === 'not-found'
        ? attemptedPath
        : `/${currentPage}${selectedBlogSlug ? `?article=${encodeURIComponent(selectedBlogSlug)}` : ''}`;
    updateDocumentMetadata(currentPage, currentPath);
    const title = PAGE_SEO_METADATA[currentPage]?.title || document.title;
    trackPageView(currentPath, title);
  }, [currentPage, selectedBlogSlug, attemptedPath]);

  const handleNavigate = (page: PageId) => {
    if (page === 'not-found') return;
    setCurrentPage(page);
    setSelectedBlogSlug(null);
    const targetUrl = page === 'home' ? '/' : `/${page}`;
    setAttemptedPath(targetUrl);
    if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== targetUrl) {
      history.pushState(null, '', targetUrl);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Live gym opening status calculation in Raipur local time (IST / Asia/Kolkata)
  useEffect(() => {
    const checkGymOpen = () => {
      const { day, timeDecimal } = getISTDayAndTime();

      if (day === 0) {
        if (timeDecimal >= 5.5 && timeDecimal < 12) {
          setIsOpenNow(true);
          setStatusText('Open Now · Closes 12:00 PM');
        } else {
          setIsOpenNow(false);
          setStatusText('Closed · Opens Mon 6:00 AM');
        }
      } else {
        if (timeDecimal >= 6 && timeDecimal < 22) {
          setIsOpenNow(true);
          setStatusText('Open Now · Closes 10:00 PM');
        } else {
          setIsOpenNow(false);
          setStatusText(day === 6 && timeDecimal >= 22 ? 'Closed · Opens Sun 5:30 AM' : 'Closed · Opens at 6:00 AM');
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
    trackEvent('open_trial_modal', { source: currentPage });
  };

  const handleSelectProgram = (programName: string) => {
    setDefaultProgram(programName);
    setSelectedPlan(null);
    setTrialModalOpen(true);
    trackEvent('select_program', { program: programName });
  };

  const handleSelectPlan = (plan: MembershipPlan) => {
    setSelectedPlan(plan);
    setDefaultProgram('');
    setTrialModalOpen(true);
    trackEvent('plan_selected', { plan: plan.name, price: plan.price });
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

      {/* Main Page Body with Lazy-Loaded Routes & Transitions */}
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="min-h-[60vh] flex items-center justify-center pt-28 text-xs font-mono uppercase tracking-widest text-orange-400">
              Loading Sky Fit Gym...
            </div>
          }
        >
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
                  onSelectProgram={handleSelectProgram}
                />
              )}

              {currentPage === 'about' && (
                <AboutPage onNavigate={handleNavigate} onOpenTrial={handleOpenTrial} />
              )}

              {currentPage === 'programs' && (
                <ProgramsPage
                  onNavigate={handleNavigate}
                  onSelectProgram={handleSelectProgram}
                  onOpenTrial={handleOpenTrial}
                />
              )}

              {currentPage === 'schedule' && (
                <SchedulePage onNavigate={handleNavigate} onOpenTrial={handleOpenTrial} />
              )}

              {currentPage === 'memberships' && (
                <MembershipsPage onNavigate={handleNavigate} onSelectPlan={handleSelectPlan} />
              )}

              {currentPage === 'calculator' && (
                <CalculatorPage onNavigate={handleNavigate} onOpenTrial={handleOpenTrial} />
              )}

              {currentPage === 'reviews' && (
                <ReviewsPage onNavigate={handleNavigate} onOpenTrial={handleOpenTrial} />
              )}

              {currentPage === 'gallery' && (
                <GalleryPage onNavigate={handleNavigate} onOpenTrial={handleOpenTrial} />
              )}

              {currentPage === 'tracker' && (
                <TrackerPage onNavigate={handleNavigate} onOpenTrial={handleOpenTrial} />
              )}

              {currentPage === 'location' && (
                <LocationPage onNavigate={handleNavigate} onOpenTrial={handleOpenTrial} />
              )}

              {currentPage === 'faqs' && (
                <FAQsPage onNavigate={handleNavigate} onOpenTrial={handleOpenTrial} />
              )}

              {currentPage === 'blog' && (
                <BlogPage
                  onNavigate={handleNavigate}
                  onOpenTrial={handleOpenTrial}
                  initialArticleSlug={selectedBlogSlug}
                  onArticleChange={(slug) => {
                    setSelectedBlogSlug(slug);
                    const nextUrl = slug ? `/blog?article=${encodeURIComponent(slug)}` : '/blog';
                    history.pushState(null, '', nextUrl);
                  }}
                />
              )}

              {currentPage === 'privacy' && (
                <PrivacyPolicyPage onNavigate={handleNavigate} onOpenTrial={handleOpenTrial} />
              )}

              {currentPage === 'terms' && (
                <TermsPage onNavigate={handleNavigate} onOpenTrial={handleOpenTrial} />
              )}

              {currentPage === 'not-found' && (
                <NotFoundPage
                  onNavigate={handleNavigate}
                  onOpenTrial={handleOpenTrial}
                  attemptedPath={attemptedPath}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </Suspense>
      </main>

      {/* Global Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Cookie & Storage Consent Banner */}
      <CookieConsentBanner onNavigate={handleNavigate} />

      {/* Floating Interactive Live Hours Widget */}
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
      <div className="fixed bottom-20 right-3 sm:bottom-8 sm:right-8 z-40 select-none flex flex-col items-end gap-3">
        <div id="floating-whatsapp-icon">
          <a
            href={GYM_DETAILS.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { location: 'floating_button' })}
            className="group relative flex items-center gap-2 sm:gap-3 bg-[#0e0e0e]/95 hover:bg-black backdrop-blur-md border border-emerald-500/50 hover:border-emerald-500 py-2 px-3 sm:py-2.5 sm:px-4 rounded-full shadow-[0_10px_28px_rgba(16,185,129,0.28)] hover:shadow-[0_14px_36px_rgba(16,185,129,0.45)] transition-all duration-300"
            title="Chat on WhatsApp with Sky Fit Gym"
            aria-label="Chat on WhatsApp with Sky Fit Gym"
          >
            <div className="relative w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-emerald-500 flex items-center justify-center text-black shadow-md flex-shrink-0">
              <MessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
            </div>

            <div className="flex flex-col text-left pr-0.5 sm:pr-1">
              <span className="text-[9px] uppercase tracking-widest text-emerald-400 font-light leading-none mb-0.5">
                Quick Chat
              </span>
              <span className="text-xs sm:text-sm font-semibold tracking-wider text-white font-mono leading-none group-hover:text-emerald-400 transition-colors">
                WhatsApp
              </span>
            </div>
          </a>
        </div>

        <div id="floating-phone-icon">
          <a
            href={`tel:${GYM_DETAILS.phoneRaw}`}
            onClick={() => trackEvent('phone_click', { location: 'floating_button' })}
            className="group relative flex items-center gap-2 sm:gap-3 bg-[#0e0e0e]/95 hover:bg-black backdrop-blur-md border border-orange-500/50 hover:border-orange-500 py-2 px-3 sm:py-2.5 sm:px-4 rounded-full shadow-[0_10px_30px_rgba(249,115,22,0.3)] hover:shadow-[0_14px_40px_rgba(249,115,22,0.45)] transition-all duration-300"
            title="Call Sky Fit Gym: 092446 71318"
          >
            <span className="absolute -inset-1 rounded-full bg-orange-500/25 animate-pulse-ring pointer-events-none" />
            <span className="absolute -inset-2.5 rounded-full bg-orange-500/15 animate-pulse-ring [animation-delay:0.8s] pointer-events-none" />

            <div className="relative w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-orange-500 flex items-center justify-center text-black shadow-md flex-shrink-0">
              <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 animate-phone-ring stroke-[2.5]" />
            </div>

            <div className="flex flex-col text-left pr-0.5 sm:pr-1">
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
      <AIChatBot
        onOpenBookingModal={() => handleOpenTrial()}
        onNavigate={(page) => handleNavigate(page)}
      />

      {/* Free Trial / Booking Modal */}
      <TrialModal
        isOpen={trialModalOpen}
        onClose={() => setTrialModalOpen(false)}
        selectedPlan={selectedPlan}
        defaultProgram={defaultProgram}
        onNavigate={(page) => {
          setTrialModalOpen(false);
          handleNavigate(page);
        }}
      />

      {/* Mobile Sticky Bottom Floating Action Bar */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-black/95 backdrop-blur-md border-t border-white/15 p-2 px-3 flex items-center justify-between gap-2 shadow-2xl">
        <a
          href={`tel:${GYM_DETAILS.phoneRaw}`}
          onClick={() => trackEvent('phone_click', { location: 'mobile_sticky_bar' })}
          className="flex-1 flex items-center justify-center gap-1.5 py-3 bg-[#111] border border-white/15 text-[11px] font-normal uppercase tracking-wider text-white hover:border-orange-500 font-mono"
        >
          <Phone className="w-3.5 h-3.5 text-orange-500" />
          <span>Call</span>
        </a>

        <a
          href={GYM_DETAILS.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('whatsapp_click', { location: 'mobile_sticky_bar' })}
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
