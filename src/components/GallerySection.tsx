import React, { useState, useEffect, useCallback } from 'react';
import { Camera, Eye, MapPin, ChevronLeft, ChevronRight, X, ExternalLink, ShieldCheck } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/gymData';
import { GalleryItem } from '../types';

export const GallerySection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeModalIndex, setActiveModalIndex] = useState<number | null>(null);

  const categories = [
    { id: 'all', label: `All Photos (${GALLERY_ITEMS.length})` },
    { id: 'floor', label: '4th Floor Ambiance' },
    { id: 'equipment', label: 'Free Weights & Machines' },
    { id: 'training', label: 'Conditioning & Turf' },
    { id: 'zumba', label: 'Reception & Entry' },
  ];

  const filteredItems = selectedCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const activeModalImage = activeModalIndex !== null ? filteredItems[activeModalIndex] : null;

  const handleNext = useCallback(() => {
    if (activeModalIndex === null) return;
    setActiveModalIndex((activeModalIndex + 1) % filteredItems.length);
  }, [activeModalIndex, filteredItems.length]);

  const handlePrev = useCallback(() => {
    if (activeModalIndex === null) return;
    setActiveModalIndex((activeModalIndex - 1 + filteredItems.length) % filteredItems.length);
  }, [activeModalIndex, filteredItems.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeModalIndex === null) return;
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'Escape') setActiveModalIndex(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModalIndex, handleNext, handlePrev]);

  return (
    <section id="gallery" className="py-24 bg-[#0A0A0A] relative border-b border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 border border-white/10 px-4 py-1.5 bg-black">
              <Camera className="w-3.5 h-3.5 text-orange-500" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-orange-500 font-bold">
                Real Google Maps & Facility Photos
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white font-display uppercase tracking-tight">
              INSIDE SKY FIT <span className="text-orange-500 italic">GAGAN REGENCY</span>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-sans border-l-2 border-orange-500 pl-4">
              Real high-resolution photographs of our 4th-floor facility at Gagan Regency, opposite AIIMS Gate No. 1, Great Eastern Road, Tatibandh, Raipur.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  setActiveModalIndex(null);
                }}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-widest transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-white text-black'
                    : 'bg-black border border-white/15 text-gray-400 hover:border-orange-500 hover:text-orange-500'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setActiveModalIndex(index)}
              className="group relative h-64 sm:h-72 overflow-hidden cursor-pointer bg-black border border-white/10 hover:border-orange-500/60 shadow-xl transition-all duration-300 image-overlay"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                width={800}
                height={600}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />

              {/* Source Tag Badge */}
              <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 bg-black/80 backdrop-blur-sm border border-white/15 text-[10px] uppercase font-bold tracking-wider text-orange-400">
                <MapPin className="w-3 h-3 text-orange-500" />
                <span>{item.source || 'Sky Fit Gym'}</span>
              </div>

              {/* Hover overlay icon */}
              <div className="absolute top-3 right-3 w-8 h-8 bg-orange-500 text-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:scale-105">
                <Eye className="w-4 h-4" />
              </div>

              {/* Details banner */}
              <div className="absolute bottom-0 left-0 right-0 p-5 space-y-1">
                <h3 className="text-sm sm:text-base font-black text-white uppercase font-display tracking-tight group-hover:text-orange-400 transition-colors line-clamp-1">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-400 font-sans line-clamp-2">
                  {item.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox / Modal with Next/Prev Carousel */}
        {activeModalImage && activeModalIndex !== null && (
          <div
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
            onClick={() => setActiveModalIndex(null)}
          >
            <div
              className="relative max-w-4xl w-full bg-[#0E0E0E] border border-white/20 overflow-hidden shadow-2xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Top Bar */}
              <div className="px-5 py-3.5 bg-black border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs text-gray-300">
                  <ShieldCheck className="w-4 h-4 text-orange-500" />
                  <span className="font-bold uppercase tracking-wider text-white">
                    {activeModalImage.source || 'Google Maps Verified Photo'}
                  </span>
                  <span className="text-gray-500">•</span>
                  <span className="text-orange-400 font-mono text-xs">
                    {activeModalIndex + 1} / {filteredItems.length}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {activeModalImage.sourceUrl && (
                    <a
                      href={activeModalImage.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 hover:bg-orange-500 hover:text-black text-white text-[11px] font-bold uppercase tracking-wider transition-colors"
                    >
                      <span>Maps Source</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  <button
                    onClick={() => setActiveModalIndex(null)}
                    className="p-1.5 text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                    title="Close preview"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Main Image Area with Prev / Next Overlays */}
              <div className="relative bg-black flex items-center justify-center min-h-[320px] max-h-[72vh] overflow-hidden group">
                <img
                  src={activeModalImage.imageUrl}
                  alt={activeModalImage.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full max-h-[72vh] object-contain"
                />

                {/* Left arrow */}
                <button
                  onClick={handlePrev}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-black/70 hover:bg-orange-500 hover:text-black text-white border border-white/20 flex items-center justify-center transition-colors"
                  title="Previous image (Left arrow)"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                {/* Right arrow */}
                <button
                  onClick={handleNext}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-black/70 hover:bg-orange-500 hover:text-black text-white border border-white/20 flex items-center justify-center transition-colors"
                  title="Next image (Right arrow)"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              {/* Image Info Footer */}
              <div className="p-5 sm:p-6 bg-[#0E0E0E] flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
                <div className="space-y-1 max-w-2xl">
                  <h3 className="text-base sm:text-lg font-black uppercase text-white font-display">
                    {activeModalImage.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 font-sans leading-relaxed">
                    {activeModalImage.caption}
                  </p>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-center flex-shrink-0">
                  <button
                    onClick={handlePrev}
                    className="px-4 py-2 border border-white/20 hover:border-orange-500 text-gray-300 hover:text-white text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    Prev
                  </button>
                  <button
                    onClick={handleNext}
                    className="px-4 py-2 bg-orange-500 hover:bg-orange-400 text-black text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
