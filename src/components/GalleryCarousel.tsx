import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  Pause, 
  Maximize2, 
  MapPin, 
  ExternalLink, 
  ShieldCheck, 
  Sparkles, 
  X,
  Camera,
  Layers
} from 'lucide-react';
import { GALLERY_ITEMS } from '../data/gymData';
import { GalleryItem } from '../types';

interface GalleryCarouselProps {
  onOpenTrial?: () => void;
  items?: GalleryItem[];
}

export const GalleryCarousel: React.FC<GalleryCarouselProps> = ({
  onOpenTrial,
  items = GALLERY_ITEMS,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isAutoPlayEnabled, setIsAutoPlayEnabled] = useState<boolean>(true);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isInView, setIsInView] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchEndX, setTouchEndX] = useState<number | null>(null);
  const [progress, setProgress] = useState<number>(0);

  const carouselRef = useRef<HTMLDivElement>(null);
  const thumbStripRef = useRef<HTMLDivElement>(null);
  const progressTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const AUTOPLAY_INTERVAL = 5000; // 5 seconds per slide
  const PROGRESS_TICK = 50; // update progress bar every 50ms

  const categories = [
    { id: 'all', label: `All Photos (${items.length})` },
    { id: 'floor', label: '4th Floor Ambiance' },
    { id: 'equipment', label: 'Iron & Machines' },
    { id: 'training', label: 'Functional Turf' },
    { id: 'zumba', label: 'Reception & Entry' },
  ];

  const filteredItems = selectedCategory === 'all'
    ? items
    : items.filter((item) => item.category === selectedCategory);

  // Clamp current index if category change reduces list length
  useEffect(() => {
    if (currentIndex >= filteredItems.length) {
      setCurrentIndex(0);
    }
    setProgress(0);
  }, [selectedCategory, filteredItems.length, currentIndex]);

  const currentItem = filteredItems[currentIndex] || filteredItems[0];

  const handleNext = useCallback(() => {
    if (filteredItems.length <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % filteredItems.length);
    setProgress(0);
  }, [filteredItems.length]);

  const handlePrev = useCallback(() => {
    if (filteredItems.length <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
    setProgress(0);
  }, [filteredItems.length]);

  const handleSelectIndex = (idx: number) => {
    setCurrentIndex(idx);
    setProgress(0);
  };

  // Only run autoplay timer when carousel is visible on screen, user enabled it, and not hovering
  const shouldAutoplay = isAutoPlayEnabled && !isHovered && isInView && filteredItems.length > 1;

  // Observe if the carousel is in the user's viewport
  useEffect(() => {
    const el = carouselRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsInView(entry.isIntersecting);
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Autoplay progression timer
  useEffect(() => {
    if (!shouldAutoplay) {
      if (progressTimerRef.current) clearInterval(progressTimerRef.current);
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + (PROGRESS_TICK / AUTOPLAY_INTERVAL) * 100;
        if (next >= 100) {
          handleNext();
          return 0;
        }
        return next;
      });
    }, PROGRESS_TICK);

    progressTimerRef.current = interval;

    return () => clearInterval(interval);
  }, [shouldAutoplay, handleNext]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const targetTag = (e.target as HTMLElement | null)?.tagName;
      const isInteractiveElement = targetTag === 'INPUT' || targetTag === 'TEXTAREA' || targetTag === 'SELECT' || targetTag === 'BUTTON' || targetTag === 'A';
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'Escape' && isFullscreen) setIsFullscreen(false);
      if (e.key === ' ' && !isFullscreen && !isInteractiveElement) {
        e.preventDefault();
        setIsAutoPlayEnabled((prev) => !prev);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, isFullscreen]);

  // Auto-scroll active thumbnail inside horizontal strip ONLY (NEVER scroll the window or jump the page)
  useEffect(() => {
    if (thumbStripRef.current) {
      const container = thumbStripRef.current;
      const activeEl = container.children[currentIndex] as HTMLElement;
      if (activeEl) {
        const targetScrollLeft =
          activeEl.offsetLeft - container.clientWidth / 2 + activeEl.clientWidth / 2;
        container.scrollTo({
          left: Math.max(0, targetScrollLeft),
          behavior: 'smooth',
        });
      }
    }
  }, [currentIndex]);

  // Touch handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStartX || !touchEndX) return;
    const distance = touchStartX - touchEndX;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      handleNext();
    } else if (isRightSwipe) {
      handlePrev();
    }
    setTouchStartX(null);
    setTouchEndX(null);
  };

  if (!currentItem) return null;

  return (
    <div id="gallery-carousel" ref={carouselRef} className="w-full relative bg-[#070707] border-b border-white/10 py-12 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Carousel Header & Category Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 border border-orange-500/30 bg-orange-500/10 px-3 py-1 mb-2.5">
              <Camera className="w-3.5 h-3.5 text-orange-400" />
              <span className="text-orange-400 font-bold uppercase tracking-[0.25em] text-[10px]">
                INTERACTIVE PHOTO TOUR
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black uppercase text-white font-display tracking-tight">
              SKY FIT GYM <span className="text-orange-500 italic">PHOTO CAROUSEL</span>
            </h2>
            <p className="text-gray-400 text-xs sm:text-sm mt-1 font-light max-w-xl">
              Swipe or use controls to tour our actual 4th-floor facility at Gagan Regency, opposite AIIMS Raipur Gate 1.
            </p>
          </div>

          {/* Controls: Category Filter + Autoplay Toggle */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap gap-1.5 p-1 bg-black border border-white/10">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider transition-colors ${
                    selectedCategory === cat.id
                      ? 'bg-white text-black'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Play/Pause Button */}
            <button
              onClick={() => setIsAutoPlayEnabled((p) => !p)}
              className="flex items-center gap-2 px-3.5 py-2 bg-black border border-white/15 text-gray-300 hover:border-orange-500 hover:text-white transition-colors text-xs font-bold uppercase tracking-wider cursor-pointer"
              title={isAutoPlayEnabled ? 'Pause auto-rotation' : 'Resume auto-rotation'}
            >
              {isAutoPlayEnabled ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-orange-400" />
                  <span className="hidden sm:inline">Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-orange-400" />
                  <span className="hidden sm:inline">Play</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Main Interactive Stage Container */}
        <div 
          className="relative bg-black border border-white/15 shadow-2xl overflow-hidden group"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Top Progress Line (Autoplay timer) */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-white/10 z-20 overflow-hidden">
            <div 
              className="h-full bg-orange-500 transition-all duration-75"
              style={{ width: `${shouldAutoplay ? progress : 100}%` }}
            />
          </div>

          {/* Current Slide Display Area */}
          <div className="relative h-[340px] sm:h-[480px] lg:h-[580px] w-full flex items-center justify-center bg-black overflow-hidden image-overlay">
            <img
              key={currentItem.id}
              src={currentItem.imageUrl}
              alt={currentItem.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover sm:object-contain bg-[#0a0a0a] transition-all duration-700 filter brightness-95"
            />

            {/* Subtle cinematic gradient vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent pointer-events-none" />

            {/* Top Bar Floating Badges */}
            <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between pointer-events-auto">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 px-3 py-1 bg-black/85 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold uppercase tracking-widest">
                  <ShieldCheck className="w-3.5 h-3.5 text-orange-500" />
                  <span>{currentItem.source || 'Google Maps Verified Photo'}</span>
                </div>
                <div className="hidden sm:flex items-center gap-1 px-2.5 py-1 bg-orange-500/20 border border-orange-500/40 text-orange-400 text-[10px] font-bold uppercase tracking-widest">
                  <MapPin className="w-3 h-3 text-orange-400" />
                  <span>Tatibandh, Raipur</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {/* Google Maps link if available */}
                {currentItem.sourceUrl && (
                  <a
                    href={currentItem.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:inline-flex items-center gap-1 px-3 py-1 bg-black/85 hover:bg-orange-500 hover:text-black text-white text-[10px] font-bold uppercase tracking-widest border border-white/20 transition-colors"
                  >
                    <span>Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}

                {/* Fullscreen Trigger */}
                <button
                  onClick={() => setIsFullscreen(true)}
                  className="p-2 bg-black/80 hover:bg-orange-500 hover:text-black text-white border border-white/20 transition-colors"
                  title="Expand to Fullscreen View"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Left & Right Interactive Navigation Arrows */}
            <button
              onClick={handlePrev}
              className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-14 sm:h-14 bg-black/75 hover:bg-orange-500 text-white hover:text-black border border-white/20 flex items-center justify-center transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-xl"
              aria-label="Previous Slide"
            >
              <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7" />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-14 sm:h-14 bg-black/75 hover:bg-orange-500 text-white hover:text-black border border-white/20 flex items-center justify-center transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-xl"
              aria-label="Next Slide"
            >
              <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7" />
            </button>

            {/* Bottom Slide Info Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7 z-20 bg-gradient-to-t from-black via-black/80 to-transparent">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 max-w-5xl">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-3">
                    <span className="text-orange-400 font-mono text-xs font-bold tracking-wider">
                      {String(currentIndex + 1).padStart(2, '0')} / {String(filteredItems.length).padStart(2, '0')}
                    </span>
                    <span className="text-gray-500">•</span>
                    <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-gray-300">
                      4th Floor, Gagan Regency
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-2xl font-black uppercase text-white font-display tracking-tight leading-snug">
                    {currentItem.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-300 font-sans max-w-3xl leading-relaxed">
                    {currentItem.caption}
                  </p>
                </div>

                {/* Quick Action Button */}
                {onOpenTrial && (
                  <button
                    onClick={onOpenTrial}
                    className="flex-shrink-0 self-start md:self-end px-5 py-2.5 bg-orange-500 hover:bg-orange-400 text-black font-bold uppercase tracking-widest text-xs transition-colors flex items-center gap-2"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Free Trial Pass</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Thumbnail Preview Strip */}
        <div className="mt-4 pt-4 border-t border-white/10">
          <div className="flex items-center justify-between mb-3 text-xs text-gray-400">
            <div className="flex items-center gap-2">
              <Layers className="w-3.5 h-3.5 text-orange-500" />
              <span className="uppercase font-bold tracking-wider text-[11px] text-white">
                Photo Strip ({filteredItems.length} Images)
              </span>
            </div>
            <span className="text-[11px] text-gray-400">
              Click any photo or swipe to jump
            </span>
          </div>

          <div 
            ref={thumbStripRef}
            className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-thin scrollbar-thumb-orange-500/40 scrollbar-track-white/5 scroll-smooth"
          >
            {filteredItems.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => handleSelectIndex(idx)}
                className={`relative flex-shrink-0 w-24 sm:w-32 h-16 sm:h-20 border-2 overflow-hidden transition-all duration-200 group ${
                  currentIndex === idx
                    ? 'border-orange-500 scale-105 shadow-lg shadow-orange-500/20'
                    : 'border-white/15 opacity-60 hover:opacity-100 hover:border-white/40'
                }`}
                title={item.title}
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  width={128}
                  height={80}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                <span className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-black/80 font-mono text-[9px] text-white font-bold">
                  {idx + 1}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Fullscreen Expanded Lightbox Modal */}
        {isFullscreen && (
          <div
            className="fixed inset-0 z-50 bg-black/98 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8"
            onClick={() => setIsFullscreen(false)}
          >
            {/* Modal Header */}
            <div 
              className="flex items-center justify-between pb-4 border-b border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3">
                <span className="text-orange-500 font-mono font-bold text-sm">
                  {String(currentIndex + 1).padStart(2, '0')} / {String(filteredItems.length).padStart(2, '0')}
                </span>
                <span className="text-white font-black uppercase text-sm sm:text-base font-display">
                  {currentItem.title}
                </span>
              </div>

              <div className="flex items-center gap-3">
                {currentItem.sourceUrl && (
                  <a
                    href={currentItem.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-orange-500 hover:text-black text-white text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    <span>View on Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                <button
                  onClick={() => setIsFullscreen(false)}
                  className="p-2 bg-white/10 hover:bg-orange-500 hover:text-black text-white transition-colors"
                  title="Close Fullscreen (Esc)"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Center Photo */}
            <div 
              className="relative flex-1 flex items-center justify-center my-4 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={currentItem.imageUrl}
                alt={currentItem.title}
                referrerPolicy="no-referrer"
                className="max-h-[78vh] max-w-full object-contain filter brightness-100"
              />

              {/* Fullscreen Navigation Arrows */}
              <button
                onClick={handlePrev}
                className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/70 hover:bg-orange-500 text-white hover:text-black border border-white/20 flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-7 h-7" />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/70 hover:bg-orange-500 text-white hover:text-black border border-white/20 flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-7 h-7" />
              </button>
            </div>

            {/* Modal Footer Caption */}
            <div 
              className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="text-xs sm:text-sm text-gray-300 font-sans text-center sm:text-left max-w-3xl">
                {currentItem.caption}
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  className="px-4 py-2 border border-white/20 hover:border-orange-500 text-white text-xs font-bold uppercase tracking-wider"
                >
                  Prev
                </button>
                <button
                  onClick={handleNext}
                  className="px-4 py-2 bg-orange-500 text-black hover:bg-orange-400 text-xs font-bold uppercase tracking-wider"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
