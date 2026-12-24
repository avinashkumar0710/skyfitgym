import React from 'react';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { PageId } from '../types';

interface PageHeaderProps {
  pageId: PageId;
  title: string;
  italicWord?: string;
  subtitle: string;
  onNavigate: (page: PageId) => void;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  pageId,
  title,
  italicWord,
  subtitle,
  onNavigate,
}) => {
  return (
    <div className="pt-28 pb-12 bg-gradient-to-b from-black via-[#0E0E0E] to-[#0A0A0A] border-b border-white/10 page-header-banner">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-gray-500 mb-6 font-mono">
          <button
            onClick={() => onNavigate('home')}
            className="hover:text-orange-400 transition-colors flex items-center gap-1 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-orange-500" />
            <span>Home</span>
          </button>
          <ChevronRight className="w-3 h-3 text-gray-600" />
          <span className="text-orange-400 font-semibold">{pageId}</span>
        </div>

        {/* Title & Subtitle */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-[10px] uppercase font-bold tracking-[0.25em] text-orange-400">
            <span className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse" />
            <span>Sky Fit Gym • Raipur</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black uppercase tracking-tight text-white font-display">
            {title}{' '}
            {italicWord && (
              <span className="text-orange-500 italic font-display">{italicWord}</span>
            )}
          </h1>

          <p className="max-w-2xl text-gray-400 text-sm sm:text-base font-light leading-relaxed border-l border-orange-500/50 pl-4">
            {subtitle}
          </p>
        </div>
      </div>
    </div>
  );
};
