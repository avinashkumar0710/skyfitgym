import React from 'react';
import { PageHeader } from '../components/PageHeader';
import { GalleryCarousel } from '../components/GalleryCarousel';
import { GallerySection } from '../components/GallerySection';
import { PageId } from '../types';
import { Camera, MapPin, Eye, Compass, ShieldCheck } from 'lucide-react';

interface GalleryPageProps {
  onNavigate: (page: PageId) => void;
  onOpenTrial: () => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({
  onNavigate,
  onOpenTrial,
}) => {
  return (
    <div className="bg-[#0A0A0A] min-h-screen">
      <PageHeader
        pageId="gallery"
        title="FACILITY"
        italicWord="GALLERY"
        subtitle="Explore verified Google Maps and high-definition photographs of our 4th-floor training space, free weights area, Olympic power racks, and cardio stations in Tatibandh, Raipur."
        onNavigate={onNavigate}
      />

      {/* Interactive Photo Carousel */}
      <GalleryCarousel onOpenTrial={onOpenTrial} />

      {/* Categorized Photo Grid & Lightbox Section */}
      <GallerySection />

      {/* Facility Highlights Banner */}
      <section className="py-16 bg-black border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <span className="text-orange-500 font-bold uppercase tracking-[0.3em] text-[10px] block">
            SEE IT IN PERSON
          </span>

          <h2 className="text-3xl sm:text-4xl font-black uppercase text-white font-display">
            NOTHING BEATS THE <span className="text-orange-500 italic">4TH FLOOR VIEW</span>
          </h2>

          <p className="text-xs sm:text-sm text-gray-400 font-light max-w-xl mx-auto leading-relaxed">
            Pictures can only show so much. Visit us directly at Gagan Regency, opposite AIIMS Raipur Gate No. 1, and feel the high-energy atmosphere for yourself.
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onOpenTrial}
              className="px-8 py-4 bg-orange-500 hover:bg-orange-400 text-black font-bold uppercase tracking-widest text-xs transition-colors"
            >
              Book In-Person Free Pass
            </button>
            <button
              onClick={() => onNavigate('location')}
              className="px-7 py-4 border border-white/20 hover:border-orange-500 text-white font-light uppercase tracking-widest text-xs transition-colors"
            >
              Get Driving Directions
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
